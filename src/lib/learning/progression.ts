import { clamp, daysBetween } from "@/lib/utils";

/**
 * XP, levels, streaks, quiz scoring, and node unlock rules.
 * Pure functions — the API routes apply the results to the database.
 */

export const QUIZ_PASS_THRESHOLD = 70; // percent

/* ------------------------------- XP -------------------------------- */

export const XP = {
  lessonRead: 5,
  flashcardReview: 2,
  perfectQuizBonus: 15,
  explainMax: 25,
  challengeMax: 30,
} as const;

/** Quiz XP: share of the node's reward by score; only awarded on a pass. */
export function quizXp(nodeXpReward: number, scorePct: number): number {
  if (scorePct < QUIZ_PASS_THRESHOLD) return 0;
  const base = Math.round((nodeXpReward * scorePct) / 100 / 5) * 5;
  const bonus = scorePct === 100 ? XP.perfectQuizBonus : 0;
  return base + bonus;
}

export function evaluationXp(kind: "explain" | "challenge", scorePct: number): number {
  const max = kind === "explain" ? XP.explainMax : XP.challengeMax;
  return Math.round((max * clamp(scorePct, 0, 100)) / 100);
}

/* ------------------------------ levels ----------------------------- */

/** Total XP required to *reach* a level: 0, 100, 280, 520, 820, ... */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  const n = level - 1;
  return Math.round((100 * n * (n + 1)) / 2 + 30 * n * (n - 1));
}

export function levelFromXp(xp: number): number {
  let level = 1;
  while (xpForLevel(level + 1) <= xp && level < 200) level++;
  return level;
}

export function levelProgress(xp: number): {
  level: number;
  current: number;
  needed: number;
  pct: number;
} {
  const level = levelFromXp(xp);
  const floor = xpForLevel(level);
  const ceil = xpForLevel(level + 1);
  const current = xp - floor;
  const needed = ceil - floor;
  return { level, current, needed, pct: clamp(Math.round((current / needed) * 100), 0, 100) };
}

/* ---------------------------- quiz scoring -------------------------- */

export interface GradedQuestion {
  questionId: string;
  correct: boolean;
  /** for short answers, partial credit 0..1 */
  credit: number;
}

export function scoreQuiz(graded: GradedQuestion[]): number {
  if (graded.length === 0) return 0;
  const credit = graded.reduce((s, g) => s + g.credit, 0);
  return Math.round((credit / graded.length) * 100);
}

export function gradeMcq(correctIndex: string, given: string): boolean {
  return correctIndex.trim() === given.trim();
}

/**
 * Short answers when no AI is available: keyword overlap with the expected
 * answer. With a live provider, the evaluator refines this server-side.
 */
export function gradeShortAnswerHeuristic(expected: string, given: string): number {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3);
  const exp = new Set(norm(expected));
  const ans = new Set(norm(given));
  if (exp.size === 0) return given.trim().length > 10 ? 1 : 0;
  let hits = 0;
  for (const w of exp) if (ans.has(w)) hits++;
  const ratio = hits / exp.size;
  if (ratio >= 0.5) return 1;
  if (ratio >= 0.3) return 0.75;
  if (ratio >= 0.15) return 0.5;
  return given.trim().length > 30 ? 0.25 : 0;
}

/* ------------------------------ unlocks ----------------------------- */

export interface UnlockNode {
  id: string;
  order: number;
  status: string;
  prerequisites: number[]; // orders of prerequisite nodes
}

/**
 * A node unlocks when every prerequisite is completed. Nodes with no
 * prerequisites unlock when the previous node (by order) is completed —
 * except the first node, which starts unlocked.
 */
export function computeUnlocks(nodes: UnlockNode[]): string[] {
  const byOrder = new Map(nodes.map((n) => [n.order, n]));
  const completed = new Set(
    nodes.filter((n) => n.status === "completed").map((n) => n.order),
  );
  const toUnlock: string[] = [];
  for (const node of nodes) {
    if (node.status !== "locked") continue;
    const prereqs =
      node.prerequisites.length > 0
        ? node.prerequisites
        : node.order === 0
          ? []
          : byOrder.has(node.order - 1)
            ? [node.order - 1]
            : [];
    const ready = prereqs.every((p) => completed.has(p));
    if (ready) toUnlock.push(node.id);
  }
  return toUnlock;
}

/* ------------------------------ streaks ----------------------------- */

/**
 * Streak update on a qualifying activity:
 *  same day -> unchanged; yesterday -> +1; gap or first activity -> reset to 1.
 */
export function nextStreak(
  current: number,
  lastActiveAt: Date | null,
  now: Date = new Date(),
): number {
  if (!lastActiveAt) return Math.max(1, current === 0 ? 1 : 1);
  const gap = daysBetween(lastActiveAt, now);
  if (gap === 0) return Math.max(current, 1);
  if (gap === 1) return current + 1;
  return 1;
}

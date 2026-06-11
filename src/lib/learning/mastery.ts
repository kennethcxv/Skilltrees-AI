import { clamp } from "@/lib/utils";

/**
 * Mastery scoring (0-100).
 *
 * Node mastery is a weighted blend of the learner's quiz, explain-it-back,
 * and challenge performance. Missing activities redistribute their weight
 * across the present ones, so a learner who has only taken the quiz isn't
 * unfairly capped.
 */

export interface NodeScores {
  quizScore?: number | null; // 0-100
  explainScore?: number | null; // 0-100
  challengeScore?: number | null; // 0-100
}

const WEIGHTS = { quiz: 0.5, explain: 0.25, challenge: 0.25 } as const;

export function computeNodeMastery(scores: NodeScores): number {
  const parts: { value: number; weight: number }[] = [];
  if (scores.quizScore != null) parts.push({ value: scores.quizScore, weight: WEIGHTS.quiz });
  if (scores.explainScore != null)
    parts.push({ value: scores.explainScore, weight: WEIGHTS.explain });
  if (scores.challengeScore != null)
    parts.push({ value: scores.challengeScore, weight: WEIGHTS.challenge });

  if (parts.length === 0) return 0;
  const totalWeight = parts.reduce((s, p) => s + p.weight, 0);
  const blended = parts.reduce((s, p) => s + p.value * (p.weight / totalWeight), 0);
  return clamp(Math.round(blended), 0, 100);
}

/**
 * Path mastery: average mastery across all nodes (locked nodes count as 0),
 * so the number grows as the learner progresses through the tree —
 * finishing 3 of 10 nodes perfectly reads ~30, not a misleading 100.
 */
export function computePathMastery(nodes: { masteryScore: number; status: string }[]): number {
  if (nodes.length === 0) return 0;
  const total = nodes.reduce((s, n) => s + (n.status === "locked" ? 0 : n.masteryScore), 0);
  return clamp(Math.round(total / nodes.length), 0, 100);
}

/** Path progress: fraction of nodes completed (0..1). */
export function computePathProgress(nodes: { status: string }[]): number {
  if (nodes.length === 0) return 0;
  const done = nodes.filter((n) => n.status === "completed").length;
  return Math.round((done / nodes.length) * 100) / 100;
}

/** Nodes considered "weak" — completed but shaky. Feed these to review + tutor. */
export function weakNodes<T extends { masteryScore: number; status: string }>(
  nodes: T[],
  threshold = 60,
): T[] {
  return nodes.filter((n) => n.status === "completed" && n.masteryScore < threshold);
}

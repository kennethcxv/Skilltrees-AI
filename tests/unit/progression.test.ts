import { describe, expect, it } from "vitest";
import {
  computeUnlocks,
  gradeMcq,
  gradeShortAnswerHeuristic,
  levelFromXp,
  levelProgress,
  nextStreak,
  QUIZ_PASS_THRESHOLD,
  quizXp,
  scoreQuiz,
  xpForLevel,
} from "@/lib/learning/progression";

describe("XP awards", () => {
  it("no XP below the pass threshold", () => {
    expect(quizXp(50, QUIZ_PASS_THRESHOLD - 1)).toBe(0);
  });

  it("scales with score and rounds to 5s", () => {
    const xp = quizXp(50, 80);
    expect(xp).toBe(40);
    expect(xp % 5).toBe(0);
  });

  it("perfect score earns the bonus", () => {
    expect(quizXp(50, 100)).toBe(50 + 15);
  });
});

describe("levels", () => {
  it("level thresholds are monotonically increasing", () => {
    for (let l = 1; l < 20; l++) {
      expect(xpForLevel(l + 1)).toBeGreaterThan(xpForLevel(l));
    }
  });

  it("levelFromXp inverts xpForLevel", () => {
    for (const xp of [0, 50, 100, 99, 280, 1000, 5000]) {
      const level = levelFromXp(xp);
      expect(xpForLevel(level)).toBeLessThanOrEqual(xp);
      expect(xpForLevel(level + 1)).toBeGreaterThan(xp);
    }
  });

  it("levelProgress reports sane percentages", () => {
    const p = levelProgress(150);
    expect(p.level).toBeGreaterThanOrEqual(1);
    expect(p.pct).toBeGreaterThanOrEqual(0);
    expect(p.pct).toBeLessThanOrEqual(100);
  });
});

describe("quiz scoring", () => {
  it("scores by accumulated credit", () => {
    expect(
      scoreQuiz([
        { questionId: "a", correct: true, credit: 1 },
        { questionId: "b", correct: false, credit: 0 },
        { questionId: "c", correct: true, credit: 1 },
        { questionId: "d", correct: false, credit: 0.5 },
      ]),
    ).toBe(63); // 2.5/4
  });

  it("grades mcq by exact index match", () => {
    expect(gradeMcq("2", "2")).toBe(true);
    expect(gradeMcq("2", " 2 ")).toBe(true);
    expect(gradeMcq("2", "1")).toBe(false);
  });

  it("short-answer heuristic rewards keyword overlap", () => {
    const expected =
      "Active recall means retrieving information from memory instead of re-reading the material.";
    const good = gradeShortAnswerHeuristic(
      expected,
      "It's when you practice retrieving information from your memory rather than just re-reading material.",
    );
    const bad = gradeShortAnswerHeuristic(expected, "no idea");
    expect(good).toBeGreaterThanOrEqual(0.75);
    expect(bad).toBe(0);
  });
});

describe("node unlock progression", () => {
  const nodes = (statuses: string[], prereqs: number[][] = []) =>
    statuses.map((status, i) => ({
      id: `n${i}`,
      order: i,
      status,
      prerequisites: prereqs[i] ?? [],
    }));

  it("unlocks the next node when the previous completes", () => {
    expect(computeUnlocks(nodes(["completed", "locked", "locked"]))).toEqual(["n1"]);
  });

  it("does not unlock nodes further down the chain", () => {
    expect(computeUnlocks(nodes(["completed", "locked", "locked"]))).not.toContain("n2");
  });

  it("respects explicit prerequisites", () => {
    const result = computeUnlocks(
      nodes(["completed", "completed", "locked"], [[], [], [0, 1]]),
    );
    expect(result).toEqual(["n2"]);
    const blocked = computeUnlocks(
      nodes(["completed", "unlocked", "locked"], [[], [], [0, 1]]),
    );
    expect(blocked).toEqual([]);
  });

  it("never re-unlocks non-locked nodes", () => {
    expect(computeUnlocks(nodes(["completed", "in_progress", "unlocked"]))).toEqual([]);
  });
});

describe("streaks", () => {
  const day = (s: string) => new Date(`${s}T10:00:00Z`);

  it("same-day activity keeps the streak", () => {
    expect(nextStreak(4, day("2026-06-11"), day("2026-06-11"))).toBe(4);
  });

  it("next-day activity increments", () => {
    expect(nextStreak(4, day("2026-06-10"), day("2026-06-11"))).toBe(5);
  });

  it("a gap resets to 1", () => {
    expect(nextStreak(9, day("2026-06-08"), day("2026-06-11"))).toBe(1);
  });

  it("first-ever activity starts at 1", () => {
    expect(nextStreak(0, null, day("2026-06-11"))).toBe(1);
  });
});

import { describe, expect, it } from "vitest";
import {
  computeNodeMastery,
  computePathMastery,
  computePathProgress,
  weakNodes,
} from "@/lib/learning/mastery";

describe("computeNodeMastery", () => {
  it("blends quiz/explain/challenge at 50/25/25", () => {
    expect(
      computeNodeMastery({ quizScore: 80, explainScore: 60, challengeScore: 100 }),
    ).toBe(80 * 0.5 + 60 * 0.25 + 100 * 0.25);
  });

  it("redistributes weight when activities are missing", () => {
    // Quiz only: full weight on the quiz — not capped at 50%.
    expect(computeNodeMastery({ quizScore: 90 })).toBe(90);
    // Quiz + explain: 0.5/0.25 normalized -> 2/3 and 1/3.
    expect(computeNodeMastery({ quizScore: 90, explainScore: 60 })).toBe(
      Math.round(90 * (2 / 3) + 60 * (1 / 3)),
    );
  });

  it("returns 0 when nothing has been attempted", () => {
    expect(computeNodeMastery({})).toBe(0);
  });

  it("clamps to 0..100", () => {
    expect(computeNodeMastery({ quizScore: 250 })).toBe(100);
  });
});

describe("computePathMastery", () => {
  it("averages across ALL nodes so early progress reads honestly", () => {
    const nodes = [
      { masteryScore: 100, status: "completed" },
      { masteryScore: 0, status: "locked" },
      { masteryScore: 0, status: "locked" },
      { masteryScore: 0, status: "locked" },
    ];
    expect(computePathMastery(nodes)).toBe(25);
  });

  it("empty path is 0", () => {
    expect(computePathMastery([])).toBe(0);
  });
});

describe("computePathProgress", () => {
  it("is the completed fraction", () => {
    const nodes = [
      { status: "completed" },
      { status: "completed" },
      { status: "unlocked" },
      { status: "locked" },
    ];
    expect(computePathProgress(nodes)).toBe(0.5);
  });
});

describe("weakNodes", () => {
  it("flags only completed nodes under the threshold", () => {
    const nodes = [
      { masteryScore: 45, status: "completed" },
      { masteryScore: 45, status: "unlocked" }, // not completed: not weak yet
      { masteryScore: 75, status: "completed" },
    ];
    expect(weakNodes(nodes)).toHaveLength(1);
    expect(weakNodes(nodes)[0].masteryScore).toBe(45);
  });
});

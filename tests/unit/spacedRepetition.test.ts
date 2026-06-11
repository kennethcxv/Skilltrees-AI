import { describe, expect, it } from "vitest";
import {
  isDue,
  scheduleReview,
  type CardState,
} from "@/lib/learning/spacedRepetition";

const NOW = new Date("2026-06-11T12:00:00Z");
const fresh: CardState = { intervalDays: 0, ease: 2.5, reps: 0, lapses: 0 };

const daysFromNow = (d: Date) =>
  Math.round((d.getTime() - NOW.getTime()) / 86_400_000);

describe("scheduleReview — product spec mapping", () => {
  it("forgot -> review soon (minutes, not days)", () => {
    const next = scheduleReview(fresh, "forgot", NOW);
    const minutes = (next.nextReviewAt.getTime() - NOW.getTime()) / 60_000;
    expect(minutes).toBeGreaterThan(0);
    expect(minutes).toBeLessThanOrEqual(15);
    expect(next.lapses).toBe(1);
    expect(next.reps).toBe(0);
  });

  it("hard -> tomorrow", () => {
    const next = scheduleReview(fresh, "hard", NOW);
    expect(next.intervalDays).toBe(1);
    expect(daysFromNow(next.nextReviewAt)).toBe(1);
  });

  it("good -> 3 days", () => {
    const next = scheduleReview(fresh, "good", NOW);
    expect(next.intervalDays).toBe(3);
    expect(daysFromNow(next.nextReviewAt)).toBe(3);
  });

  it("easy -> 7 days", () => {
    const next = scheduleReview(fresh, "easy", NOW);
    expect(next.intervalDays).toBe(7);
    expect(daysFromNow(next.nextReviewAt)).toBe(7);
  });
});

describe("scheduleReview — maturity growth", () => {
  it("mature cards rated good grow by the ease multiplier", () => {
    const mature: CardState = { intervalDays: 7, ease: 2.5, reps: 3, lapses: 0 };
    const next = scheduleReview(mature, "good", NOW);
    expect(next.intervalDays).toBeGreaterThan(7);
    expect(next.intervalDays).toBe(Math.round(7 * 2.5));
  });

  it("forgetting punishes ease but never below the floor", () => {
    let state: CardState = { intervalDays: 30, ease: 1.35, reps: 5, lapses: 0 };
    state = scheduleReview(state, "forgot", NOW);
    expect(state.ease).toBeGreaterThanOrEqual(1.3);
    expect(state.intervalDays).toBe(0);
  });

  it("ease is capped at 3.0 even after many easy ratings", () => {
    let state: CardState = { intervalDays: 7, ease: 2.95, reps: 4, lapses: 0 };
    state = scheduleReview(state, "easy", NOW);
    expect(state.ease).toBeLessThanOrEqual(3.0);
  });

  it("interval never exceeds a year", () => {
    const huge: CardState = { intervalDays: 300, ease: 3.0, reps: 9, lapses: 0 };
    const next = scheduleReview(huge, "easy", NOW);
    expect(next.intervalDays).toBeLessThanOrEqual(365);
  });
});

describe("isDue", () => {
  it("past and exact-now are due, future is not", () => {
    expect(isDue(new Date(NOW.getTime() - 1000), NOW)).toBe(true);
    expect(isDue(NOW, NOW)).toBe(true);
    expect(isDue(new Date(NOW.getTime() + 1000), NOW)).toBe(false);
  });
});

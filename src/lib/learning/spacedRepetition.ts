import type { ReviewRating } from "@/lib/types";

/**
 * Spaced repetition scheduling — a simplified SM-2 variant.
 *
 * Product spec mapping for early reviews:
 *   forgot -> review soon (10 minutes, same session)
 *   hard   -> tomorrow (1 day)
 *   good   -> 3 days
 *   easy   -> 7 days
 * Mature cards (reps > 1 rated good/easy) grow by an ease multiplier so
 * well-known cards drift out to weeks, not stuck at 3-day loops.
 */

export interface CardState {
  intervalDays: number; // 0 = new
  ease: number; // 1.3 .. 3.0
  reps: number;
  lapses: number;
}

export interface ScheduledCard extends CardState {
  nextReviewAt: Date;
  difficulty: "new" | "learning" | "review";
}

const MIN_EASE = 1.3;
const MAX_EASE = 3.0;
const FORGOT_MINUTES = 10;
export const BASE_INTERVALS: Record<ReviewRating, number> = {
  forgot: 0, // minutes-based, handled separately
  hard: 1,
  good: 3,
  easy: 7,
};

function clampEase(e: number): number {
  return Math.min(MAX_EASE, Math.max(MIN_EASE, e));
}

export function scheduleReview(
  card: CardState,
  rating: ReviewRating,
  now: Date = new Date(),
): ScheduledCard {
  let { intervalDays, ease, reps, lapses } = card;

  if (rating === "forgot") {
    lapses += 1;
    reps = 0;
    ease = clampEase(ease - 0.2);
    intervalDays = 0;
    return {
      intervalDays,
      ease,
      reps,
      lapses,
      nextReviewAt: new Date(now.getTime() + FORGOT_MINUTES * 60_000),
      difficulty: "learning",
    };
  }

  const isMature = reps >= 2 && intervalDays >= BASE_INTERVALS[rating];

  if (rating === "hard") {
    ease = clampEase(ease - 0.15);
    intervalDays = isMature ? Math.max(1, Math.round(intervalDays * 1.2)) : BASE_INTERVALS.hard;
  } else if (rating === "good") {
    intervalDays = isMature ? Math.round(intervalDays * ease) : BASE_INTERVALS.good;
  } else {
    ease = clampEase(ease + 0.1);
    intervalDays = isMature
      ? Math.round(intervalDays * ease * 1.3)
      : BASE_INTERVALS.easy;
  }

  intervalDays = Math.min(intervalDays, 365);
  reps += 1;

  return {
    intervalDays,
    ease,
    reps,
    lapses,
    nextReviewAt: new Date(now.getTime() + intervalDays * 86_400_000),
    difficulty: reps >= 2 ? "review" : "learning",
  };
}

/** Cards due for review right now. */
export function isDue(nextReviewAt: Date, now: Date = new Date()): boolean {
  return nextReviewAt.getTime() <= now.getTime();
}

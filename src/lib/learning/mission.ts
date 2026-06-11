import type { Db } from "@/lib/db";
import { startOfDay } from "@/lib/utils";

/**
 * Daily mission — computed, not stored: a small set of targets with live
 * progress measured from today's activity. Deterministic per user+day.
 */
export interface DailyMission {
  reviewTarget: number;
  reviewDone: number;
  quizTarget: number;
  quizDone: number;
  xpTarget: number;
  xpToday: number;
  complete: boolean;
}

export async function getDailyMission(
  db: Db,
  userId: string,
  now: Date = new Date(),
): Promise<DailyMission> {
  const dayStart = startOfDay(now);

  const [dueCount, reviewsToday, quizzesToday, answersToday] = await Promise.all([
    db.flashcard.count({
      where: { path: { userId }, nextReviewAt: { lte: now } },
    }),
    db.reviewLog.count({ where: { userId, reviewedAt: { gte: dayStart } } }),
    db.userAnswer.count({
      where: { userId, kind: "quiz_session", createdAt: { gte: dayStart } },
    }),
    db.userAnswer.findMany({
      where: { userId, createdAt: { gte: dayStart }, score: { not: null } },
      select: { score: true },
    }),
  ]);

  // Rough XP-today proxy from scored activity (exact ledger lives on User.xp).
  const xpToday = Math.round(
    answersToday.reduce((s, a) => s + (a.score ?? 0) / 4, 0) + reviewsToday * 2,
  );

  const reviewTarget = Math.min(Math.max(dueCount + reviewsToday, 0), 10);
  const mission: DailyMission = {
    reviewTarget,
    reviewDone: Math.min(reviewsToday, reviewTarget),
    quizTarget: 1,
    quizDone: Math.min(quizzesToday, 1),
    xpTarget: 50,
    xpToday: Math.min(xpToday, 999),
    complete: false,
  };
  mission.complete =
    mission.quizDone >= mission.quizTarget &&
    (reviewTarget === 0 || mission.reviewDone >= reviewTarget);
  return mission;
}

import type { Db } from "@/lib/db";
import { checkBadges } from "./achievements";
import { nextStreak } from "./progression";

/**
 * Apply a qualifying learning activity to the user: XP, streak, lastActiveAt.
 * Returns the updated user plus any newly earned streak badge.
 */
export async function recordActivity(
  db: Db,
  userId: string,
  xpDelta: number,
  now: Date = new Date(),
) {
  const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
  const streak = nextStreak(user.streak, user.lastActiveAt, now);
  const updated = await db.user.update({
    where: { id: userId },
    data: {
      xp: { increment: Math.max(0, Math.round(xpDelta)) },
      streak,
      lastActiveAt: now,
    },
  });
  const newBadges = await checkBadges(db, userId, { type: "streak", days: streak });
  return { user: updated, newBadges };
}

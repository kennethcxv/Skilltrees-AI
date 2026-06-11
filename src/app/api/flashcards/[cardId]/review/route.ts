import { apiHandler, json, readJsonBody } from "@/lib/api";
import { getOwnedFlashcard, requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";
import { recordActivity } from "@/lib/learning/activity";
import { XP } from "@/lib/learning/progression";
import { scheduleReview } from "@/lib/learning/spacedRepetition";
import { flashcardReviewSchema } from "@/lib/validation/inputs";

/** Rate a flashcard (forgot/hard/good/easy) and schedule its next review. */
export const POST = apiHandler(
  async (req, ctx: { params: Promise<{ cardId: string }> }) => {
    const user = await requireUserFromRequest(req);
    const { cardId } = await ctx.params;
    const card = await getOwnedFlashcard(user.id, cardId);
    const { rating } = flashcardReviewSchema.parse(await readJsonBody(req));

    const now = new Date();
    const next = scheduleReview(
      {
        intervalDays: card.intervalDays,
        ease: card.ease,
        reps: card.reps,
        lapses: card.lapses,
      },
      rating,
      now,
    );

    await db.flashcard.update({
      where: { id: card.id },
      data: {
        intervalDays: next.intervalDays,
        ease: next.ease,
        reps: next.reps,
        lapses: next.lapses,
        nextReviewAt: next.nextReviewAt,
        lastReviewedAt: now,
        difficulty: next.difficulty,
      },
    });
    await db.reviewLog.create({
      data: {
        userId: user.id,
        flashcardId: card.id,
        rating,
        intervalDays: next.intervalDays,
        reviewedAt: now,
      },
    });
    await recordActivity(db, user.id, XP.flashcardReview, now);

    const remaining = await db.flashcard.count({
      where: { path: { userId: user.id }, nextReviewAt: { lte: now } },
    });

    return json({
      ok: true,
      nextReviewAt: next.nextReviewAt.toISOString(),
      intervalDays: next.intervalDays,
      xpAwarded: XP.flashcardReview,
      remainingDue: remaining,
    });
  },
);

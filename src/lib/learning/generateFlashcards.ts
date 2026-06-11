import { db } from "@/lib/db";

/** Flashcards for a node (created as part of the node content bundle). */
export async function getFlashcardsForNode(nodeId: string) {
  return db.flashcard.findMany({
    where: { nodeId },
    orderBy: { createdAt: "asc" },
  });
}

/** Due cards across all of a user's paths — the review queue. */
export async function getDueFlashcards(userId: string, now: Date = new Date(), limit = 50) {
  return db.flashcard.findMany({
    where: { path: { userId }, nextReviewAt: { lte: now } },
    include: { path: { select: { id: true, title: true, emoji: true } }, node: { select: { title: true } } },
    orderBy: { nextReviewAt: "asc" },
    take: limit,
  });
}

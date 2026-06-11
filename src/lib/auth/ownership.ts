import { forbidden, notFound, unauthorized } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth/session";
import { db } from "@/lib/db";

/**
 * Every resource read in a mutation flows through these helpers, so
 * cross-user access is structurally impossible rather than per-route luck.
 */

export async function requireUserFromRequest(req: Request) {
  const user = await getUserFromRequest(req);
  if (!user) throw unauthorized();
  return user;
}

export async function getOwnedPath(userId: string, pathId: string) {
  const path = await db.learningPath.findUnique({ where: { id: pathId } });
  if (!path) throw notFound("Learning path");
  if (path.userId !== userId) throw forbidden();
  return path;
}

export async function getOwnedNode(userId: string, nodeId: string) {
  const node = await db.skillNode.findUnique({
    where: { id: nodeId },
    include: { path: true },
  });
  if (!node) throw notFound("Skill node");
  if (node.path.userId !== userId) throw forbidden();
  return node;
}

export async function getOwnedFlashcard(userId: string, cardId: string) {
  const card = await db.flashcard.findUnique({
    where: { id: cardId },
    include: { path: { select: { userId: true } } },
  });
  if (!card) throw notFound("Flashcard");
  if (card.path.userId !== userId) throw forbidden();
  return card;
}

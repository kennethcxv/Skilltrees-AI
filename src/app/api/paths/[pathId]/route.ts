import { apiHandler, json } from "@/lib/api";
import { getOwnedPath, requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";

export const DELETE = apiHandler(
  async (req, ctx: { params: Promise<{ pathId: string }> }) => {
    const user = await requireUserFromRequest(req);
    const { pathId } = await ctx.params;
    const path = await getOwnedPath(user.id, pathId);
    // Cascades to nodes, questions, flashcards, challenges, tutor messages.
    await db.learningPath.delete({ where: { id: path.id } });
    return json({ ok: true });
  },
);

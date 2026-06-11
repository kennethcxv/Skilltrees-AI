import { apiHandler, badRequest, json } from "@/lib/api";
import { getOwnedNode, requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";
import { recordActivity } from "@/lib/learning/activity";
import { generateAndStoreNodeContent } from "@/lib/learning/generateNodeContent";
import { XP } from "@/lib/learning/progression";

/**
 * Open a node: locked -> rejected; unlocked -> in_progress (+first-read XP);
 * ensures the content bundle exists (lazy generation point).
 */
export const POST = apiHandler(
  async (req, ctx: { params: Promise<{ nodeId: string }> }) => {
    const user = await requireUserFromRequest(req);
    const { nodeId } = await ctx.params;
    const node = await getOwnedNode(user.id, nodeId);

    if (node.status === "locked") {
      throw badRequest("This node is still locked — complete the previous one first.");
    }

    await generateAndStoreNodeContent(node.id);

    let xpAwarded = 0;
    if (node.status === "unlocked") {
      await db.skillNode.update({
        where: { id: node.id },
        data: { status: "in_progress" },
      });
      xpAwarded = XP.lessonRead;
      await recordActivity(db, user.id, xpAwarded);
    }

    return json({ ok: true, xpAwarded });
  },
);

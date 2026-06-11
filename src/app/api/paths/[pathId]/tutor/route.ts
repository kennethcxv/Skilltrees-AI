import { getProvider } from "@/lib/ai/provider";
import { apiHandler, json, readJsonBody } from "@/lib/api";
import { getOwnedPath, requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";
import { weakNodes } from "@/lib/learning/mastery";
import { checkRateLimit } from "@/lib/rateLimit";
import type { Level, TutorTurn } from "@/lib/types";
import { tutorMessageSchema } from "@/lib/validation/inputs";

/**
 * Path tutor chat. The tutor sees the learner's real state: completed nodes,
 * weak areas, and recent quiz performance — and is instructed to guide with
 * hints rather than dump answers.
 */
export const POST = apiHandler(
  async (req, ctx: { params: Promise<{ pathId: string }> }) => {
    const user = await requireUserFromRequest(req);
    checkRateLimit(req, "tutor");
    const { pathId } = await ctx.params;
    const path = await getOwnedPath(user.id, pathId);
    const { message } = tutorMessageSchema.parse(await readJsonBody(req));

    await db.tutorMessage.create({
      data: { pathId: path.id, userId: user.id, role: "user", content: message },
    });

    const [nodes, history, recentQuizzes] = await Promise.all([
      db.skillNode.findMany({
        where: { pathId: path.id },
        orderBy: { order: "asc" },
        select: { title: true, status: true, masteryScore: true },
      }),
      db.tutorMessage.findMany({
        where: { pathId: path.id },
        orderBy: { createdAt: "desc" },
        take: 12,
      }),
      db.userAnswer.findMany({
        where: { userId: user.id, kind: "quiz_session", node: { pathId: path.id } },
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { node: { select: { title: true } } },
      }),
    ]);

    const provider = await getProvider();
    const reply = await provider.tutorReply({
      topic: path.topic,
      pathTitle: path.title,
      level: path.level as Level,
      completedNodes: nodes.filter((n) => n.status === "completed").map((n) => n.title),
      currentNode: nodes.find((n) => n.status === "in_progress" || n.status === "unlocked")
        ?.title,
      weakAreas: weakNodes(nodes).map((n) => n.title),
      recentQuizScores: recentQuizzes
        .filter((q) => q.node)
        .map((q) => ({ node: q.node!.title, score: q.score ?? 0 })),
      messages: history
        .reverse()
        .map((m): TutorTurn => ({ role: m.role === "user" ? "user" : "assistant", content: m.content })),
    });

    const saved = await db.tutorMessage.create({
      data: { pathId: path.id, userId: user.id, role: "assistant", content: reply },
    });

    return json({ reply: saved.content, id: saved.id });
  },
);

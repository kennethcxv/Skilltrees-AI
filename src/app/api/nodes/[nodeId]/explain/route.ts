import { apiHandler, json, readJsonBody } from "@/lib/api";
import { getOwnedNode, requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";
import { toJson } from "@/lib/db/json";
import { checkBadges } from "@/lib/learning/achievements";
import { recordActivity } from "@/lib/learning/activity";
import { conceptTermsFromContent, evaluateAnswer } from "@/lib/learning/evaluateAnswer";
import { computeNodeMastery, computePathMastery } from "@/lib/learning/mastery";
import { evaluationXp } from "@/lib/learning/progression";
import { checkRateLimit } from "@/lib/rateLimit";
import { explainSchema } from "@/lib/validation/inputs";

/** Explain-it-back: the learner teaches the concept; the evaluator grades it. */
export const POST = apiHandler(
  async (req, ctx: { params: Promise<{ nodeId: string }> }) => {
    const user = await requireUserFromRequest(req);
    checkRateLimit(req, "evaluate");
    const { nodeId } = await ctx.params;
    const node = await getOwnedNode(user.id, nodeId);
    const { answer } = explainSchema.parse(await readJsonBody(req));

    const evaluation = await evaluateAnswer({
      kind: "explain",
      topic: node.path.topic,
      nodeTitle: node.title,
      prompt: `Explain "${node.title}" in your own words, as if teaching a friend.`,
      keyConcepts: conceptTermsFromContent(node.content),
      answer,
    });

    await db.userAnswer.create({
      data: {
        userId: user.id,
        nodeId: node.id,
        kind: "explain",
        answer: answer.slice(0, 5000),
        score: evaluation.score,
        feedback: toJson(evaluation),
      },
    });

    const bestExplain = Math.max(node.explainScore ?? 0, evaluation.score);
    const masteryScore = computeNodeMastery({
      quizScore: node.quizScore,
      explainScore: bestExplain,
      challengeScore: node.challengeScore,
    });
    await db.skillNode.update({
      where: { id: node.id },
      data: { explainScore: bestExplain, masteryScore },
    });
    const allNodes = await db.skillNode.findMany({
      where: { pathId: node.pathId },
      select: { status: true, masteryScore: true },
    });
    await db.learningPath.update({
      where: { id: node.pathId },
      data: { masteryScore: computePathMastery(allNodes) },
    });

    const improved = evaluation.score > (node.explainScore ?? 0);
    const xpAwarded = improved ? evaluationXp("explain", evaluation.score) : 0;
    const { newBadges } = await recordActivity(db, user.id, xpAwarded);
    newBadges.push(
      ...(await checkBadges(db, user.id, { type: "explain", score: evaluation.score })),
    );

    return json({ evaluation, xpAwarded, masteryScore, newBadges });
  },
);

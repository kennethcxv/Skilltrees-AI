import { apiHandler, badRequest, json, readJsonBody } from "@/lib/api";
import { getOwnedNode, requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";
import { parseStringArray, toJson } from "@/lib/db/json";
import { recordActivity } from "@/lib/learning/activity";
import { conceptTermsFromContent, evaluateAnswer } from "@/lib/learning/evaluateAnswer";
import { computeNodeMastery, computePathMastery } from "@/lib/learning/mastery";
import { evaluationXp } from "@/lib/learning/progression";
import { checkRateLimit } from "@/lib/rateLimit";
import { challengeSubmitSchema } from "@/lib/validation/inputs";

/** Practical challenge submission, graded against the rubric. */
export const POST = apiHandler(
  async (req, ctx: { params: Promise<{ nodeId: string }> }) => {
    const user = await requireUserFromRequest(req);
    checkRateLimit(req, "evaluate");
    const { nodeId } = await ctx.params;
    const node = await getOwnedNode(user.id, nodeId);
    const { challengeId, answer } = challengeSubmitSchema.parse(await readJsonBody(req));

    const challenge = await db.challenge.findUnique({ where: { id: challengeId } });
    if (!challenge || challenge.nodeId !== node.id) {
      throw badRequest("That challenge doesn't belong to this node.");
    }
    const rubric = parseStringArray(challenge.rubric);

    const evaluation = await evaluateAnswer({
      kind: "challenge",
      topic: node.path.topic,
      nodeTitle: node.title,
      prompt: challenge.prompt,
      rubric,
      expectedAnswer: challenge.sampleAnswer,
      keyConcepts: conceptTermsFromContent(node.content),
      answer,
    });

    await db.userAnswer.create({
      data: {
        userId: user.id,
        nodeId: node.id,
        challengeId: challenge.id,
        kind: "challenge",
        answer: answer.slice(0, 5000),
        score: evaluation.score,
        feedback: toJson(evaluation),
      },
    });

    const bestChallenge = Math.max(node.challengeScore ?? 0, evaluation.score);
    const masteryScore = computeNodeMastery({
      quizScore: node.quizScore,
      explainScore: node.explainScore,
      challengeScore: bestChallenge,
    });
    await db.skillNode.update({
      where: { id: node.id },
      data: { challengeScore: bestChallenge, masteryScore },
    });
    const allNodes = await db.skillNode.findMany({
      where: { pathId: node.pathId },
      select: { status: true, masteryScore: true },
    });
    await db.learningPath.update({
      where: { id: node.pathId },
      data: { masteryScore: computePathMastery(allNodes) },
    });

    const improved = evaluation.score > (node.challengeScore ?? 0);
    const xpAwarded = improved ? evaluationXp("challenge", evaluation.score) : 0;
    const { newBadges } = await recordActivity(db, user.id, xpAwarded);

    return json({
      evaluation,
      xpAwarded,
      masteryScore,
      newBadges,
      sampleAnswer: challenge.sampleAnswer,
    });
  },
);

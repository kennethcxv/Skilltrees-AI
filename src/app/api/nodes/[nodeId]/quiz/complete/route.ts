import { apiHandler, badRequest, json, readJsonBody } from "@/lib/api";
import { getOwnedNode, requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";
import { parseNumberArray, toJson } from "@/lib/db/json";
import { checkBadges, type BadgeCode } from "@/lib/learning/achievements";
import { recordActivity } from "@/lib/learning/activity";
import { generateAndStoreNodeContent } from "@/lib/learning/generateNodeContent";
import { computeNodeMastery, computePathMastery, computePathProgress } from "@/lib/learning/mastery";
import {
  computeUnlocks,
  gradeMcq,
  gradeShortAnswerHeuristic,
  QUIZ_PASS_THRESHOLD,
  quizXp,
  scoreQuiz,
  type GradedQuestion,
} from "@/lib/learning/progression";
import { quizCompleteSchema } from "@/lib/validation/inputs";

/**
 * Final quiz submission: grades everything server-side, awards XP, updates
 * mastery, completes the node on a pass, and unlocks what follows.
 */
export const POST = apiHandler(
  async (req, ctx: { params: Promise<{ nodeId: string }> }) => {
    const user = await requireUserFromRequest(req);
    const { nodeId } = await ctx.params;
    const node = await getOwnedNode(user.id, nodeId);
    if (node.status === "locked") throw badRequest("This node is locked.");
    const { answers } = quizCompleteSchema.parse(await readJsonBody(req));

    const questions = await db.quizQuestion.findMany({ where: { nodeId: node.id } });
    if (questions.length === 0) throw badRequest("This node has no quiz yet — open the lesson first.");
    const byId = new Map(questions.map((q) => [q.id, q]));

    const graded: GradedQuestion[] = [];
    for (const a of answers) {
      const q = byId.get(a.questionId);
      if (!q) throw badRequest("Answer submitted for an unknown question.");
      const credit =
        q.type === "mcq"
          ? gradeMcq(q.answer, a.answer)
            ? 1
            : 0
          : gradeShortAnswerHeuristic(q.answer, a.answer);
      graded.push({ questionId: q.id, correct: credit >= 0.75, credit });

      await db.userAnswer.create({
        data: {
          userId: user.id,
          nodeId: node.id,
          questionId: q.id,
          kind: q.type === "mcq" ? "quiz" : "short",
          answer: a.answer.slice(0, 2000),
          score: Math.round(credit * 100),
        },
      });
    }
    if (graded.length !== questions.length) {
      throw badRequest("Please answer every question before submitting.");
    }

    const score = scoreQuiz(graded);
    const passed = score >= QUIZ_PASS_THRESHOLD;
    const wasCompleted = node.status === "completed";

    // Session record for streak/mission/history.
    await db.userAnswer.create({
      data: {
        userId: user.id,
        nodeId: node.id,
        kind: "quiz_session",
        answer: toJson({ answers: answers.length }),
        score,
      },
    });

    const bestQuizScore = Math.max(node.quizScore ?? 0, score);
    const masteryScore = computeNodeMastery({
      quizScore: bestQuizScore,
      explainScore: node.explainScore,
      challengeScore: node.challengeScore,
    });

    const unlockedNodes: { id: string; title: string }[] = [];
    let xpAwarded = 0;

    await db.skillNode.update({
      where: { id: node.id },
      data: {
        quizScore: bestQuizScore,
        masteryScore,
        ...(passed && !wasCompleted
          ? { status: "completed", completedAt: new Date() }
          : {}),
      },
    });

    if (passed) {
      // XP only on first completion — retakes improve mastery, not farm XP.
      if (!wasCompleted) xpAwarded = quizXp(node.xpReward, score);

      const siblings = await db.skillNode.findMany({
        where: { pathId: node.pathId },
        select: { id: true, order: true, status: true, prerequisites: true, title: true },
      });
      const toUnlock = computeUnlocks(
        siblings.map((s) => ({
          id: s.id,
          order: s.order,
          status: s.id === node.id ? "completed" : s.status,
          prerequisites: parseNumberArray(s.prerequisites),
        })),
      );
      if (toUnlock.length > 0) {
        await db.skillNode.updateMany({
          where: { id: { in: toUnlock } },
          data: { status: "unlocked" },
        });
        for (const id of toUnlock) {
          const s = siblings.find((x) => x.id === id);
          if (s) unlockedNodes.push({ id: s.id, title: s.title });
          // Pre-generate content so the next node opens instantly; non-fatal.
          try {
            await generateAndStoreNodeContent(id);
          } catch (err) {
            console.warn("[quiz] lazy content generation failed:", err);
          }
        }
      }
    }

    // Refresh path aggregates.
    const allNodes = await db.skillNode.findMany({
      where: { pathId: node.pathId },
      select: { status: true, masteryScore: true },
    });
    const progress = computePathProgress(allNodes);
    await db.learningPath.update({
      where: { id: node.pathId },
      data: {
        progress,
        masteryScore: computePathMastery(allNodes),
        status: progress >= 1 ? "completed" : "active",
      },
    });

    const newBadges: BadgeCode[] = [];
    if (xpAwarded > 0) {
      const { newBadges: streakBadges } = await recordActivity(db, user.id, xpAwarded);
      newBadges.push(...streakBadges);
    } else {
      const { newBadges: streakBadges } = await recordActivity(db, user.id, 0);
      newBadges.push(...streakBadges);
    }
    newBadges.push(...(await checkBadges(db, user.id, { type: "quiz", score })));
    if (passed && !wasCompleted) {
      newBadges.push(...(await checkBadges(db, user.id, { type: "node_completed" })));
    }

    return json({
      score,
      passed,
      passThreshold: QUIZ_PASS_THRESHOLD,
      xpAwarded,
      masteryScore,
      results: graded,
      unlockedNodes,
      newBadges,
      pathProgress: progress,
    });
  },
);

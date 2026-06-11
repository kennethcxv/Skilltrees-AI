import { apiHandler, json, notFound, readJsonBody } from "@/lib/api";
import { getOwnedNode, requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";
import { fromJson, stringArraySchema } from "@/lib/db/json";
import { gradeMcq, gradeShortAnswerHeuristic } from "@/lib/learning/progression";
import { quizCheckSchema } from "@/lib/validation/inputs";

/**
 * Per-question instant feedback. Correct answers live server-side only;
 * the client never receives them ahead of submission.
 */
export const POST = apiHandler(
  async (req, ctx: { params: Promise<{ nodeId: string }> }) => {
    const user = await requireUserFromRequest(req);
    const { nodeId } = await ctx.params;
    const node = await getOwnedNode(user.id, nodeId);
    const { questionId, answer } = quizCheckSchema.parse(await readJsonBody(req));

    const question = await db.quizQuestion.findUnique({ where: { id: questionId } });
    if (!question || question.nodeId !== node.id) throw notFound("Question");

    let correct: boolean;
    let credit: number;
    if (question.type === "mcq") {
      correct = gradeMcq(question.answer, answer);
      credit = correct ? 1 : 0;
    } else {
      credit = gradeShortAnswerHeuristic(question.answer, answer);
      correct = credit >= 0.75;
    }

    const options = question.options
      ? fromJson(question.options, stringArraySchema, [])
      : null;

    return json({
      correct,
      credit,
      explanation: question.explanation,
      correctAnswer:
        question.type === "mcq" && options
          ? options[Number(question.answer)] ?? null
          : question.answer,
    });
  },
);

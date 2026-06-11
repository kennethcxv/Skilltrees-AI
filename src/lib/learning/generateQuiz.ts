import { db } from "@/lib/db";
import { fromJson, stringArraySchema } from "@/lib/db/json";

/** Quiz question shape exposed to the client — never includes the answer. */
export interface ClientQuizQuestion {
  id: string;
  type: "mcq" | "short";
  question: string;
  options: string[] | null;
  order: number;
}

export async function getQuizForNode(nodeId: string): Promise<ClientQuizQuestion[]> {
  const questions = await db.quizQuestion.findMany({
    where: { nodeId },
    orderBy: { order: "asc" },
  });
  return questions.map((q) => ({
    id: q.id,
    type: q.type === "mcq" ? "mcq" : "short",
    question: q.question,
    options: q.options ? fromJson(q.options, stringArraySchema, []) : null,
    order: q.order,
  }));
}

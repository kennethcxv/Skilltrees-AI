import { getProvider } from "@/lib/ai/provider";
import { fromJson } from "@/lib/db/json";
import { lessonContentSchema, type EvalInput, type Evaluation, type LessonContent } from "@/lib/types";

/** Run the provider's evaluator over a learner's free-text answer. */
export async function evaluateAnswer(input: EvalInput): Promise<Evaluation> {
  const provider = await getProvider();
  return provider.evaluateAnswer(input);
}

export function parseLesson(raw: string | null | undefined): LessonContent | null {
  return fromJson<LessonContent | null>(raw, lessonContentSchema.nullable(), null);
}

/** Pull key concept terms from a node's stored lesson JSON for grounding. */
export function conceptTermsFromContent(raw: string | null): string[] {
  return parseLesson(raw)?.concepts.map((c) => c.term) ?? [];
}

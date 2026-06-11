import { getProvider } from "@/lib/ai/provider";
import { db } from "@/lib/db";
import { toJson } from "@/lib/db/json";
import type { Level, NodeContent, Style } from "@/lib/types";

/**
 * Generate and persist the full content bundle (lesson, quiz, flashcards,
 * challenge) for a node. Idempotent: returns early if content exists.
 */
export async function generateAndStoreNodeContent(nodeId: string): Promise<void> {
  const node = await db.skillNode.findUnique({
    where: { id: nodeId },
    include: { path: true, quizQuestions: { select: { id: true }, take: 1 } },
  });
  if (!node) throw new Error(`Node ${nodeId} not found`);
  if (node.content && node.quizQuestions.length > 0) return;

  const provider = await getProvider();
  const content: NodeContent = await provider.generateNodeContent({
    pathTopic: node.path.topic,
    pathTitle: node.path.title,
    level: node.path.level as Level,
    style: node.path.style as Style,
    nodeTitle: node.title,
    nodeDescription: node.description,
    sectionTitle: node.levelSection,
    sourceText: node.path.sourceText ?? undefined,
  });

  await storeNodeContent(node.id, node.pathId, content);
}

export async function storeNodeContent(
  nodeId: string,
  pathId: string,
  content: NodeContent,
): Promise<void> {
  await db.$transaction([
    db.skillNode.update({
      where: { id: nodeId },
      data: { content: toJson(content.lesson) },
    }),
    db.quizQuestion.deleteMany({ where: { nodeId } }),
    db.quizQuestion.createMany({
      data: content.quiz.map((q, i) => ({
        nodeId,
        type: q.type,
        question: q.question,
        options: q.options ? toJson(q.options) : null,
        answer: q.type === "mcq" ? String(q.answerIndex ?? 0) : (q.answerText ?? ""),
        explanation: q.explanation,
        order: i,
      })),
    }),
    db.challenge.deleteMany({ where: { nodeId } }),
    db.challenge.create({
      data: {
        nodeId,
        kind: content.challenge.kind,
        prompt: content.challenge.prompt,
        rubric: toJson(content.challenge.rubric),
        sampleAnswer: content.challenge.sampleAnswer,
      },
    }),
    db.flashcard.createMany({
      data: content.flashcards.map((f) => ({
        pathId,
        nodeId,
        front: f.front,
        back: f.back,
      })),
    }),
  ]);
}

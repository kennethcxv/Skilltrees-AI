import { ArrowLeft, Lock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NodeLoop } from "@/components/learn/node-loop";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { parseStringArray } from "@/lib/db/json";
import { parseLesson } from "@/lib/learning/evaluateAnswer";
import { generateAndStoreNodeContent } from "@/lib/learning/generateNodeContent";
import { fromJson, stringArraySchema } from "@/lib/db/json";

export default async function NodePage({
  params,
}: {
  params: Promise<{ pathId: string; nodeId: string }>;
}) {
  const user = await requireUser();
  const { pathId, nodeId } = await params;

  const node = await db.skillNode.findUnique({
    where: { id: nodeId },
    include: { path: true },
  });
  if (!node || node.pathId !== pathId || node.path.userId !== user.id) notFound();

  if (node.status === "locked") {
    return (
      <div className="mx-auto flex w-full max-w-md flex-col items-center px-5 py-24 text-center">
        <span className="flex size-16 items-center justify-center rounded-full border-2 border-edge bg-surface text-muted">
          <Lock className="size-7" />
        </span>
        <h1 className="mt-5 text-xl font-bold">This node is still locked</h1>
        <p className="mt-2 text-sm text-muted">
          Pass the quiz on the previous node to unlock "{node.title}". The tree
          grows in order — that's the point.
        </p>
        <Link href={`/paths/${pathId}`} className="mt-6">
          <Button variant="outline">
            <ArrowLeft className="size-4" /> Back to the tree
          </Button>
        </Link>
      </div>
    );
  }

  // Lazy materialization: idempotent, no user-visible state change.
  // (Status transition + XP happen via POST /api/nodes/:id/start from the client.)
  if (!node.content) {
    await generateAndStoreNodeContent(node.id);
  }

  const [fresh, questions, flashcards, challenge] = await Promise.all([
    db.skillNode.findUniqueOrThrow({ where: { id: node.id } }),
    db.quizQuestion.findMany({ where: { nodeId: node.id }, orderBy: { order: "asc" } }),
    db.flashcard.findMany({ where: { nodeId: node.id }, orderBy: { createdAt: "asc" } }),
    db.challenge.findFirst({ where: { nodeId: node.id } }),
  ]);

  const lesson = parseLesson(fresh.content);
  if (!lesson) {
    return (
      <div className="mx-auto w-full max-w-md px-5 py-24 text-center">
        <p className="text-sm text-muted">
          We couldn't load this lesson. Head back to the tree and try again.
        </p>
        <Link href={`/paths/${pathId}`} className="mt-4 inline-block">
          <Button variant="outline">Back to the tree</Button>
        </Link>
      </div>
    );
  }

  return (
    <NodeLoop
      pathId={pathId}
      pathTitle={node.path.title}
      node={{
        id: fresh.id,
        title: fresh.title,
        description: fresh.description,
        status: fresh.status,
        xpReward: fresh.xpReward,
        estimatedMinutes: fresh.estimatedMinutes,
        difficulty: fresh.difficulty,
        masteryScore: fresh.masteryScore,
        quizScore: fresh.quizScore,
        explainScore: fresh.explainScore,
        challengeScore: fresh.challengeScore,
      }}
      lesson={lesson}
      questions={questions.map((q) => ({
        id: q.id,
        type: q.type === "mcq" ? ("mcq" as const) : ("short" as const),
        question: q.question,
        options: q.options ? fromJson(q.options, stringArraySchema, []) : null,
      }))}
      flashcards={flashcards.map((f) => ({ id: f.id, front: f.front, back: f.back }))}
      challenge={
        challenge
          ? {
              id: challenge.id,
              kind: challenge.kind,
              prompt: challenge.prompt,
              rubric: parseStringArray(challenge.rubric),
            }
          : null
      }
    />
  );
}

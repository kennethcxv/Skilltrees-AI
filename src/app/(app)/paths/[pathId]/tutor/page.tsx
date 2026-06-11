import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TutorChat } from "@/components/tutor/tutor-chat";
import { Badge } from "@/components/ui/badge";
import { requireUser } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { weakNodes } from "@/lib/learning/mastery";

export default async function TutorPage({
  params,
}: {
  params: Promise<{ pathId: string }>;
}) {
  const user = await requireUser();
  const { pathId } = await params;

  const path = await db.learningPath.findUnique({
    where: { id: pathId },
    include: {
      nodes: { select: { title: true, status: true, masteryScore: true } },
      tutorMessages: { orderBy: { createdAt: "asc" }, take: 100 },
    },
  });
  if (!path || path.userId !== user.id) notFound();

  const completed = path.nodes.filter((n) => n.status === "completed").length;
  const weak = weakNodes(path.nodes);

  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          href={`/paths/${path.id}`}
          className="flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> {path.emoji} {path.title}
        </Link>
        <div className="flex gap-2">
          <Badge variant="green">{completed} done</Badge>
          {weak.length > 0 && <Badge variant="gold">{weak.length} weak</Badge>}
        </div>
      </div>

      <h1 className="mt-5 text-xl font-extrabold tracking-tight">Path tutor</h1>
      <p className="mt-1 text-xs text-muted">
        Knows your progress · guides with hints, not answers
      </p>

      <div className="mt-5">
        <TutorChat
          pathId={path.id}
          tutorName="Tutor"
          initialMessages={path.tutorMessages.map((m) => ({
            id: m.id,
            role: m.role === "user" ? ("user" as const) : ("assistant" as const),
            content: m.content,
          }))}
        />
      </div>
    </div>
  );
}

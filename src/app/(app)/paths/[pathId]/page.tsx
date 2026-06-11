import { ArrowRight, Clock, MessageCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SkillTree } from "@/components/tree/skill-tree";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { requireUser } from "@/lib/auth/server";
import { db } from "@/lib/db";

export default async function PathPage({
  params,
  searchParams,
}: {
  params: Promise<{ pathId: string }>;
  searchParams: Promise<{ planted?: string }>;
}) {
  const user = await requireUser();
  const { pathId } = await params;
  const { planted } = await searchParams;

  const path = await db.learningPath.findUnique({
    where: { id: pathId },
    include: { nodes: { orderBy: { order: "asc" } } },
  });
  if (!path || path.userId !== user.id) notFound();

  const completed = path.nodes.filter((n) => n.status === "completed").length;
  const minutesLeft = path.nodes
    .filter((n) => n.status !== "completed")
    .reduce((s, n) => s + n.estimatedMinutes, 0);
  const currentNode = path.nodes.find(
    (n) => n.status === "in_progress" || n.status === "unlocked",
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8">
      {planted && (
        <div className="glass-strong mb-6 animate-pop rounded-2xl border-primary/30 p-4 text-center">
          <p className="text-sm font-semibold text-primary">
            🌱 Your skill tree is planted! Node 1 is unlocked — go get it.
          </p>
        </div>
      )}

      {/* Path header */}
      <Card raised>
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-foreground/6 text-3xl">
                {path.emoji}
              </span>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                  {path.title}
                </h1>
                <p className="mt-1 max-w-xl text-sm text-muted">{path.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="blue" className="capitalize">
                    {path.level}
                  </Badge>
                  <Badge className="capitalize">{path.style.replace("_", " ")}</Badge>
                  {path.goal && <Badge variant="default">🎯 {path.goal}</Badge>}
                  {path.sourceType === "youtube" && <Badge variant="danger">▶ YouTube</Badge>}
                </div>
              </div>
            </div>
            <Link href={`/paths/${path.id}/tutor`}>
              <Button variant="secondary">
                <MessageCircle className="size-4" /> Ask the tutor
              </Button>
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-muted">Progress</span>
                <span className="font-bold">
                  {completed}/{path.nodes.length} nodes
                </span>
              </div>
              <ProgressBar value={path.progress * 100} className="mt-2" />
            </div>
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-muted">Mastery</span>
                <span className="font-bold">{Math.round(path.masteryScore)}%</span>
              </div>
              <ProgressBar
                value={path.masteryScore}
                className="mt-2"
                barClassName="from-gold to-primary"
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-muted sm:justify-end">
              <Clock className="size-4" />
              <span>
                ~{minutesLeft} min left · {path.timePerDay} min/day pace
              </span>
            </div>
          </div>

          {currentNode && (
            <div className="mt-6 flex justify-center sm:justify-start">
              <Link href={`/paths/${path.id}/nodes/${currentNode.id}`}>
                <Button size="lg">
                  <Sparkles className="size-4" />
                  {currentNode.status === "in_progress" ? "Resume" : "Continue"}:{" "}
                  {currentNode.title.length > 32
                    ? `${currentNode.title.slice(0, 32)}…`
                    : currentNode.title}
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          )}
          {path.status === "completed" && (
            <div className="mt-6 rounded-2xl border border-gold/30 bg-gold/8 p-4 text-center">
              <p className="text-sm font-bold text-gold">
                🏆 Path complete — {Math.round(path.masteryScore)}% mastery. Keep it
                sharp in Review.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* The tree */}
      <div className="mt-10">
        <SkillTree pathId={path.id} nodes={path.nodes} />
      </div>

      {/* Floating tutor button (mobile) */}
      <Link
        href={`/paths/${path.id}/tutor`}
        className="fixed bottom-20 right-4 z-30 flex size-12 items-center justify-center rounded-full bg-secondary text-background shadow-lg sm:hidden"
        aria-label="Ask the tutor"
      >
        <MessageCircle className="size-5" />
      </Link>
    </div>
  );
}

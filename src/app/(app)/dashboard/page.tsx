import {
  ArrowRight,
  Flame,
  Plus,
  RefreshCcw,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PathCard } from "@/components/dashboard/path-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import { requireUser } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { getDailyMission } from "@/lib/learning/mission";
import { levelProgress } from "@/lib/learning/progression";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

const SUGGESTED = [
  { topic: "Negotiation Skills", emoji: "🤝" },
  { topic: "Public Speaking", emoji: "🎤" },
  { topic: "Photography Basics", emoji: "📷" },
  { topic: "Spanish for Travel", emoji: "🇪🇸" },
  { topic: "Chess Openings", emoji: "♟️" },
  { topic: "Mechanical Watches", emoji: "⌚" },
];

export default async function DashboardPage() {
  const user = await requireUser();
  const now = new Date();

  const [paths, mission, reviewDue, recentAnswers] = await Promise.all([
    db.learningPath.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      include: { nodes: { select: { status: true } } },
    }),
    getDailyMission(db, user.id, now),
    db.flashcard.count({
      where: { path: { userId: user.id }, nextReviewAt: { lte: now } },
    }),
    db.userAnswer.findMany({
      where: { userId: user.id, kind: { in: ["quiz_session", "explain", "challenge"] } },
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { node: { select: { title: true, pathId: true } } },
    }),
  ]);

  const lv = levelProgress(user.xp);
  const activePaths = paths.filter((p) => p.status !== "archived");

  // "Continue learning": most recently touched active path's current node.
  const continuePath = activePaths.find((p) => p.status === "active");
  const continueNode = continuePath
    ? await db.skillNode.findFirst({
        where: {
          pathId: continuePath.id,
          status: { in: ["in_progress", "unlocked"] },
        },
        orderBy: { order: "asc" },
      })
    : null;

  const firstName = user.name.split(" ")[0];

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {user.streak > 1 ? `Day ${user.streak} — keep it alive, ${firstName} 🔥` : `Welcome back, ${firstName}`}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {mission.complete
              ? "Today's mission complete. You're ahead of 99% of watchers."
              : "Small session today beats a big session someday."}
          </p>
        </div>
        <Link href="/create">
          <Button size="lg">
            <Plus className="size-4" /> New skill tree
          </Button>
        </Link>
      </div>

      {/* Stats row */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gold/12 text-gold">
              <Zap className="size-5" />
            </span>
            <div>
              <p className="text-lg font-extrabold leading-none">{formatNumber(user.xp)}</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-muted">
                Total XP
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-danger/12 text-danger">
              <Flame className="size-5" />
            </span>
            <div>
              <p className="text-lg font-extrabold leading-none">{user.streak} days</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-muted">
                Streak
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <ProgressRing value={lv.pct} size={40} stroke={4}>
              <span className="text-[11px] font-extrabold">{lv.level}</span>
            </ProgressRing>
            <div>
              <p className="text-lg font-extrabold leading-none">Level {lv.level}</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-muted">
                {lv.needed - lv.current} XP to next
              </p>
            </div>
          </CardContent>
        </Card>
        <Link href="/review" className="block">
          <Card className="h-full transition-colors hover:border-secondary/40">
            <CardContent className="flex items-center gap-3 p-4">
              <span className="flex size-10 items-center justify-center rounded-xl bg-secondary/12 text-secondary">
                <RefreshCcw className="size-5" />
              </span>
              <div>
                <p className="text-lg font-extrabold leading-none">{reviewDue}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-muted">
                  Reviews due
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Continue + Mission */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card raised className="lg:col-span-2">
          <CardContent className="p-6">
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
              Continue learning
            </p>
            {continuePath && continueNode ? (
              <>
                <div className="mt-3 flex items-center gap-4">
                  <span className="flex size-14 animate-float items-center justify-center rounded-2xl bg-foreground/6 text-3xl">
                    {continuePath.emoji}
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-bold">{continueNode.title}</h2>
                    <p className="truncate text-sm text-muted">
                      {continuePath.title} · {continueNode.estimatedMinutes} min ·{" "}
                      +{continueNode.xpReward} XP
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link href={`/paths/${continuePath.id}/nodes/${continueNode.id}`}>
                    <Button size="lg">
                      {continueNode.status === "in_progress" ? "Resume node" : "Start node"}{" "}
                      <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                  <Link href={`/paths/${continuePath.id}`}>
                    <Button variant="ghost">View tree</Button>
                  </Link>
                </div>
              </>
            ) : activePaths.length > 0 ? (
              <div className="mt-3">
                <h2 className="text-lg font-bold">All caught up 🎉</h2>
                <p className="mt-1 text-sm text-muted">
                  Every unlocked node is complete. Review your weak spots or plant a new tree.
                </p>
                <div className="mt-4 flex gap-3">
                  <Link href="/review">
                    <Button variant="secondary">Review now</Button>
                  </Link>
                  <Link href="/create">
                    <Button variant="outline">New tree</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-3">
                <h2 className="text-lg font-bold">Plant your first skill tree</h2>
                <p className="mt-1 text-sm text-muted">
                  Paste a YouTube tutorial or type a topic — your personalized
                  curriculum is 10 seconds away.
                </p>
                <Link href="/create" className="mt-4 inline-block">
                  <Button size="lg">
                    <Sparkles className="size-4" /> Create my skill tree
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                Daily mission
              </p>
              <Target className="size-4 text-secondary" />
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold">Pass a quiz</span>
                  <span className="text-muted">
                    {mission.quizDone}/{mission.quizTarget}
                  </span>
                </div>
                <ProgressBar
                  value={(mission.quizDone / mission.quizTarget) * 100}
                  className="mt-1.5"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold">Review cards</span>
                  <span className="text-muted">
                    {mission.reviewDone}/{mission.reviewTarget || "—"}
                  </span>
                </div>
                <ProgressBar
                  value={
                    mission.reviewTarget === 0
                      ? 100
                      : (mission.reviewDone / mission.reviewTarget) * 100
                  }
                  className="mt-1.5"
                />
              </div>
              {mission.complete ? (
                <Badge variant="green" className="w-full justify-center py-1.5">
                  Mission complete ✨
                </Badge>
              ) : (
                <p className="text-[11px] leading-relaxed text-muted">
                  Finish the mission to protect your {user.streak}-day streak.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Paths */}
      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Your skill trees</h2>
          {activePaths.length > 0 && (
            <p className="text-xs text-muted">{activePaths.length} active</p>
          )}
        </div>
        {activePaths.length === 0 ? (
          <Card className="mt-4">
            <CardContent className="flex flex-col items-center py-12 text-center">
              <span className="text-4xl">🌱</span>
              <p className="mt-3 font-semibold">No trees planted yet</p>
              <p className="mt-1 max-w-xs text-sm text-muted">
                Your forest starts with one seed. Create a path from any video
                or topic.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {activePaths.map((p) => (
              <PathCard
                key={p.id}
                path={{
                  id: p.id,
                  title: p.title,
                  emoji: p.emoji,
                  level: p.level,
                  progress: p.progress,
                  masteryScore: p.masteryScore,
                  status: p.status,
                  nodeCount: p.nodes.length,
                  completedCount: p.nodes.filter((n) => n.status === "completed").length,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Recent + suggestions */}
      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-sm font-bold">Recent progress</h2>
            {recentAnswers.length === 0 ? (
              <p className="mt-3 text-sm text-muted">
                Your completed quizzes and challenges will show up here.
              </p>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {recentAnswers.map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-3 text-sm">
                    <span className="min-w-0 truncate text-muted">
                      <span className="mr-2">
                        {a.kind === "quiz_session" ? "📝" : a.kind === "explain" ? "🗣️" : "⚡"}
                      </span>
                      {a.node?.title ?? "Practice"}
                    </span>
                    <Badge variant={(a.score ?? 0) >= 70 ? "green" : "default"}>
                      {Math.round(a.score ?? 0)}%
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h2 className="text-sm font-bold">Curious about…</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTED.map((s) => (
                <Link
                  key={s.topic}
                  href={`/create?topic=${encodeURIComponent(s.topic)}`}
                  className="rounded-full border border-edge px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {s.emoji} {s.topic}
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

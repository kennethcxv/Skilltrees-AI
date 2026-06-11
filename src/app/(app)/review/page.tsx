import { ArrowRight, BrainCircuit } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ReviewDeck } from "@/components/review/review-deck";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { requireUser } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { getDueFlashcards } from "@/lib/learning/generateFlashcards";
import { getDailyMission } from "@/lib/learning/mission";
import { startOfDay } from "@/lib/utils";

export const metadata: Metadata = { title: "Review" };

export default async function ReviewPage() {
  const user = await requireUser();
  const now = new Date();

  const [dueCards, weakNodesList, mission, reviewedToday, upcomingCount] =
    await Promise.all([
      getDueFlashcards(user.id, now, 40),
      db.skillNode.findMany({
        where: {
          path: { userId: user.id },
          status: "completed",
          masteryScore: { lt: 60 },
        },
        include: { path: { select: { id: true, title: true, emoji: true } } },
        orderBy: { masteryScore: "asc" },
        take: 6,
      }),
      getDailyMission(db, user.id, now),
      db.reviewLog.count({
        where: { userId: user.id, reviewedAt: { gte: startOfDay(now) } },
      }),
      db.flashcard.count({
        where: {
          path: { userId: user.id },
          nextReviewAt: { gt: now, lte: new Date(now.getTime() + 86_400_000) },
        },
      }),
    ]);

  const missionPct =
    mission.reviewTarget === 0
      ? 100
      : Math.round((mission.reviewDone / mission.reviewTarget) * 100);

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Review</h1>
          <p className="mt-1 text-sm text-muted">
            The forgetting curve is undefeated — unless you show up here.
          </p>
        </div>
        <Badge variant="blue" className="text-sm">
          {reviewedToday} reviewed today
        </Badge>
      </div>

      {/* Daily review mission */}
      <Card className="mt-6">
        <CardContent className="p-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-widest text-secondary">
              Daily review mission
            </span>
            <span className="font-semibold text-muted">
              {mission.reviewDone}/{mission.reviewTarget || "—"} cards
            </span>
          </div>
          <ProgressBar value={missionPct} className="mt-2.5" />
          {missionPct >= 100 && (
            <p className="mt-2 text-xs font-semibold text-primary">
              Mission complete — your future self says thanks. ✨
            </p>
          )}
        </CardContent>
      </Card>

      {/* Due deck */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Due now</h2>
          <p className="text-xs text-muted">
            {dueCards.length} due · {upcomingCount} more in next 24h
          </p>
        </div>
        <div className="mt-4">
          {dueCards.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center py-12 text-center">
                <span className="text-4xl">🧘</span>
                <p className="mt-3 font-semibold">Inbox zero, memory edition</p>
                <p className="mt-1 max-w-xs text-sm text-muted">
                  No cards due. Come back tomorrow, or push deeper into a path
                  to mint new cards.
                </p>
                <Link href="/dashboard" className="mt-4">
                  <Button variant="secondary">
                    Continue learning <ArrowRight className="size-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <ReviewDeck
              cards={dueCards.map((c) => ({
                id: c.id,
                front: c.front,
                back: c.back,
                pathTitle: `${c.path.emoji} ${c.path.title}`,
              }))}
            />
          )}
        </div>
      </div>

      {/* Weak concepts */}
      <div className="mt-10">
        <div className="flex items-center gap-2">
          <BrainCircuit className="size-4 text-gold" />
          <h2 className="text-lg font-bold">Weak spots worth revisiting</h2>
        </div>
        {weakNodesList.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            No shaky nodes — everything you've completed is holding above 60%
            mastery.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {weakNodesList.map((n) => (
              <Link
                key={n.id}
                href={`/paths/${n.path.id}/nodes/${n.id}`}
                className="glass group rounded-2xl p-4 transition-colors hover:border-gold/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{n.title}</p>
                    <p className="mt-0.5 truncate text-xs text-muted">
                      {n.path.emoji} {n.path.title}
                    </p>
                  </div>
                  <Badge variant="gold">{Math.round(n.masteryScore)}%</Badge>
                </div>
                <p className="mt-2 text-[11px] text-muted group-hover:text-gold">
                  Retake the quiz or explain it back to raise mastery →
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

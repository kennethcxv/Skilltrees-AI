"use client";

import { ArrowRight, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/** End-of-loop summary: XP, unlocks, badges, and what to do next. */
export function DoneView({
  pathId,
  sessionXp,
  quizPassed,
  unlockedTitles,
  badges,
}: {
  pathId: string;
  sessionXp: number;
  quizPassed: boolean;
  unlockedTitles: string[];
  badges: string[];
}) {
  return (
    <div className="animate-pop">
      <Card raised className="border-primary/30">
        <CardContent className="flex flex-col items-center p-8 text-center">
          <span className="animate-float text-6xl">{quizPassed ? "🌳" : "🌿"}</span>
          <h2 className="mt-4 text-2xl font-extrabold">
            {quizPassed ? "Node complete — the tree grows" : "Good session"}
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            {quizPassed
              ? "Lesson read, quiz passed, knowledge taught back, challenge faced. That's a full learning loop — the thing most people never do once."
              : "You put in real reps. Pass the quiz when you're ready to unlock the next node."}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <Badge variant="gold" className="text-sm">
              +{sessionXp} XP this session
            </Badge>
            {badges.map((b) => (
              <Badge key={b} variant="green" className="animate-pop">
                🏅 {b.replaceAll("_", " ")}
              </Badge>
            ))}
          </div>

          {unlockedTitles.length > 0 && (
            <div className="mt-5 w-full max-w-sm rounded-2xl border border-primary/25 bg-primary/8 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Next up
              </p>
              {unlockedTitles.map((t) => (
                <p key={t} className="mt-1 text-sm font-semibold">
                  🔓 {t}
                </p>
              ))}
            </div>
          )}

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href={`/paths/${pathId}`}>
              <Button size="lg">
                Back to the tree <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/review">
              <Button size="lg" variant="ghost">
                <RefreshCcw className="size-4" /> Review queue
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

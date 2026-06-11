"use client";

import { ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { LessonContent } from "@/lib/types";
import { ChallengeView } from "./challenge-view";
import { DoneView } from "./done-view";
import { ExplainView } from "./explain-view";
import { FlashcardDeck } from "./flashcard-deck";
import { LessonView } from "./lesson-view";
import { QuizView } from "./quiz-view";

export type Stage = "lesson" | "quiz" | "flashcards" | "explain" | "challenge" | "done";

export interface LoopNode {
  id: string;
  title: string;
  description: string;
  status: string;
  xpReward: number;
  estimatedMinutes: number;
  difficulty: string;
  masteryScore: number;
  quizScore: number | null;
  explainScore: number | null;
  challengeScore: number | null;
}

export interface LoopQuestion {
  id: string;
  type: "mcq" | "short";
  question: string;
  options: string[] | null;
}

export interface LoopFlashcard {
  id: string;
  front: string;
  back: string;
}

export interface LoopChallenge {
  id: string;
  kind: string;
  prompt: string;
  rubric: string[];
}

const STAGES: { key: Stage; label: string; emoji: string }[] = [
  { key: "lesson", label: "Lesson", emoji: "📖" },
  { key: "quiz", label: "Quiz", emoji: "📝" },
  { key: "flashcards", label: "Cards", emoji: "🃏" },
  { key: "explain", label: "Explain", emoji: "🗣️" },
  { key: "challenge", label: "Challenge", emoji: "⚡" },
];

export function NodeLoop({
  pathId,
  pathTitle,
  node,
  lesson,
  questions,
  flashcards,
  challenge,
}: {
  pathId: string;
  pathTitle: string;
  node: LoopNode;
  lesson: LessonContent;
  questions: LoopQuestion[];
  flashcards: LoopFlashcard[];
  challenge: LoopChallenge | null;
}) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("lesson");
  const [sessionXp, setSessionXp] = useState(0);
  const [quizPassed, setQuizPassed] = useState(node.status === "completed");
  const [unlockedTitles, setUnlockedTitles] = useState<string[]>([]);
  const [badges, setBadges] = useState<string[]>([]);
  const started = useRef(false);

  // Mark the node started (unlocked -> in_progress, +read XP). Fire once.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    fetch(`/api/nodes/${node.id}/start`, { method: "POST" })
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.xpAwarded === "number" && d.xpAwarded > 0) {
          setSessionXp((x) => x + d.xpAwarded);
        }
      })
      .catch(() => undefined);
  }, [node.id]);

  const addXp = (xp: number) => setSessionXp((x) => x + xp);
  const addBadges = (b: string[]) => setBadges((prev) => [...new Set([...prev, ...b])]);

  function advance(next: Stage) {
    setStage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (next === "done") router.refresh();
  }

  const stageIndex = STAGES.findIndex((s) => s.key === stage);

  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-6">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3">
        <Link
          href={`/paths/${pathId}`}
          className="flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          <span className="hidden sm:inline">{pathTitle}</span>
          <span className="sm:hidden">Tree</span>
        </Link>
        <div className="flex items-center gap-2">
          {sessionXp > 0 && (
            <Badge variant="gold" className="animate-pop">
              +{sessionXp} XP this session
            </Badge>
          )}
          <Link
            href={`/paths/${pathId}/tutor`}
            className="flex items-center gap-1.5 rounded-xl border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-xs font-semibold text-secondary transition-colors hover:bg-secondary/20"
          >
            <MessageCircle className="size-3.5" /> Tutor
          </Link>
        </div>
      </div>

      {/* Stage stepper */}
      {stage !== "done" && (
        <div className="mt-6 flex items-center gap-1.5">
          {STAGES.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => i <= stageIndex && setStage(s.key)}
              disabled={i > stageIndex}
              className={cn(
                "flex flex-1 cursor-pointer flex-col items-center gap-1 rounded-xl border px-1 py-2 text-[10px] font-bold transition-colors disabled:cursor-default",
                i === stageIndex
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : i < stageIndex
                    ? "border-edge text-foreground/70 hover:border-edge-strong"
                    : "border-edge text-muted/40",
              )}
              aria-current={i === stageIndex ? "step" : undefined}
            >
              <span className="text-sm">{s.emoji}</span>
              <span className="hidden sm:block">{s.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Node header */}
      {stage === "lesson" && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue" className="capitalize">
              {node.difficulty}
            </Badge>
            <Badge>{node.estimatedMinutes} min</Badge>
            <Badge variant="gold">+{node.xpReward} XP</Badge>
            {node.status === "completed" && <Badge variant="green">Completed ✓</Badge>}
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {node.title}
          </h1>
          <p className="mt-1.5 text-sm text-muted">{node.description}</p>
        </div>
      )}

      <div className="mt-6">
        {stage === "lesson" && (
          <LessonView lesson={lesson} onNext={() => advance("quiz")} />
        )}
        {stage === "quiz" && (
          <QuizView
            nodeId={node.id}
            questions={questions}
            onPassed={(xp, unlocked, newBadges) => {
              setQuizPassed(true);
              addXp(xp);
              setUnlockedTitles(unlocked);
              addBadges(newBadges);
            }}
            onContinue={(passed) => advance(passed ? "flashcards" : "lesson")}
          />
        )}
        {stage === "flashcards" && (
          <FlashcardDeck
            cards={flashcards}
            onComplete={(xp) => {
              addXp(xp);
              advance("explain");
            }}
            emptyHint="No cards on this node yet — on to the next step."
          />
        )}
        {stage === "explain" && (
          <ExplainView
            nodeId={node.id}
            nodeTitle={node.title}
            onDone={(xp, newBadges) => {
              addXp(xp);
              addBadges(newBadges);
            }}
            onContinue={() => advance(challenge ? "challenge" : "done")}
          />
        )}
        {stage === "challenge" && challenge && (
          <ChallengeView
            nodeId={node.id}
            challenge={challenge}
            onDone={(xp, newBadges) => {
              addXp(xp);
              addBadges(newBadges);
            }}
            onContinue={() => advance("done")}
          />
        )}
        {stage === "done" && (
          <DoneView
            pathId={pathId}
            sessionXp={sessionXp}
            quizPassed={quizPassed}
            unlockedTitles={unlockedTitles}
            badges={badges}
          />
        )}
      </div>
    </div>
  );
}

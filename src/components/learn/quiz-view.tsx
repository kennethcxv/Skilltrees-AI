"use client";

import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { ProgressBar } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import type { LoopQuestion } from "./node-loop";

interface CheckResult {
  correct: boolean;
  credit: number;
  explanation: string;
  correctAnswer: string | null;
}

interface CompleteResult {
  score: number;
  passed: boolean;
  passThreshold: number;
  xpAwarded: number;
  masteryScore: number;
  unlockedNodes: { id: string; title: string }[];
  newBadges: string[];
}

export function QuizView({
  nodeId,
  questions,
  onPassed,
  onContinue,
}: {
  nodeId: string;
  questions: LoopQuestion[];
  onPassed: (xp: number, unlockedTitles: string[], badges: string[]) => void;
  onContinue: (passed: boolean) => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [shortAnswer, setShortAnswer] = useState("");
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<CheckResult | null>(null);
  const [answers, setAnswers] = useState<{ questionId: string; answer: string }[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [result, setResult] = useState<CompleteResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const question = questions[index];
  const isLast = index === questions.length - 1;

  async function checkAnswer() {
    if (!question || checking) return;
    const answer =
      question.type === "mcq" ? String(selected ?? "") : shortAnswer.trim();
    if (answer === "" || (question.type === "mcq" && selected === null)) return;

    setChecking(true);
    setError(null);
    try {
      const res = await fetch(`/api/nodes/${nodeId}/quiz/check`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ questionId: question.id, answer }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setFeedback(data as CheckResult);
      setAnswers((a) => [...a, { questionId: question.id, answer }]);
      if ((data as CheckResult).correct) setCorrectCount((c) => c + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't check that answer");
    } finally {
      setChecking(false);
    }
  }

  async function nextOrFinish() {
    if (!isLast) {
      setIndex((i) => i + 1);
      setSelected(null);
      setShortAnswer("");
      setFeedback(null);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/nodes/${nodeId}/quiz/complete`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const r = data as CompleteResult;
      setResult(r);
      if (r.passed) {
        onPassed(
          r.xpAwarded,
          r.unlockedNodes.map((n) => n.title),
          r.newBadges,
        );
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't submit the quiz");
    } finally {
      setSubmitting(false);
    }
  }

  function retry() {
    setIndex(0);
    setSelected(null);
    setShortAnswer("");
    setFeedback(null);
    setAnswers([]);
    setCorrectCount(0);
    setResult(null);
  }

  /* ------------------------------ results ----------------------------- */
  if (result) {
    return (
      <div className="animate-pop">
        <Card raised className={cn(result.passed ? "border-primary/40" : "border-danger/30")}>
          <CardContent className="flex flex-col items-center p-8 text-center">
            <span className="text-5xl">{result.passed ? "🎉" : "💪"}</span>
            <h2 className="mt-4 text-2xl font-extrabold">
              {result.passed ? "Node conquered!" : "Almost there"}
            </h2>
            <p className="mt-1 text-sm text-muted">
              You scored{" "}
              <span className={cn("font-bold", result.passed ? "text-primary" : "text-danger")}>
                {result.score}%
              </span>{" "}
              — pass mark is {result.passThreshold}%.
            </p>

            <div className="mt-5 w-full max-w-xs">
              <ProgressBar
                value={result.score}
                barClassName={result.passed ? undefined : "from-danger to-danger"}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {result.xpAwarded > 0 && (
                <Badge variant="gold" className="animate-pop text-sm">
                  +{result.xpAwarded} XP
                </Badge>
              )}
              <Badge variant="blue">Mastery {Math.round(result.masteryScore)}%</Badge>
              {result.newBadges.map((b) => (
                <Badge key={b} variant="green">
                  🏅 {b.replaceAll("_", " ")}
                </Badge>
              ))}
            </div>

            {result.unlockedNodes.length > 0 && (
              <div className="mt-5 w-full rounded-2xl border border-primary/25 bg-primary/8 p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Unlocked
                </p>
                {result.unlockedNodes.map((n) => (
                  <p key={n.id} className="mt-1 text-sm font-semibold">
                    🔓 {n.title}
                  </p>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {result.passed ? (
                <Button size="lg" onClick={() => onContinue(true)}>
                  Continue: lock it in with flashcards <ArrowRight className="size-4" />
                </Button>
              ) : (
                <>
                  <Button size="lg" variant="outline" onClick={() => onContinue(false)}>
                    <RotateCcw className="size-4" /> Reread the lesson
                  </Button>
                  <Button size="lg" onClick={retry}>
                    Retry quiz
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  /* ----------------------------- questions ---------------------------- */
  return (
    <div className="animate-rise">
      <div className="flex items-center justify-between text-xs font-semibold text-muted">
        <span>
          Question {index + 1} of {questions.length}
        </span>
        <span>{correctCount} correct so far</span>
      </div>
      <ProgressBar value={((index + (feedback ? 1 : 0)) / questions.length) * 100} className="mt-2" />

      <Card raised className="mt-5">
        <CardContent className="p-6">
          <p className="text-[15px] font-semibold leading-relaxed">{question.question}</p>

          {question.type === "mcq" && question.options ? (
            <div className="mt-5 grid gap-2.5">
              {question.options.map((opt, i) => {
                const isSelected = selected === i;
                const showState = feedback !== null;
                const isCorrectAnswer = showState && opt === feedback.correctAnswer;
                const isWrongPick = showState && isSelected && !feedback.correct;
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={showState}
                    onClick={() => setSelected(i)}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all",
                      isCorrectAnswer
                        ? "border-primary bg-primary/12 text-primary"
                        : isWrongPick
                          ? "border-danger bg-danger/10 text-danger"
                          : isSelected
                            ? "border-secondary bg-secondary/10 text-foreground"
                            : "border-edge text-foreground/85 hover:border-edge-strong disabled:opacity-60",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold",
                        isCorrectAnswer
                          ? "border-primary bg-primary text-[#06281a]"
                          : isWrongPick
                            ? "border-danger bg-danger text-white"
                            : "border-edge-strong",
                      )}
                    >
                      {isCorrectAnswer ? (
                        <Check className="size-3.5" />
                      ) : isWrongPick ? (
                        <X className="size-3.5" />
                      ) : (
                        String.fromCharCode(65 + i)
                      )}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-5">
              <Textarea
                value={shortAnswer}
                onChange={(e) => setShortAnswer(e.target.value)}
                disabled={feedback !== null}
                placeholder="Answer in one or two sentences…"
                rows={3}
              />
            </div>
          )}

          {feedback && (
            <div
              className={cn(
                "mt-5 animate-pop rounded-2xl border p-4",
                feedback.correct
                  ? "border-primary/30 bg-primary/8"
                  : "border-danger/30 bg-danger/8",
              )}
            >
              <p
                className={cn(
                  "text-sm font-bold",
                  feedback.correct ? "text-primary" : "text-danger",
                )}
              >
                {feedback.correct
                  ? feedback.credit === 1
                    ? "Correct! ✓"
                    : "Close enough — solid answer ✓"
                  : "Not quite."}
              </p>
              {!feedback.correct && feedback.correctAnswer && (
                <p className="mt-1.5 text-sm text-foreground/85">
                  <span className="font-semibold">Answer:</span> {feedback.correctAnswer}
                </p>
              )}
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {feedback.explanation}
              </p>
            </div>
          )}

          {error && <p className="mt-3 text-sm text-danger">{error}</p>}

          <div className="mt-6">
            {feedback === null ? (
              <Button
                size="lg"
                className="w-full"
                onClick={checkAnswer}
                disabled={
                  checking ||
                  (question.type === "mcq" ? selected === null : shortAnswer.trim().length === 0)
                }
              >
                {checking ? <Spinner className="border-t-[#06281a]" /> : null} Check answer
              </Button>
            ) : (
              <Button size="lg" className="w-full" onClick={nextOrFinish} disabled={submitting}>
                {submitting ? (
                  <Spinner className="border-t-[#06281a]" />
                ) : isLast ? (
                  "See my results"
                ) : (
                  "Next question"
                )}
                {!submitting && <ArrowRight className="size-4" />}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

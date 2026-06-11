"use client";

import { ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import type { Evaluation } from "@/lib/types";
import { EvaluationPanel } from "./evaluation-panel";

/**
 * Explain-it-back: the Feynman step. The learner teaches the concept in
 * their own words; the evaluator grades accuracy/clarity/completeness/
 * examples/confidence.
 */
export function ExplainView({
  nodeId,
  nodeTitle,
  onDone,
  onContinue,
}: {
  nodeId: string;
  nodeTitle: string;
  onDone: (xp: number, badges: string[]) => void;
  onContinue: () => void;
}) {
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [xpAwarded, setXpAwarded] = useState(0);

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/nodes/${nodeId}/explain`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ answer }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.details?.[0]?.message ?? data.error ?? "Couldn't evaluate that",
        );
      }
      setEvaluation(data.evaluation as Evaluation);
      setXpAwarded(data.xpAwarded ?? 0);
      onDone(data.xpAwarded ?? 0, data.newBadges ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't evaluate that");
    } finally {
      setSubmitting(false);
    }
  }

  if (evaluation) {
    return (
      <div className="space-y-5">
        <EvaluationPanel evaluation={evaluation} xpAwarded={xpAwarded} />
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => {
              setEvaluation(null);
            }}
          >
            <RotateCcw className="size-4" /> Rewrite &amp; improve
          </Button>
          <Button size="lg" onClick={onContinue}>
            Continue <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-rise">
      <Card raised>
        <CardContent className="p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-secondary">
            Explain it back
          </p>
          <h2 className="mt-2 text-lg font-bold leading-snug">
            Teach "{nodeTitle}" to a friend who's never heard of it.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            If you can't explain it simply, you don't understand it yet. Use
            your own words, throw in an example — no peeking at the lesson.
          </p>
          <Textarea
            className="mt-4"
            rows={6}
            placeholder="Okay, so the core idea is…"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <div className="mt-2 flex justify-between text-[11px] text-muted">
            <span>{answer.trim().split(/\s+/).filter(Boolean).length} words</span>
            <span>aim for 3–6 sentences</span>
          </div>
          {error && <p className="mt-2 text-sm text-danger">{error}</p>}
          <Button
            size="lg"
            className="mt-4 w-full"
            onClick={submit}
            disabled={submitting || answer.trim().length < 20}
          >
            {submitting ? <Spinner className="border-t-[#06281a]" /> : null}
            {submitting ? "Grading…" : "Grade my explanation"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

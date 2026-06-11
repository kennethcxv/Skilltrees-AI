"use client";

import { ArrowRight, Eye } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import type { Evaluation } from "@/lib/types";
import { EvaluationPanel } from "./evaluation-panel";
import type { LoopChallenge } from "./node-loop";

const KIND_LABEL: Record<string, string> = {
  explain: "Teach it",
  compare: "Compare & contrast",
  apply: "Apply it",
  solve: "Solve it",
  decide: "Make the call",
};

/** Practical challenge: apply the node's idea to a real scenario, graded on a rubric. */
export function ChallengeView({
  nodeId,
  challenge,
  onDone,
  onContinue,
}: {
  nodeId: string;
  challenge: LoopChallenge;
  onDone: (xp: number, badges: string[]) => void;
  onContinue: () => void;
}) {
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [xpAwarded, setXpAwarded] = useState(0);
  const [sampleAnswer, setSampleAnswer] = useState<string | null>(null);
  const [showSample, setShowSample] = useState(false);

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/nodes/${nodeId}/challenge`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ challengeId: challenge.id, answer }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.details?.[0]?.message ?? data.error ?? "Couldn't evaluate that",
        );
      }
      setEvaluation(data.evaluation as Evaluation);
      setXpAwarded(data.xpAwarded ?? 0);
      setSampleAnswer(data.sampleAnswer ?? null);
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
        {sampleAnswer && (
          <Card>
            <CardContent className="p-5">
              {showSample ? (
                <>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                    A strong answer looks like
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                    {sampleAnswer}
                  </p>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSample(true)}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 text-sm font-semibold text-secondary hover:underline"
                >
                  <Eye className="size-4" /> Compare with a strong sample answer
                </button>
              )}
            </CardContent>
          </Card>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="outline" onClick={() => setEvaluation(null)}>
            Try again
          </Button>
          <Button size="lg" onClick={onContinue}>
            Finish node <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-rise">
      <Card raised>
        <CardContent className="p-6">
          <div className="flex items-center gap-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              Challenge
            </p>
            <Badge variant="gold">{KIND_LABEL[challenge.kind] ?? "Apply it"}</Badge>
          </div>
          <p className="mt-3 text-[15px] font-medium leading-relaxed">{challenge.prompt}</p>

          {challenge.rubric.length > 0 && (
            <div className="mt-4 rounded-xl border border-edge bg-surface/50 p-4">
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted">
                You'll be graded on
              </p>
              <ul className="mt-2 space-y-1">
                {challenge.rubric.map((r) => (
                  <li key={r} className="flex gap-2 text-xs text-foreground/80">
                    <span className="text-gold">◆</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Textarea
            className="mt-4"
            rows={7}
            placeholder="Take your shot…"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          {error && <p className="mt-2 text-sm text-danger">{error}</p>}
          <Button
            size="lg"
            className="mt-4 w-full"
            onClick={submit}
            disabled={submitting || answer.trim().length < 20}
          >
            {submitting ? <Spinner className="border-t-[#06281a]" /> : null}
            {submitting ? "Grading…" : "Submit challenge"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

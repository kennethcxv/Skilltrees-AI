"use client";

import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { Evaluation } from "@/lib/types";

const CRITERIA: { key: keyof Evaluation["criteria"]; label: string }[] = [
  { key: "accuracy", label: "Accuracy" },
  { key: "clarity", label: "Clarity" },
  { key: "completeness", label: "Completeness" },
  { key: "examples", label: "Examples" },
  { key: "confidence", label: "Confidence" },
];

export function EvaluationPanel({
  evaluation,
  xpAwarded,
}: {
  evaluation: Evaluation;
  xpAwarded: number;
}) {
  const great = evaluation.score >= 85;
  const good = evaluation.score >= 70;

  return (
    <div className="animate-pop space-y-4">
      <div
        className={cn(
          "glass-strong flex items-center justify-between rounded-2xl p-5",
          great ? "border-primary/40" : good ? "border-secondary/30" : "border-gold/30",
        )}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-muted">Score</p>
          <p
            className={cn(
              "text-3xl font-extrabold",
              great ? "text-primary" : good ? "text-secondary" : "text-gold",
            )}
          >
            {evaluation.score}
            <span className="text-base font-bold text-muted">/100</span>
          </p>
        </div>
        {xpAwarded > 0 && (
          <Badge variant="gold" className="animate-pop text-sm">
            +{xpAwarded} XP
          </Badge>
        )}
      </div>

      <div className="glass rounded-2xl p-5">
        <div className="space-y-3">
          {CRITERIA.map((c) => (
            <div key={c.key}>
              <div className="flex justify-between text-xs">
                <span className="font-semibold">{c.label}</span>
                <span className="text-muted">{Math.round(evaluation.criteria[c.key])}</span>
              </div>
              <ProgressBar value={evaluation.criteria[c.key]} className="mt-1 h-1.5" />
            </div>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl p-5">
        <p className="text-sm leading-relaxed text-foreground/90">{evaluation.feedback}</p>
        {evaluation.strengths.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
              What worked
            </p>
            <ul className="mt-1.5 space-y-1">
              {evaluation.strengths.map((s) => (
                <li key={s} className="flex gap-2 text-sm text-foreground/85">
                  <span className="text-primary">✓</span> {s}
                </li>
              ))}
            </ul>
          </div>
        )}
        {evaluation.improvements.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold">
              Level it up
            </p>
            <ul className="mt-1.5 space-y-1">
              {evaluation.improvements.map((s) => (
                <li key={s} className="flex gap-2 text-sm text-foreground/85">
                  <span className="text-gold">→</span> {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

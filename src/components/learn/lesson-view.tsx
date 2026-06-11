"use client";

import { AlertTriangle, ArrowRight, Lightbulb, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { LessonContent } from "@/lib/types";

/** Render code blocks in examples when the lesson includes ``` fences. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/```(?:\w+)?\n?/);
  if (parts.length === 1) {
    return <p className="text-sm leading-relaxed text-foreground/90">{text}</p>;
  }
  return (
    <div className="space-y-3">
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <pre
            key={i}
            className="scroll-thin overflow-x-auto rounded-xl border border-edge bg-background/80 p-4 font-mono text-xs leading-relaxed text-primary/90"
          >
            {part.trim()}
          </pre>
        ) : part.trim() ? (
          <p key={i} className="text-sm leading-relaxed text-foreground/90">
            {part.trim()}
          </p>
        ) : null,
      )}
    </div>
  );
}

export function LessonView({
  lesson,
  onNext,
}: {
  lesson: LessonContent;
  onNext: () => void;
}) {
  return (
    <div className="animate-rise space-y-5">
      {/* Hook */}
      <Card raised>
        <CardContent className="flex gap-3 p-5">
          <Quote className="mt-0.5 size-5 shrink-0 text-primary" />
          <p className="text-[15px] font-medium leading-relaxed">{lesson.hook}</p>
        </CardContent>
      </Card>

      {/* Key concepts */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-muted">
          Key concepts
        </h2>
        <div className="mt-3 grid gap-3">
          {lesson.concepts.map((c, i) => (
            <Card key={c.term}>
              <CardContent className="p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-secondary/12 text-[11px] font-extrabold text-secondary">
                    {i + 1}
                  </span>
                  <h3 className="text-sm font-bold">{c.term}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                  {c.definition}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Example */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-muted">
          Worked example
        </h2>
        <Card className="mt-3 border-secondary/20">
          <CardContent className="p-5">
            <RichText text={lesson.example} />
          </CardContent>
        </Card>
      </div>

      {/* Mistakes */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-muted">
          Common mistakes
        </h2>
        <Card className="mt-3 border-danger/20">
          <CardContent className="space-y-2.5 p-5">
            {lesson.commonMistakes.map((m) => (
              <div key={m} className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger/80" />
                <p className="text-sm leading-relaxed text-foreground/85">{m}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Why it matters */}
      <Card className="border-gold/20">
        <CardContent className="flex gap-3 p-5">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-gold" />
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold/90">
              Why this matters
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
              {lesson.whyItMatters}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Summary + CTA */}
      <div className="glass-strong rounded-2xl p-5 text-center">
        <p className="text-sm font-medium text-foreground/90">
          <span className="font-bold text-primary">TL;DR: </span>
          {lesson.summary}
        </p>
        <Button size="lg" className="mt-4 w-full sm:w-auto" onClick={onNext}>
          I've got this — take the quiz <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

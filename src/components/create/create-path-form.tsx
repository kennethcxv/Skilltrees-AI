"use client";

import { FileText, Link2, NotebookPen, Sparkles, Type } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Textarea } from "@/components/ui/input";
import { SegmentPicker } from "@/components/ui/select";
import type { Level, SourceType, Style } from "@/lib/types";

const SOURCE_TABS: { value: SourceType; label: string; icon: typeof Link2 }[] = [
  { value: "youtube", label: "YouTube", icon: Link2 },
  { value: "topic", label: "Topic", icon: Type },
  { value: "article", label: "Article", icon: FileText },
  { value: "notes", label: "My notes", icon: NotebookPen },
];

const GROWING_STEPS = [
  "Reading your source…",
  "Mapping the skill tree…",
  "Writing lessons…",
  "Crafting quiz questions…",
  "Cutting flashcards…",
  "Designing challenges…",
];

export function CreatePathForm() {
  const router = useRouter();
  const search = useSearchParams();

  const [sourceType, setSourceType] = useState<SourceType>(
    search.get("url") ? "youtube" : "topic",
  );
  const [topic, setTopic] = useState(search.get("topic") ?? "");
  const [sourceUrl, setSourceUrl] = useState(search.get("url") ?? "");
  const [sourceText, setSourceText] = useState("");
  const [level, setLevel] = useState<Level>("beginner");
  const [goal, setGoal] = useState("");
  const [style, setStyle] = useState<Style>("practical");
  const [timePerDay, setTimePerDay] = useState<5 | 10 | 20 | 30>(10);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [growing, setGrowing] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setServerError(null);

    const payload = {
      sourceType,
      topic: topic.trim(),
      sourceUrl: sourceType === "youtube" ? sourceUrl.trim() : "",
      sourceText: sourceType === "article" || sourceType === "notes" ? sourceText : "",
      level,
      goal: goal.trim(),
      style,
      timePerDay,
    };

    setGrowing(true);
    const ticker = setInterval(
      () => setStepIndex((i) => Math.min(i + 1, GROWING_STEPS.length - 1)),
      900,
    );
    try {
      const res = await fetch("/api/paths", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        if (Array.isArray(data.details)) {
          const fieldErrors: Record<string, string> = {};
          for (const d of data.details) fieldErrors[d.path || "form"] = d.message;
          setErrors(fieldErrors);
        }
        setServerError(data.error ?? "Generation failed — try again");
        setGrowing(false);
        return;
      }
      router.push(`/paths/${data.pathId}?planted=1`);
    } catch {
      setServerError("Network error — try again");
      setGrowing(false);
    } finally {
      clearInterval(ticker);
    }
  }

  if (growing) {
    return (
      <div className="glass-strong animate-pop mx-auto max-w-md rounded-3xl p-10 text-center">
        <div className="mx-auto flex size-16 animate-float items-center justify-center rounded-2xl bg-primary/12 text-3xl">
          🌱
        </div>
        <h2 className="mt-5 text-lg font-bold">Growing your skill tree</h2>
        <p className="mt-2 min-h-5 text-sm text-primary">{GROWING_STEPS[stepIndex]}</p>
        <div className="mt-6 flex items-center justify-center gap-1.5">
          {GROWING_STEPS.map((_, i) => (
            <span
              key={i}
              className={
                i <= stepIndex
                  ? "h-1.5 w-6 rounded-full bg-primary transition-all"
                  : "h-1.5 w-6 rounded-full bg-foreground/10 transition-all"
              }
            />
          ))}
        </div>
        <p className="mt-6 text-xs text-muted">
          Sequencing nodes from fundamentals to mastery…
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7">
      {/* Source type */}
      <div>
        <Label>What are we learning from?</Label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SOURCE_TABS.map((tab) => {
            const active = tab.value === sourceType;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setSourceType(tab.value)}
                className={
                  active
                    ? "flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-primary/60 bg-primary/12 px-3 py-3 text-sm font-semibold text-primary"
                    : "flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-edge px-3 py-3 text-sm font-semibold text-muted transition-colors hover:border-edge-strong hover:text-foreground"
                }
                aria-pressed={active}
              >
                <tab.icon className="size-4" /> {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {sourceType === "youtube" && (
        <div>
          <Label htmlFor="url">YouTube link</Label>
          <Input
            id="url"
            placeholder="https://www.youtube.com/watch?v=…"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            inputMode="url"
          />
          <FieldError message={errors.sourceUrl} />
          <p className="mt-1.5 text-xs text-muted">
            We'll structure the course around the video's content.
          </p>
        </div>
      )}

      {(sourceType === "article" || sourceType === "notes") && (
        <div>
          <Label htmlFor="text">
            {sourceType === "article" ? "Paste the article" : "Paste your notes"}
          </Label>
          <Textarea
            id="text"
            rows={6}
            placeholder={
              sourceType === "article"
                ? "Paste the full article text here…"
                : "Paste your raw notes — messy is fine…"
            }
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
          />
          <FieldError message={errors.sourceText} />
        </div>
      )}

      <div>
        <Label htmlFor="topic">
          {sourceType === "youtube"
            ? "What's the video about?"
            : sourceType === "topic"
              ? "Topic"
              : "Give this material a name"}
        </Label>
        <Input
          id="topic"
          placeholder={
            sourceType === "youtube" ? "e.g. React hooks tutorial" : "e.g. Mechanical watches"
          }
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <FieldError message={errors.topic} />
      </div>

      <div>
        <Label>Your current level</Label>
        <SegmentPicker
          options={[
            { value: "beginner", label: "Beginner", hint: "new to this" },
            { value: "intermediate", label: "Intermediate", hint: "know the basics" },
            { value: "advanced", label: "Advanced", hint: "going deep" },
          ]}
          value={level}
          onChange={setLevel}
        />
      </div>

      <div>
        <Label htmlFor="goal">Goal (optional)</Label>
        <Input
          id="goal"
          placeholder="e.g. Launch a product, pass an exam, impress my cat…"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />
      </div>

      <div>
        <Label>Learning style</Label>
        <SegmentPicker
          options={[
            { value: "practical", label: "Practical", hint: "do things" },
            { value: "theory", label: "Theory", hint: "understand why" },
            { value: "career", label: "Career", hint: "professional edge" },
            { value: "fun", label: "Fun", hint: "curiosity-led" },
            { value: "deep_dive", label: "Deep dive", hint: "leave no stone" },
          ]}
          value={style}
          onChange={setStyle}
        />
      </div>

      <div>
        <Label>Time per day</Label>
        <SegmentPicker
          options={[
            { value: 5, label: "5 min" },
            { value: 10, label: "10 min" },
            { value: 20, label: "20 min" },
            { value: 30, label: "30 min" },
          ]}
          value={timePerDay}
          onChange={(v) => setTimePerDay(v as 5 | 10 | 20 | 30)}
        />
      </div>

      {serverError && (
        <p className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-2.5 text-sm text-danger">
          {serverError}
        </p>
      )}

      <Button type="submit" size="xl" className="w-full">
        <Sparkles className="size-5" /> Generate my skill tree
      </Button>
    </form>
  );
}

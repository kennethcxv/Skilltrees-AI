"use client";

import { ArrowRight, Link2, Lock, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type { TreeOutline } from "@/lib/types";

const EXAMPLES = [
  { label: "Learn AI Startups", value: "AI Startups" },
  { label: "Learn Python", value: "Python for beginners" },
  { label: "Learn Mechanical Watches", value: "Mechanical Watches" },
  { label: "Learn Fitness & Nutrition", value: "Fitness and Nutrition" },
  { label: "Learn Personal Finance", value: "Personal Finance" },
];

interface PreviewResponse {
  outline: TreeOutline;
  detected: "youtube" | "topic";
  prefillTopic: string;
  prefillUrl: string;
}

export function HeroInput() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<PreviewResponse | null>(null);

  async function generatePreview(value?: string) {
    const q = (value ?? input).trim();
    if (q.length < 2) {
      setError("Type a topic or paste a YouTube link first");
      return;
    }
    setError(null);
    setLoading(true);
    setPreview(null);
    try {
      const res = await fetch("/api/preview", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ input: q }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setPreview(data as PreviewResponse);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function continueToCreate() {
    if (!preview) return;
    const params = new URLSearchParams();
    if (preview.prefillUrl) params.set("url", preview.prefillUrl);
    if (preview.prefillTopic) params.set("topic", preview.prefillTopic);
    router.push(`/signup?next=${encodeURIComponent(`/create?${params.toString()}`)}`);
  }

  return (
    <div className="w-full max-w-2xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void generatePreview();
        }}
        className="glass-strong flex items-center gap-2 rounded-2xl p-2 shadow-[0_8px_60px_-12px_rgba(45,230,141,0.25)]"
      >
        <Link2 className="ml-3 size-5 shrink-0 text-muted" aria-hidden />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste a YouTube link or type any topic…"
          className="h-12 w-full bg-transparent text-base text-foreground placeholder:text-muted/70 focus:outline-none"
          aria-label="Topic or YouTube URL"
        />
        <Button type="submit" size="lg" disabled={loading} className="shrink-0">
          {loading ? <Spinner className="border-t-[#06281a]" /> : <Sparkles className="size-4" />}
          <span className="hidden sm:inline">{loading ? "Growing…" : "Generate"}</span>
        </Button>
      </form>
      {error && <p className="mt-2 text-sm text-danger">{error}</p>}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex.value}
            type="button"
            onClick={() => {
              setInput(ex.value);
              void generatePreview(ex.value);
            }}
            className="cursor-pointer rounded-full border border-edge px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-primary/40 hover:text-primary"
          >
            {ex.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="glass mt-8 animate-pop rounded-2xl p-6 text-center">
          <p className="text-sm text-muted">
            Designing your curriculum — sections, nodes, quizzes, the works…
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="size-2.5 animate-pulse rounded-full bg-primary/60"
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
        </div>
      )}

      {preview && (
        <div className="glass-strong mt-8 animate-rise rounded-2xl p-6 text-left">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-2xl">{preview.outline.emoji}</div>
              <h3 className="mt-1 text-lg font-bold">{preview.outline.title}</h3>
              <p className="mt-1 text-sm text-muted">{preview.outline.description}</p>
            </div>
            <span className="shrink-0 rounded-full bg-primary/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
              Preview
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {preview.outline.sections.map((section, si) => (
              <div key={section.title}>
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted/80">
                  Section {si + 1} · {section.title}
                </p>
                <div className="mt-2 grid gap-1.5">
                  {section.nodes.map((node, ni) => {
                    const first = si === 0 && ni === 0;
                    return (
                      <div
                        key={node.title}
                        className="flex items-center gap-3 rounded-xl border border-edge bg-surface/50 px-3.5 py-2.5"
                      >
                        <span
                          className={
                            first
                              ? "flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary"
                              : "flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground/6 text-muted/70"
                          }
                        >
                          {first ? <Sparkles className="size-3.5" /> : <Lock className="size-3" />}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{node.title}</p>
                          <p className="truncate text-xs text-muted">
                            {node.estimatedMinutes} min · {node.difficulty}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto" onClick={continueToCreate}>
              Start learning this path <ArrowRight className="size-4" />
            </Button>
            <p className="text-xs text-muted">
              Free account · saves your progress, XP &amp; streak
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

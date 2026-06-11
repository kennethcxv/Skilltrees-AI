"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress";
import { cn, relativeDue } from "@/lib/utils";
import type { ReviewRating } from "@/lib/types";

export interface DeckCard {
  id: string;
  front: string;
  back: string;
  pathTitle?: string;
}

const RATINGS: {
  value: ReviewRating;
  label: string;
  hint: string;
  className: string;
}[] = [
  { value: "forgot", label: "Forgot", hint: "<10 min", className: "border-danger/40 text-danger hover:bg-danger/10" },
  { value: "hard", label: "Hard", hint: "1 day", className: "border-gold/40 text-gold hover:bg-gold/10" },
  { value: "good", label: "Good", hint: "3 days", className: "border-secondary/40 text-secondary hover:bg-secondary/10" },
  { value: "easy", label: "Easy", hint: "7 days", className: "border-primary/40 text-primary hover:bg-primary/10" },
];

/**
 * Flip-card deck with SRS rating buttons. Used in the node loop and on the
 * review page. Calls the review API per card; finishes with a summary.
 */
export function FlashcardDeck({
  cards,
  onComplete,
  emptyHint,
}: {
  cards: DeckCard[];
  onComplete: (xpEarned: number) => void;
  emptyHint?: string;
}) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [xp, setXp] = useState(0);
  const [lastInterval, setLastInterval] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const card = cards[index];

  if (cards.length === 0) {
    return (
      <div className="glass animate-rise rounded-2xl p-8 text-center">
        <p className="text-sm text-muted">{emptyHint ?? "No cards here yet."}</p>
        <Button className="mt-4" onClick={() => onComplete(0)}>
          Continue <ArrowRight className="size-4" />
        </Button>
      </div>
    );
  }

  if (!card) {
    return (
      <div className="glass-strong animate-pop rounded-2xl p-8 text-center">
        <span className="text-4xl">🧠</span>
        <h2 className="mt-3 text-xl font-extrabold">Deck cleared</h2>
        <p className="mt-1 text-sm text-muted">
          {cards.length} {cards.length === 1 ? "card" : "cards"} reviewed · +{xp} XP ·
          scheduled by how well you knew each one.
        </p>
        <Button size="lg" className="mt-5" onClick={() => onComplete(xp)}>
          Continue <ArrowRight className="size-4" />
        </Button>
      </div>
    );
  }

  async function rate(rating: ReviewRating) {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/flashcards/${card.id}/review`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ rating }),
      });
      const data = await res.json();
      if (res.ok) {
        setXp((x) => x + (data.xpAwarded ?? 0));
        setLastInterval(relativeDue(new Date(data.nextReviewAt)));
      }
    } catch {
      /* non-fatal: move on */
    } finally {
      setBusy(false);
      setFlipped(false);
      setIndex((i) => i + 1);
    }
  }

  return (
    <div className="animate-rise">
      <div className="flex items-center justify-between text-xs font-semibold text-muted">
        <span>
          Card {index + 1} of {cards.length}
        </span>
        {lastInterval && <span className="text-primary">next review {lastInterval}</span>}
      </div>
      <ProgressBar value={(index / cards.length) * 100} className="mt-2" />

      {/* Flip card */}
      <div className="perspective-1000 mt-5">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className={cn(
            "preserve-3d relative block min-h-64 w-full cursor-pointer rounded-3xl transition-transform duration-500",
            flipped && "rotate-y-180",
          )}
          aria-label={flipped ? "Show front" : "Reveal answer"}
        >
          <div className="backface-hidden glass-strong absolute inset-0 flex flex-col items-center justify-center rounded-3xl p-8 text-center">
            {card.pathTitle && (
              <Badge className="absolute left-4 top-4">{card.pathTitle}</Badge>
            )}
            <p className="text-lg font-bold leading-relaxed">{card.front}</p>
            <p className="absolute bottom-4 text-[11px] font-semibold uppercase tracking-widest text-muted/60">
              tap to reveal
            </p>
          </div>
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-primary/25 bg-primary/8 p-8 text-center backdrop-blur-md">
            <p className="text-[15px] font-medium leading-relaxed text-foreground">
              {card.back}
            </p>
          </div>
        </button>
      </div>

      {/* Rating buttons */}
      <div
        className={cn(
          "mt-5 grid grid-cols-4 gap-2 transition-opacity",
          !flipped && "pointer-events-none opacity-30",
        )}
      >
        {RATINGS.map((r) => (
          <button
            key={r.value}
            type="button"
            disabled={busy || !flipped}
            onClick={() => rate(r.value)}
            className={cn(
              "cursor-pointer rounded-xl border bg-transparent px-2 py-3 text-center transition-colors",
              r.className,
            )}
          >
            <span className="block text-sm font-bold">{r.label}</span>
            <span className="mt-0.5 block text-[10px] opacity-70">{r.hint}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-center text-[11px] text-muted">
        Honest ratings = smarter scheduling. "Forgot" brings it back within minutes.
      </p>
    </div>
  );
}

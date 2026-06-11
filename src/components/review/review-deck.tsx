"use client";

import { useRouter } from "next/navigation";
import { FlashcardDeck, type DeckCard } from "@/components/learn/flashcard-deck";

export function ReviewDeck({ cards }: { cards: DeckCard[] }) {
  const router = useRouter();
  return (
    <FlashcardDeck
      cards={cards}
      onComplete={() => router.refresh()}
      emptyHint="Nothing due right now — your memory is holding strong."
    />
  );
}

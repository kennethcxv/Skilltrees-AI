"use client";

import { SendHorizonal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const STARTERS = [
  "Quiz me on what I've learned",
  "I'm stuck — give me a hint",
  "Why does this matter in real life?",
  "What should I focus on next?",
];

export function TutorChat({
  pathId,
  initialMessages,
  tutorName,
}: {
  pathId: string;
  initialMessages: ChatMessage[];
  tutorName: string;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  async function send(text?: string) {
    const message = (text ?? input).trim();
    if (!message || sending) return;
    setInput("");
    setError(null);
    setSending(true);
    setMessages((m) => [...m, { id: `tmp-${Date.now()}`, role: "user", content: message }]);
    try {
      const res = await fetch(`/api/paths/${pathId}/tutor`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "The tutor is napping — try again");
      setMessages((m) => [
        ...m,
        { id: data.id ?? `r-${Date.now()}`, role: "assistant", content: data.reply },
      ]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The tutor is napping — try again");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex h-[calc(100vh-220px)] min-h-96 flex-col">
      <div className="scroll-thin flex-1 space-y-4 overflow-y-auto pr-1">
        {messages.length === 0 && (
          <div className="glass mt-8 rounded-2xl p-6 text-center">
            <span className="text-3xl">🧑‍🏫</span>
            <p className="mt-2 text-sm font-semibold">
              I'm your tutor for this path.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              I know what you've completed, where you're shaky, and how your
              quizzes went. I'll guide with hints — the thinking stays yours.
            </p>
          </div>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                m.role === "user"
                  ? "rounded-br-md bg-primary/15 text-foreground"
                  : "glass rounded-bl-md text-foreground/90",
              )}
            >
              {m.role === "assistant" && (
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-secondary">
                  {tutorName}
                </p>
              )}
              <p className="whitespace-pre-wrap">{m.content}</p>
            </div>
          </div>
        ))}
        {sending && (
          <div className="flex justify-start">
            <div className="glass flex items-center gap-2 rounded-2xl rounded-bl-md px-4 py-3">
              <Spinner />
              <span className="text-xs text-muted">thinking…</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length === 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {STARTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="cursor-pointer rounded-full border border-edge px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-secondary/40 hover:text-secondary"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {error && <p className="mb-2 text-xs text-danger">{error}</p>}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
        className="glass-strong flex items-center gap-2 rounded-2xl p-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about this path…"
          className="h-10 w-full bg-transparent px-2 text-sm focus:outline-none"
          maxLength={2000}
          aria-label="Message the tutor"
        />
        <Button type="submit" size="icon" disabled={sending || input.trim().length === 0}>
          <SendHorizonal className="size-4" />
        </Button>
      </form>
    </div>
  );
}

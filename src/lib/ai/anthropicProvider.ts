import { buildRealProvider, type CompletionBackend } from "./realProvider";

/**
 * Anthropic Messages API via fetch — no SDK dependency.
 * Key stays server-side; this module must never be imported by client code.
 */
const backend: CompletionBackend = {
  name: "anthropic",
  async complete({ system, messages, maxTokens, temperature }) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");
    const model = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-6";

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        temperature,
        system,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
      signal: AbortSignal.timeout(60_000),
    });

    if (!res.ok) {
      throw new Error(`Anthropic API ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
    const data = (await res.json()) as {
      content: { type: string; text?: string }[];
    };
    return data.content
      .filter((b) => b.type === "text")
      .map((b) => b.text ?? "")
      .join("");
  },
};

export const anthropicProvider = buildRealProvider(backend);

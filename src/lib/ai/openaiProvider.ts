import { buildRealProvider, type CompletionBackend } from "./realProvider";

/**
 * OpenAI Chat Completions API via fetch — no SDK dependency.
 * Key stays server-side; this module must never be imported by client code.
 */
const backend: CompletionBackend = {
  name: "openai",
  async complete({ system, messages, maxTokens, temperature, json }) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error("OPENAI_API_KEY is not set");
    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        temperature,
        ...(json ? { response_format: { type: "json_object" } } : {}),
        messages: [{ role: "system", content: system }, ...messages],
      }),
      signal: AbortSignal.timeout(60_000),
    });

    if (!res.ok) {
      throw new Error(`OpenAI API ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
    const data = (await res.json()) as {
      choices: { message: { content: string | null } }[];
    };
    return data.choices[0]?.message?.content ?? "";
  },
};

export const openaiProvider = buildRealProvider(backend);

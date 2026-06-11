import type {
  EvalInput,
  Evaluation,
  NodeContent,
  NodeContentInput,
  OutlineInput,
  TreeOutline,
  TutorInput,
} from "@/lib/types";

/**
 * Task-level AI provider interface.
 *
 * Keeping the interface at the task level (not raw completions) means the
 * mock provider can give first-class, deterministic implementations and the
 * app is 100% demoable with zero API keys.
 */
export interface AIProvider {
  readonly name: "mock" | "openai" | "anthropic";
  generateOutline(input: OutlineInput): Promise<TreeOutline>;
  generateNodeContent(input: NodeContentInput): Promise<NodeContent>;
  evaluateAnswer(input: EvalInput): Promise<Evaluation>;
  tutorReply(input: TutorInput): Promise<string>;
}

export type ProviderName = AIProvider["name"];

export function resolveProviderName(): ProviderName {
  const forced = process.env.AI_PROVIDER?.toLowerCase();
  if (forced === "mock" || forced === "openai" || forced === "anthropic") {
    return forced;
  }
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (process.env.OPENAI_API_KEY) return "openai";
  return "mock";
}

/** Human-readable provider status for the settings screen. */
export function providerStatus(): { name: ProviderName; live: boolean; detail: string } {
  const name = resolveProviderName();
  if (name === "mock") {
    return {
      name,
      live: false,
      detail:
        "No API key configured — running on the built-in deterministic provider. Add ANTHROPIC_API_KEY or OPENAI_API_KEY to .env for live AI generation.",
    };
  }
  return {
    name,
    live: true,
    detail: `Live AI generation via ${name === "anthropic" ? "Anthropic Claude" : "OpenAI"} (falls back to the mock provider on errors).`,
  };
}

// Lazy import to keep provider modules tree-shakeable and avoid cycles.
export async function getProvider(): Promise<AIProvider> {
  const name = resolveProviderName();
  if (name === "anthropic") {
    const { anthropicProvider } = await import("./anthropicProvider");
    return anthropicProvider;
  }
  if (name === "openai") {
    const { openaiProvider } = await import("./openaiProvider");
    return openaiProvider;
  }
  const { mockProvider } = await import("./mockProvider");
  return mockProvider;
}

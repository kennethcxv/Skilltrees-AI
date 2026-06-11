import type { ZodType } from "zod";
import type {
  EvalInput,
  Evaluation,
  NodeContent,
  NodeContentInput,
  OutlineInput,
  TreeOutline,
  TutorInput,
} from "@/lib/types";
import { evaluationSchema, nodeContentSchema, treeOutlineSchema } from "@/lib/types";
import { extractJson } from "./json";
import {
  evaluationSystemPrompt,
  evaluationUserPrompt,
  nodeContentSystemPrompt,
  nodeContentUserPrompt,
  outlineSystemPrompt,
  outlineUserPrompt,
  tutorSystemPrompt,
} from "./prompts";
import type { AIProvider } from "./provider";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/** Raw completion transport implemented by each live vendor. */
export interface CompletionBackend {
  name: "openai" | "anthropic";
  complete(opts: {
    system: string;
    messages: ChatMessage[];
    maxTokens: number;
    temperature: number;
    json: boolean;
  }): Promise<string>;
}

/**
 * Shared task implementation for live providers: prompt -> completion ->
 * JSON extraction -> Zod validation, with one retry and a final fallback to
 * the mock provider so a flaky API never breaks the product.
 */
export function buildRealProvider(backend: CompletionBackend): AIProvider {
  async function generateValidated<T>(opts: {
    system: string;
    prompt: string;
    schema: ZodType<T>;
    maxTokens: number;
    fallback: () => Promise<T>;
  }): Promise<T> {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const raw = await backend.complete({
          system: opts.system,
          messages: [{ role: "user", content: opts.prompt }],
          maxTokens: opts.maxTokens,
          temperature: attempt === 0 ? 0.7 : 0.3,
          json: true,
        });
        const parsed = opts.schema.safeParse(extractJson(raw));
        if (parsed.success) return parsed.data;
        console.warn(`[ai:${backend.name}] schema mismatch (attempt ${attempt + 1})`);
      } catch (err) {
        console.warn(`[ai:${backend.name}] completion failed (attempt ${attempt + 1}):`, err);
      }
    }
    console.warn(`[ai:${backend.name}] falling back to mock provider`);
    return opts.fallback();
  }

  return {
    name: backend.name,

    async generateOutline(input: OutlineInput): Promise<TreeOutline> {
      return generateValidated({
        system: outlineSystemPrompt(),
        prompt: outlineUserPrompt(input),
        schema: treeOutlineSchema,
        maxTokens: 3000,
        fallback: async () => (await import("./mockProvider")).mockProvider.generateOutline(input),
      });
    },

    async generateNodeContent(input: NodeContentInput): Promise<NodeContent> {
      return generateValidated({
        system: nodeContentSystemPrompt(),
        prompt: nodeContentUserPrompt(input),
        schema: nodeContentSchema,
        maxTokens: 4000,
        fallback: async () =>
          (await import("./mockProvider")).mockProvider.generateNodeContent(input),
      });
    },

    async evaluateAnswer(input: EvalInput): Promise<Evaluation> {
      return generateValidated({
        system: evaluationSystemPrompt(),
        prompt: evaluationUserPrompt(input),
        schema: evaluationSchema,
        maxTokens: 1200,
        fallback: async () =>
          (await import("./mockProvider")).mockProvider.evaluateAnswer(input),
      });
    },

    async tutorReply(input: TutorInput): Promise<string> {
      try {
        const reply = await backend.complete({
          system: tutorSystemPrompt(input),
          messages: input.messages.slice(-12),
          maxTokens: 600,
          temperature: 0.8,
          json: false,
        });
        if (reply.trim()) return reply.trim();
      } catch (err) {
        console.warn(`[ai:${backend.name}] tutor failed:`, err);
      }
      return (await import("./mockProvider")).mockProvider.tutorReply(input);
    },
  };
}

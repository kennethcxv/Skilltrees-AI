import { z } from "zod";
import { levelSchema, reviewRatingSchema, sourceTypeSchema, styleSchema } from "@/lib/types";

/* API input schemas — every mutation endpoint parses through one of these. */

export const signupSchema = z.object({
  name: z.string().trim().min(1, "Tell us your name").max(60),
  email: z.string().trim().toLowerCase().email("That email doesn't look right"),
  password: z.string().min(8, "Password needs at least 8 characters").max(200),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1).max(200),
});

export const previewSchema = z.object({
  input: z.string().trim().min(2, "Type a topic or paste a link").max(500),
});

export const createPathSchema = z
  .object({
    sourceType: sourceTypeSchema,
    topic: z.string().trim().min(2, "Give your path a topic").max(200),
    sourceUrl: z.string().trim().url().max(500).optional().or(z.literal("").transform(() => undefined)),
    sourceText: z.string().trim().max(20_000).optional().or(z.literal("").transform(() => undefined)),
    level: levelSchema,
    goal: z.string().trim().max(300).optional().or(z.literal("").transform(() => undefined)),
    style: styleSchema,
    timePerDay: z.union([z.literal(5), z.literal(10), z.literal(20), z.literal(30)]),
  })
  .superRefine((val, ctx) => {
    if (val.sourceType === "youtube") {
      if (!val.sourceUrl) {
        ctx.addIssue({ code: "custom", path: ["sourceUrl"], message: "Paste the YouTube link" });
      } else if (!/(youtube\.com|youtu\.be)/i.test(val.sourceUrl)) {
        ctx.addIssue({ code: "custom", path: ["sourceUrl"], message: "That doesn't look like a YouTube link" });
      }
    }
    if ((val.sourceType === "article" || val.sourceType === "notes") && !val.sourceText) {
      ctx.addIssue({ code: "custom", path: ["sourceText"], message: "Paste the text you want to learn from" });
    }
  });
export type CreatePathInput = z.infer<typeof createPathSchema>;

export const quizCheckSchema = z.object({
  questionId: z.string().min(1),
  answer: z.string().max(2000),
});

export const quizCompleteSchema = z.object({
  answers: z
    .array(z.object({ questionId: z.string().min(1), answer: z.string().max(2000) }))
    .min(1)
    .max(20),
});

export const explainSchema = z.object({
  answer: z.string().trim().min(20, "Give it a real shot — at least a few sentences").max(5000),
});

export const challengeSubmitSchema = z.object({
  challengeId: z.string().min(1),
  answer: z.string().trim().min(20, "Give it a real shot — at least a few sentences").max(5000),
});

export const flashcardReviewSchema = z.object({
  rating: reviewRatingSchema,
});

export const tutorMessageSchema = z.object({
  message: z.string().trim().min(1).max(2000),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(1).max(60).optional(),
  preferences: z
    .object({
      dailyGoalMinutes: z.number().int().min(5).max(120).optional(),
      defaultLevel: levelSchema.optional(),
      defaultStyle: styleSchema.optional(),
    })
    .optional(),
});

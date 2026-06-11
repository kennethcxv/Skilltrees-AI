import { z } from "zod";

/* ------------------------------------------------------------------ */
/* Shared domain unions (SQLite stores these as strings)               */
/* ------------------------------------------------------------------ */

export const sourceTypeSchema = z.enum(["youtube", "topic", "article", "notes"]);
export type SourceType = z.infer<typeof sourceTypeSchema>;

export const levelSchema = z.enum(["beginner", "intermediate", "advanced"]);
export type Level = z.infer<typeof levelSchema>;

export const styleSchema = z.enum(["practical", "theory", "career", "fun", "deep_dive"]);
export type Style = z.infer<typeof styleSchema>;

export const nodeStatusSchema = z.enum(["locked", "unlocked", "in_progress", "completed"]);
export type NodeStatus = z.infer<typeof nodeStatusSchema>;

export const reviewRatingSchema = z.enum(["forgot", "hard", "good", "easy"]);
export type ReviewRating = z.infer<typeof reviewRatingSchema>;

export const challengeKindSchema = z.enum(["explain", "compare", "apply", "solve", "decide"]);
export type ChallengeKind = z.infer<typeof challengeKindSchema>;

/* ------------------------------------------------------------------ */
/* Lesson content (stored as JSON on SkillNode.content)                */
/* ------------------------------------------------------------------ */

export const lessonContentSchema = z.object({
  hook: z.string(),
  concepts: z.array(z.object({ term: z.string(), definition: z.string() })).min(1),
  example: z.string(),
  commonMistakes: z.array(z.string()),
  whyItMatters: z.string(),
  summary: z.string(),
});
export type LessonContent = z.infer<typeof lessonContentSchema>;

/* ------------------------------------------------------------------ */
/* AI generation payloads                                              */
/* ------------------------------------------------------------------ */

export const outlineNodeSchema = z.object({
  title: z.string().min(2),
  description: z.string(),
  difficulty: levelSchema,
  estimatedMinutes: z.number().int().min(3).max(60),
});

export const outlineSectionSchema = z.object({
  title: z.string().min(2),
  nodes: z.array(outlineNodeSchema).min(1),
});

export const treeOutlineSchema = z.object({
  title: z.string().min(2),
  description: z.string(),
  emoji: z.string().min(1).max(8),
  sections: z.array(outlineSectionSchema).min(1).max(5),
});
export type TreeOutline = z.infer<typeof treeOutlineSchema>;

export const quizQuestionSpecSchema = z
  .object({
    type: z.enum(["mcq", "short"]),
    question: z.string().min(5),
    options: z.array(z.string()).min(2).max(6).optional(),
    answerIndex: z.number().int().min(0).optional(),
    answerText: z.string().optional(),
    explanation: z.string(),
  })
  .refine(
    (q) =>
      q.type === "mcq"
        ? q.options !== undefined &&
          q.answerIndex !== undefined &&
          q.answerIndex < q.options.length
        : (q.answerText ?? "").length > 0,
    { message: "mcq needs options+answerIndex; short needs answerText" },
  );
export type QuizQuestionSpec = z.infer<typeof quizQuestionSpecSchema>;

export const flashcardSpecSchema = z.object({
  front: z.string().min(2),
  back: z.string().min(1),
});
export type FlashcardSpec = z.infer<typeof flashcardSpecSchema>;

export const challengeSpecSchema = z.object({
  kind: challengeKindSchema,
  prompt: z.string().min(10),
  rubric: z.array(z.string()).min(2),
  sampleAnswer: z.string(),
});
export type ChallengeSpec = z.infer<typeof challengeSpecSchema>;

export const nodeContentSchema = z.object({
  lesson: lessonContentSchema,
  quiz: z.array(quizQuestionSpecSchema).min(3).max(8),
  flashcards: z.array(flashcardSpecSchema).min(3).max(8),
  challenge: challengeSpecSchema,
});
export type NodeContent = z.infer<typeof nodeContentSchema>;

/* ------------------------------------------------------------------ */
/* Evaluation (explain-it-back, challenges, short answers)             */
/* ------------------------------------------------------------------ */

export const evaluationSchema = z.object({
  score: z.number().min(0).max(100),
  criteria: z.object({
    accuracy: z.number().min(0).max(100),
    clarity: z.number().min(0).max(100),
    completeness: z.number().min(0).max(100),
    examples: z.number().min(0).max(100),
    confidence: z.number().min(0).max(100),
  }),
  strengths: z.array(z.string()),
  improvements: z.array(z.string()),
  feedback: z.string(),
});
export type Evaluation = z.infer<typeof evaluationSchema>;

/* ------------------------------------------------------------------ */
/* Inputs to AI tasks                                                  */
/* ------------------------------------------------------------------ */

export interface OutlineInput {
  sourceType: SourceType;
  topic: string;
  sourceUrl?: string;
  sourceText?: string; // transcript / article / notes
  level: Level;
  goal?: string;
  style: Style;
  timePerDay: number;
}

export interface NodeContentInput {
  pathTopic: string;
  pathTitle: string;
  level: Level;
  style: Style;
  nodeTitle: string;
  nodeDescription: string;
  sectionTitle: string;
  sourceText?: string;
}

export type EvalKind = "explain" | "challenge" | "short_answer";

export interface EvalInput {
  kind: EvalKind;
  topic: string;
  nodeTitle: string;
  prompt: string; // what the learner was asked
  rubric?: string[];
  expectedAnswer?: string; // for short answers / sample answer
  keyConcepts?: string[]; // node concept terms for grounding
  answer: string; // the learner's writing
}

export interface TutorTurn {
  role: "user" | "assistant";
  content: string;
}

export interface TutorInput {
  topic: string;
  pathTitle: string;
  level: Level;
  completedNodes: string[];
  currentNode?: string;
  weakAreas: string[]; // node titles with mastery < 60
  recentQuizScores: { node: string; score: number }[];
  messages: TutorTurn[]; // most recent last
}

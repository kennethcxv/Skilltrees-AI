import type {
  ChallengeKind,
  Level,
  LessonContent,
} from "@/lib/types";

/**
 * Knowledge packs: hand-authored curricula that power
 *  1. the deterministic mock AI provider (zero-API-key mode), and
 *  2. the seeded demo paths.
 * One content source of truth for both.
 */

export interface PackQuizQuestion {
  type: "mcq" | "short";
  question: string;
  options?: string[];
  answerIndex?: number;
  answerText?: string;
  explanation: string;
}

export interface PackChallenge {
  kind: ChallengeKind;
  prompt: string;
  rubric: string[];
  sampleAnswer: string;
}

export interface NodePack {
  title: string;
  description: string;
  difficulty: Level;
  estimatedMinutes: number;
  lesson: LessonContent;
  quiz: PackQuizQuestion[];
  flashcards: { front: string; back: string }[];
  challenge: PackChallenge;
}

export interface PackSection {
  title: string;
  nodes: NodePack[];
}

export interface TopicPack {
  id: string;
  title: string;
  topic: string;
  emoji: string;
  description: string;
  /** lowercase keywords matched against user input */
  matchers: string[];
  sections: PackSection[];
}

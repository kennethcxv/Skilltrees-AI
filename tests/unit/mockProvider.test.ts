import { describe, expect, it } from "vitest";
import { mockProvider } from "@/lib/ai/mockProvider";
import {
  evaluationSchema,
  nodeContentSchema,
  treeOutlineSchema,
  type OutlineInput,
} from "@/lib/types";

const baseInput: OutlineInput = {
  sourceType: "topic",
  topic: "Urban beekeeping",
  level: "beginner",
  style: "practical",
  timePerDay: 10,
};

describe("mockProvider.generateOutline", () => {
  it("produces a schema-valid outline with 8-12 nodes for ANY topic", async () => {
    const outline = await mockProvider.generateOutline(baseInput);
    expect(treeOutlineSchema.parse(outline)).toBeTruthy();
    const nodeCount = outline.sections.reduce((s, sec) => s + sec.nodes.length, 0);
    expect(nodeCount).toBeGreaterThanOrEqual(8);
    expect(nodeCount).toBeLessThanOrEqual(12);
  });

  it("is deterministic for the same input", async () => {
    const a = await mockProvider.generateOutline(baseInput);
    const b = await mockProvider.generateOutline(baseInput);
    expect(a).toEqual(b);
  });

  it("serves the hand-authored pack for known topics", async () => {
    const outline = await mockProvider.generateOutline({
      ...baseInput,
      topic: "python for beginners",
    });
    expect(outline.title).toContain("Python");
    // Pack content, not generic template:
    expect(outline.sections[0].nodes[0].title).not.toContain("Plain Words");
  });

  it("mentions the topic in generated node titles for unknown topics", async () => {
    const outline = await mockProvider.generateOutline({
      ...baseInput,
      topic: "competitive juggling",
    });
    const allTitles = outline.sections.flatMap((s) => s.nodes.map((n) => n.title)).join(" ");
    expect(allTitles.toLowerCase()).toContain("juggling");
  });
});

describe("mockProvider.generateNodeContent", () => {
  it("produces schema-valid content (lesson, quiz, cards, challenge)", async () => {
    const content = await mockProvider.generateNodeContent({
      pathTopic: "Urban beekeeping",
      pathTitle: "Urban Beekeeping: From Curious to Capable",
      level: "beginner",
      style: "practical",
      nodeTitle: "Urban Beekeeping in Plain Words",
      nodeDescription: "What it is",
      sectionTitle: "Foundations",
    });
    expect(nodeContentSchema.parse(content)).toBeTruthy();
    expect(content.quiz.some((q) => q.type === "mcq")).toBe(true);
    expect(content.quiz.some((q) => q.type === "short")).toBe(true);
    // MCQ answers must be valid indices.
    for (const q of content.quiz) {
      if (q.type === "mcq") {
        expect(q.answerIndex!).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex!).toBeLessThan(q.options!.length);
      }
    }
  });

  it("returns pack content for pack nodes", async () => {
    const content = await mockProvider.generateNodeContent({
      pathTopic: "Python Programming",
      pathTitle: "Python for Beginners",
      level: "beginner",
      style: "practical",
      nodeTitle: "Variables & Types: Naming Your Data",
      nodeDescription: "",
      sectionTitle: "First Steps",
    });
    expect(content.lesson.concepts.map((c) => c.term).join(" ")).toContain("f-string");
  });
});

describe("mockProvider.evaluateAnswer", () => {
  const evalInput = {
    kind: "explain" as const,
    topic: "AI Startups",
    nodeTitle: "Finding a Painful Problem",
    prompt: "Explain it",
    keyConcepts: ["Hair-on-fire problem", "Existing spend signal", "Frequency × intensity"],
    answer: "",
  };

  it("produces a schema-valid evaluation", async () => {
    const result = await mockProvider.evaluateAnswer({
      ...evalInput,
      answer:
        "A hair-on-fire problem is one so urgent that people accept imperfect solutions. For example, if a bookkeeper wastes hours every Friday, they already pay for bad fixes — that existing spend proves the pain. The best problems combine high frequency with high intensity.",
    });
    expect(evaluationSchema.parse(result)).toBeTruthy();
  });

  it("rewards concept coverage and examples over fluff", async () => {
    const strong = await mockProvider.evaluateAnswer({
      ...evalInput,
      answer:
        "A hair-on-fire problem is so urgent the customer accepts an imperfect product. The strongest validation is existing spend — people already paying money or time for a worse solution. For example, a clinic paying an assistant to write job posts proves the budget exists. Frequency times intensity tells you daily painful problems beat rare catastrophic ones.",
    });
    const weak = await mockProvider.evaluateAnswer({
      ...evalInput,
      answer: "I think it is maybe about problems and stuff, not sure honestly.",
    });
    expect(strong.score).toBeGreaterThan(weak.score);
    expect(strong.score).toBeGreaterThanOrEqual(70);
    expect(weak.score).toBeLessThan(60);
  });

  it("is deterministic", async () => {
    const answer = "Active recall beats re-reading because retrieval strengthens memory.";
    const a = await mockProvider.evaluateAnswer({ ...evalInput, answer });
    const b = await mockProvider.evaluateAnswer({ ...evalInput, answer });
    expect(a).toEqual(b);
  });
});

describe("mockProvider.tutorReply", () => {
  const tutorInput = {
    topic: "Python Programming",
    pathTitle: "Python for Beginners",
    level: "beginner" as const,
    completedNodes: ["Variables & Types: Naming Your Data"],
    currentNode: "Making Decisions: if / elif / else",
    weakAreas: ["Variables & Types: Naming Your Data"],
    recentQuizScores: [{ node: "Variables", score: 65 }],
    messages: [{ role: "user" as const, content: "Just tell me the answer to question 2" }],
  };

  it("refuses to answer-dump and nudges thinking instead", async () => {
    const reply = await mockProvider.tutorReply(tutorInput);
    expect(reply.length).toBeGreaterThan(20);
    expect(/guess|hint|think|connect/i.test(reply)).toBe(true);
  });

  it("greets contextually", async () => {
    const reply = await mockProvider.tutorReply({
      ...tutorInput,
      messages: [{ role: "user", content: "hi" }],
    });
    expect(reply).toContain("Python");
  });
});

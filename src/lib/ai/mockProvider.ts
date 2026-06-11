import { findPack, findPackNode } from "@/content/packs";
import type { NodePack, PackQuizQuestion } from "@/content/types";
import type {
  EvalInput,
  Evaluation,
  NodeContent,
  NodeContentInput,
  OutlineInput,
  QuizQuestionSpec,
  TreeOutline,
  TutorInput,
} from "@/lib/types";
import type { AIProvider } from "./provider";

/**
 * Deterministic mock AI provider.
 *
 * Two tiers of quality:
 *  1. Knowledge packs — hand-authored curricula for the flagship demo topics.
 *     If the user's input matches a pack, they get genuinely excellent content
 *     with zero API keys.
 *  2. Template engine — for arbitrary topics, generates coherent, structured,
 *     self-consistent content (lessons whose quizzes are answerable from the
 *     lesson text). Honest about being a study scaffold, never embarrassing.
 *
 * Everything is deterministic (seeded by input strings) so tests are stable
 * and demos are reproducible.
 */

/* ---------------------------- utilities ---------------------------- */

function hashString(s: string): number {
  // FNV-1a 32-bit
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function pick<T>(arr: readonly T[], seed: string): T {
  return arr[hashString(seed) % arr.length];
}

/** "learn chess" / "how to bake bread" -> the actual subject. */
function cleanTopic(s: string): string {
  return s
    .trim()
    .replace(/\s+/g, " ")
    .replace(/^(learn(ing)?|how to|intro(duction)? to|basics of)\s+/i, "")
    .trim();
}

function titleCase(s: string): string {
  return cleanTopic(s)
    .split(" ")
    .map((w) => (w.length > 2 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

const TOPIC_EMOJI: [RegExp, string][] = [
  [/cook|baking|recipe|food/i, "🍳"],
  [/music|guitar|piano|sing/i, "🎸"],
  [/photo|camera/i, "📷"],
  [/invest|stock|trading|finance|money/i, "📈"],
  [/code|program|software|web|javascript|typescript|react/i, "💻"],
  [/language|spanish|french|japanese|german/i, "🗣️"],
  [/history/i, "🏛️"],
  [/science|physics|chemistry|biology/i, "🔬"],
  [/design|drawing|art|paint/i, "🎨"],
  [/business|startup|marketing|sales/i, "🚀"],
  [/health|yoga|meditat|fitness|run/i, "🧘"],
  [/chess|game/i, "♟️"],
  [/garden|plant/i, "🌿"],
  [/write|writing|author/i, "✍️"],
  [/car|engine|motor/i, "🏎️"],
  [/space|astro/i, "🔭"],
];

function emojiFor(topic: string): string {
  for (const [re, e] of TOPIC_EMOJI) if (re.test(topic)) return e;
  return pick(["🌱", "🧠", "⚡", "🌟", "🔑", "🧭"], topic);
}

/* ------------------------ pack-backed content ----------------------- */

function packQuizToSpec(q: PackQuizQuestion): QuizQuestionSpec {
  return q.type === "mcq"
    ? {
        type: "mcq",
        question: q.question,
        options: q.options ?? [],
        answerIndex: q.answerIndex ?? 0,
        explanation: q.explanation,
      }
    : {
        type: "short",
        question: q.question,
        answerText: q.answerText ?? "",
        explanation: q.explanation,
      };
}

export function packNodeToContent(node: NodePack): NodeContent {
  return {
    lesson: node.lesson,
    quiz: node.quiz.map(packQuizToSpec),
    flashcards: node.flashcards,
    challenge: node.challenge,
  };
}

/* ------------------------ generic template engine ------------------- */

interface GenericNodeTemplate {
  title: (t: string) => string;
  description: (t: string) => string;
  difficulty: "beginner" | "intermediate" | "advanced";
  minutes: number;
}

const GENERIC_SECTIONS: { title: string; nodes: GenericNodeTemplate[] }[] = [
  {
    title: "Foundations",
    nodes: [
      {
        title: (t) => `${titleCase(t)} in Plain Words`,
        description: (t) => `What ${t} actually is, stripped of jargon — and the problem it exists to solve.`,
        difficulty: "beginner",
        minutes: 8,
      },
      {
        title: (t) => `The Core Vocabulary of ${titleCase(t)}`,
        description: (t) => `The handful of terms that unlock every conversation about ${t}.`,
        difficulty: "beginner",
        minutes: 8,
      },
      {
        title: (t) => `Mental Models: How Experts Think About ${titleCase(t)}`,
        description: (t) => `The thinking patterns that separate dabblers from people who truly get ${t}.`,
        difficulty: "beginner",
        minutes: 10,
      },
    ],
  },
  {
    title: "Core Skills",
    nodes: [
      {
        title: (t) => `Your First Real Practice With ${titleCase(t)}`,
        description: (t) => `A guided first rep: doing ${t} badly on purpose, then improving it.`,
        difficulty: "intermediate",
        minutes: 12,
      },
      {
        title: (t) => `The 80/20 of ${titleCase(t)}`,
        description: (t) => `The minority of techniques in ${t} that produce the majority of results.`,
        difficulty: "intermediate",
        minutes: 10,
      },
      {
        title: (t) => `Common Pitfalls in ${titleCase(t)} (and How to Dodge Them)`,
        description: (t) => `The mistakes nearly every beginner makes with ${t} — see them coming.`,
        difficulty: "intermediate",
        minutes: 9,
      },
      {
        title: (t) => `Tools, Resources & the ${titleCase(t)} Ecosystem`,
        description: (t) => `Where practitioners of ${t} gather, what they use, and how to filter the noise.`,
        difficulty: "intermediate",
        minutes: 9,
      },
    ],
  },
  {
    title: "Applied Mastery",
    nodes: [
      {
        title: (t) => `${titleCase(t)} in the Wild: A Real Scenario`,
        description: (t) => `Apply everything so far to a realistic ${t} situation with constraints.`,
        difficulty: "advanced",
        minutes: 12,
      },
      {
        title: (t) => `Capstone: Your ${titleCase(t)} Action Plan`,
        description: () => `Turn the whole path into a concrete 30-day plan you'll actually follow.`,
        difficulty: "advanced",
        minutes: 12,
      },
    ],
  },
];

export function genericOutline(input: OutlineInput): TreeOutline {
  const t = cleanTopic(input.topic);
  return {
    title: `${titleCase(t)}: From Curious to Capable`,
    description: `A structured path through ${t} — fundamentals first, then real practice, then applying it where it counts.`,
    emoji: emojiFor(t),
    sections: GENERIC_SECTIONS.map((s) => ({
      title: s.title,
      nodes: s.nodes.map((n) => ({
        title: n.title(t),
        description: n.description(t),
        difficulty:
          input.level === "advanced" && n.difficulty === "beginner"
            ? "intermediate"
            : n.difficulty,
        estimatedMinutes: n.minutes,
      })),
    })),
  };
}

function genericContent(input: NodeContentInput): NodeContent {
  const t = cleanTopic(input.pathTopic);
  const T = titleCase(t);
  const node = input.nodeTitle;
  const seed = `${t}::${node}`;

  const learningAngle = pick(
    [
      "deliberate practice on small, repeatable reps",
      "studying worked examples before attempting your own",
      "spaced review of the core ideas until recall is instant",
      "explaining each idea aloud as if teaching a friend",
    ],
    seed + "angle",
  );

  const concepts = [
    {
      term: `The core idea of this step`,
      definition: `${node} focuses on one slice of ${t}: understand this slice deeply before stacking the next one on top. Depth-first beats skimming.`,
    },
    {
      term: `Signal vs. noise in ${T}`,
      definition: `Most material about ${t} repeats a small core of load-bearing ideas. Your job in this node is to isolate that core and ignore decoration.`,
    },
    {
      term: `Active recall`,
      definition: `Closing the material and retrieving ideas from memory — the single most evidence-backed study technique, and the reason this node ends with a quiz.`,
    },
    {
      term: `Transfer`,
      definition: `Knowledge counts when it survives outside the lesson. Each concept here should be tied to a situation in ${t} where you would actually use it.`,
    },
  ];

  const lesson = {
    hook: `This step of your ${T} path — "${node}" — is where ${
      input.sectionTitle === "Foundations"
        ? "the ground gets solid. Rushing past fundamentals is the #1 reason people stall later"
        : input.sectionTitle === "Applied Mastery"
          ? "knowledge has to survive contact with reality. Anyone can recite ideas; this is about using them"
          : "passive reading turns into actual skill. The difference is structured practice"
    }.`,
    concepts,
    example: `Picture two people learning ${t}. One consumes hours of content and feels productive. The other spends half the time but works through this node's ideas using ${learningAngle}, then tests themselves cold. A week later, the second person can explain and apply "${node}" from memory — the first has a vague sense of familiarity. Familiarity is not skill.`,
    commonMistakes: [
      `Consuming more ${t} content instead of practicing what this node already covers`,
      `Skipping the self-test because the material "felt clear" while reading`,
      `Trying to memorize details of ${t} before the big picture of this step makes sense`,
    ],
    whyItMatters: `Every later node in your ${T} path quietly assumes you own this one. Ten focused minutes here save hours of confusion downstream.`,
    summary: `Master the core slice of ${t} covered by "${node}" through active recall, then prove it in the quiz before moving on.`,
  };

  const quiz: QuizQuestionSpec[] = [
    {
      type: "mcq",
      question: `According to this lesson, what is the most evidence-backed way to make "${node}" stick?`,
      options: [
        "Re-reading the lesson several times in a row",
        "Active recall — closing the material and retrieving the ideas from memory",
        "Watching additional videos about the same ideas",
        "Highlighting the most important sentences",
      ],
      answerIndex: 1,
      explanation:
        "The lesson singles out active recall — retrieving ideas from memory — as the most evidence-backed technique; re-reading and highlighting mostly create an illusion of fluency.",
    },
    {
      type: "mcq",
      question: `The lesson contrasts two learners of ${t}. What actually separated the successful one?`,
      options: [
        "They consumed more hours of content",
        "They had more natural talent",
        "They practiced the ideas and tested themselves cold instead of just consuming",
        "They paid for a premium course",
      ],
      answerIndex: 2,
      explanation:
        "The second learner spent less time but practiced actively and self-tested — the lesson's point is that familiarity from consuming content is not skill.",
    },
    {
      type: "mcq",
      question: `What does "transfer" mean in the context of learning ${t}?`,
      options: [
        "Moving your notes into a better app",
        "Knowledge surviving outside the lesson — being usable in real situations",
        "Teaching the material to a classroom",
        "Copying an expert's workflow exactly",
      ],
      answerIndex: 1,
      explanation:
        "Transfer is when an idea remains usable in real contexts, not just inside the lesson where you learned it.",
    },
    {
      type: "mcq",
      question: `Per this lesson, what is the #1 reason learners stall later in a ${t} path?`,
      options: [
        "Rushing past fundamentals without making them solid",
        "Not buying the right tools",
        "Studying with other people",
        "Taking too many notes",
      ],
      answerIndex: 0,
      explanation:
        "The lesson states that rushing past fundamentals is the top reason people stall — later nodes quietly assume the earlier ones are owned.",
    },
    {
      type: "short",
      question: `In your own words: why does the lesson claim "familiarity is not skill" when learning ${t}?`,
      answerText:
        "Because recognizing material while reading feels like knowing, but skill means retrieving and applying ideas from memory in real situations — which only practice and self-testing build.",
      explanation:
        "Recognition is passive; recall and application are the actual tests of learning.",
    },
  ];

  const flashcards = [
    {
      front: `Most evidence-backed study technique (per "${node}")`,
      back: "Active recall — close the material and retrieve ideas from memory.",
    },
    {
      front: `"Transfer" in learning ${t}`,
      back: "Knowledge that survives outside the lesson — usable in real situations.",
    },
    {
      front: `#1 reason learners of ${t} stall later`,
      back: "Rushing past fundamentals — later steps assume earlier ones are owned.",
    },
    {
      front: `Familiarity vs. skill`,
      back: "Familiarity = recognizing material while reading. Skill = retrieving and applying it cold.",
    },
  ];

  const challenge = {
    kind: "explain" as const,
    prompt: `Teach it forward: write a short explanation of the main idea of "${node}" for a friend who knows nothing about ${t}. Use one analogy from everyday life, and end with the single action you'll take to practice this within 48 hours.`,
    rubric: [
      "Explains the core idea accurately in plain language",
      "Uses an original everyday analogy",
      "Avoids unexplained jargon",
      "Commits to one concrete practice action with a timeframe",
    ],
    sampleAnswer: `Here's the heart of "${node}": when you're learning ${t}, you can't stack new ideas on a wobbly base — it's like building a bookshelf and skipping the wall anchors; the first three shelves seem fine, then the whole thing tips. So the move is to take this one slice of ${t}, practice it in a small real rep, and test yourself from memory before adding more. Within 48 hours I'll do one focused 15-minute rep applying this idea and write down where it broke.`,
  };

  return { lesson, quiz, flashcards, challenge };
}

/* ----------------------------- evaluation --------------------------- */

const STOPWORDS = new Set(
  "the a an and or but of to in on for with is are was were be been it this that as at by from you your i we they he she not no so if then than because about into over under between".split(
    " ",
  ),
);

function keywords(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !STOPWORDS.has(w)),
  );
}

function coverage(answer: string, reference: string[]): number {
  const ans = keywords(answer);
  if (reference.length === 0) return 0.6;
  let hit = 0;
  let total = 0;
  for (const ref of reference) {
    const refWords = keywords(ref);
    if (refWords.size === 0) continue;
    total++;
    let overlap = 0;
    for (const w of refWords) if (ans.has(w)) overlap++;
    if (overlap / refWords.size >= 0.2) hit++;
  }
  return total === 0 ? 0.6 : hit / total;
}

export function mockEvaluate(input: EvalInput): Evaluation {
  const answer = input.answer.trim();
  const words = answer.split(/\s+/).filter(Boolean);
  const sentences = answer.split(/[.!?]+/).filter((s) => s.trim().length > 3);

  // Heuristic criteria — deterministic and explainable.
  const reference = [
    ...(input.keyConcepts ?? []),
    ...(input.rubric ?? []),
    ...(input.expectedAnswer ? [input.expectedAnswer] : []),
  ];
  const cov = coverage(answer, reference);

  const lengthScore =
    words.length < 15 ? 30 : words.length < 40 ? 65 : words.length < 250 ? 95 : 80;
  const structureScore =
    sentences.length >= 3 ? 90 : sentences.length === 2 ? 70 : 45;
  const exampleScore = /for example|like |such as|imagine|say you|e\.g\.|instance|picture/i.test(
    answer,
  )
    ? 90
    : 40;
  const hedging = (answer.match(/maybe|i think|probably|not sure|i guess/gi) ?? []).length;
  const confidenceScore = Math.max(40, 90 - hedging * 15);

  const accuracy = Math.round(35 + cov * 60);
  const clarity = Math.round(structureScore * 0.6 + lengthScore * 0.4);
  const completeness = Math.round(cov * 70 + Math.min(words.length, 120) / 4);
  const examples = exampleScore;
  const confidence = confidenceScore;

  const score = Math.round(
    Math.min(
      100,
      accuracy * 0.35 + clarity * 0.2 + completeness * 0.25 + examples * 0.1 + confidence * 0.1,
    ),
  );

  const strengths: string[] = [];
  const improvements: string[] = [];
  if (cov >= 0.6) strengths.push("You hit most of the key ideas this task was looking for.");
  else improvements.push(`Work in more of the core concepts${input.keyConcepts?.length ? ` (e.g. ${input.keyConcepts.slice(0, 2).join(", ")})` : ""} — a strong answer touches each one.`);
  if (exampleScore > 60) strengths.push("Good use of a concrete example — that's what makes explanations stick.");
  else improvements.push("Add one concrete example or analogy; abstract answers are harder to verify and remember.");
  if (structureScore >= 90) strengths.push("Clear multi-sentence structure that's easy to follow.");
  if (words.length < 40) improvements.push("Develop the answer further — aim for 3-5 full sentences.");
  if (strengths.length === 0) strengths.push("You committed to an attempt — that's the rep that counts.");

  const tone =
    score >= 85
      ? "Excellent work — this reads like someone who genuinely understands it."
      : score >= 70
        ? "Solid answer with a real grasp of the material."
        : score >= 50
          ? "A decent start — the foundations are showing, but it needs more depth."
          : "Keep at it — revisit the lesson's key concepts and try again.";

  return {
    score,
    criteria: { accuracy, clarity, completeness, examples, confidence },
    strengths: strengths.slice(0, 3),
    improvements: improvements.slice(0, 3),
    feedback: `${tone} ${
      improvements[0] ? `Biggest upgrade: ${improvements[0].toLowerCase()}` : "Keep this standard up in the next node."
    }`,
  };
}

/* ------------------------------- tutor ------------------------------ */

function mockTutor(input: TutorInput): string {
  const last = input.messages.filter((m) => m.role === "user").at(-1)?.content ?? "";
  const lastLower = last.toLowerCase();
  const seed = `${input.topic}:${last}`;

  const weakLine = input.weakAreas.length
    ? ` I've noticed "${input.weakAreas[0]}" is your shakiest area — worth a review session today.`
    : "";

  if (/^(hi|hello|hey|yo)\b/.test(lastLower) || last.length < 8) {
    return `Hey! I'm your tutor for ${input.pathTitle}. ${
      input.currentNode
        ? `You're currently on "${input.currentNode}" — want a hint to get started, or shall I quiz you on what you've learned so far?`
        : `Ready to pick up where you left off?`
    }${weakLine}`;
  }

  if (/stuck|confus|don'?t (get|understand)|hard|lost/i.test(lastLower)) {
    return pick(
      [
        `Totally normal — this is the part of ${input.topic} where most people wobble. Let's break it down: in your own words, what's the *first* piece you DO understand? Start there, and tell me where exactly it stops making sense.`,
        `Let's untangle it. Forget the whole thing for a second — if you had to explain just one sentence of it to a 12-year-old, which sentence would you pick? Try it, and I'll guide you from your version.`,
      ],
      seed,
    );
  }

  if (/answer|just tell me|solution|what is the/i.test(lastLower)) {
    return pick(
      [
        `I could just tell you — but you'd forget it by Thursday. 🙂 Try this instead: what do you *think* the answer is, even if you're only 40% sure? Commit to a guess and I'll tell you how close you are.`,
        `Here's a hint instead of the answer: think about what we covered in ${
          input.completedNodes.at(-1) ? `"${input.completedNodes.at(-1)}"` : "the last node"
        } — it connects directly. What's the link?`,
      ],
      seed,
    );
  }

  if (/quiz|test me|practice/i.test(lastLower)) {
    return `Love it. Quick one on ${input.topic}: explain ${
      input.weakAreas[0] ?? input.completedNodes.at(-1) ?? "the last concept you learned"
    } in two sentences, as if to a friend. Don't peek at the lesson — I want to see what's actually in your memory.`;
  }

  if (last.split(/\s+/).length > 25) {
    return pick(
      [
        `That's a genuinely solid explanation — you've clearly internalized part of this. One push: can you give me a concrete example of it in action? That's the difference between knowing about it and knowing it.`,
        `Good thinking. Now poke a hole in your own answer: what's one situation where what you just said *wouldn't* hold? Finding edge cases is how understanding gets durable.`,
      ],
      seed,
    );
  }

  return pick(
    [
      `Good question. Before I weigh in — what's your current best guess? Even a rough one. (Committing to a guess first is proven to make the correction stick better.)${weakLine}`,
      `Let's reason through it together. What do you already know from ${
        input.completedNodes.at(-1) ? `"${input.completedNodes.at(-1)}"` : "earlier nodes"
      } that might apply here? Name one thing and let's build from it.`,
      `Interesting angle on ${input.topic}. Break it into two halves for me: which half feels solid, and which half is fuzzy? We'll attack the fuzzy half.`,
    ],
    seed,
  );
}

/* ------------------------------ provider ---------------------------- */

export const mockProvider: AIProvider = {
  name: "mock",

  async generateOutline(input: OutlineInput): Promise<TreeOutline> {
    const pack = findPack(`${input.topic} ${input.sourceText ?? ""}`);
    if (pack) {
      return {
        title: pack.title,
        description: pack.description,
        emoji: pack.emoji,
        sections: pack.sections.map((s) => ({
          title: s.title,
          nodes: s.nodes.map((n) => ({
            title: n.title,
            description: n.description,
            difficulty: n.difficulty,
            estimatedMinutes: n.estimatedMinutes,
          })),
        })),
      };
    }
    return genericOutline(input);
  },

  async generateNodeContent(input: NodeContentInput): Promise<NodeContent> {
    const pack = findPack(input.pathTopic) ?? findPack(input.pathTitle);
    if (pack) {
      const found = findPackNode(pack, input.nodeTitle);
      if (found) return packNodeToContent(found.node);
    }
    return genericContent(input);
  },

  async evaluateAnswer(input: EvalInput): Promise<Evaluation> {
    return mockEvaluate(input);
  },

  async tutorReply(input: TutorInput): Promise<string> {
    return mockTutor(input);
  },
};

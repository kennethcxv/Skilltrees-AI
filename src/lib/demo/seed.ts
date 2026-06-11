import { allPacks } from "@/content/packs";
import { packNodeToContent } from "@/lib/ai/mockProvider";
import type { NodePack } from "@/content/types";
import { hashPassword } from "@/lib/auth/password";
import type { Db } from "@/lib/db";
import { toJson } from "@/lib/db/json";
import { awardBadge } from "@/lib/learning/achievements";
import { computeNodeMastery, computePathMastery, computePathProgress } from "@/lib/learning/mastery";
import { storeNodeContent } from "@/lib/learning/generateNodeContent";

export const DEMO_EMAIL = "demo@skilltree.ai";
export const DEMO_PASSWORD = "demo1234";

const DAY = 86_400_000;

/** Per-path demo progress scripts: how far the demo user has gotten. */
const PROGRESS_SCRIPT: Record<
  string,
  { completed: number; quizScores: number[]; explainScores: number[]; level: string; style: string; timePerDay: number; goal: string }
> = {
  "ai-startups": {
    completed: 4,
    quizScores: [100, 80, 90, 75],
    explainScores: [88, 72],
    level: "intermediate",
    style: "practical",
    timePerDay: 20,
    goal: "Validate and launch my first AI product",
  },
  "fitness-nutrition": {
    completed: 5,
    quizScores: [90, 85, 100, 70, 80],
    explainScores: [91, 64, 78],
    level: "beginner",
    style: "practical",
    timePerDay: 10,
    goal: "Build a sustainable training habit",
  },
  "python-beginners": {
    completed: 2,
    quizScores: [85, 70],
    explainScores: [55],
    level: "beginner",
    style: "practical",
    timePerDay: 20,
    goal: "Write my first useful scripts",
  },
  "personal-finance": {
    completed: 1,
    quizScores: [75],
    explainScores: [],
    level: "beginner",
    style: "deep_dive",
    timePerDay: 10,
    goal: "Stop feeling lost about money",
  },
  "mechanical-watches": {
    completed: 0,
    quizScores: [],
    explainScores: [],
    level: "beginner",
    style: "fun",
    timePerDay: 5,
    goal: "Understand what I'm actually buying",
  },
};

export async function wipeDemoUser(db: Db) {
  await db.user.deleteMany({ where: { email: DEMO_EMAIL } });
}

/** Create the demo user with 5 seeded paths at realistic progress. */
export async function seedDemoUser(db: Db, now: Date = new Date()) {
  await wipeDemoUser(db);

  const user = await db.user.create({
    data: {
      email: DEMO_EMAIL,
      name: "Demo Explorer",
      passwordHash: hashPassword(DEMO_PASSWORD),
      isDemo: true,
      xp: 0,
      streak: 4,
      lastActiveAt: new Date(now.getTime() - 4 * 3_600_000),
    },
  });

  let totalXp = 0;

  for (const pack of allPacks) {
    const script = PROGRESS_SCRIPT[pack.id] ?? PROGRESS_SCRIPT["mechanical-watches"];
    const flat: { node: NodePack; section: string; sectionOrder: number }[] = [];
    pack.sections.forEach((s, si) =>
      s.nodes.forEach((n) => flat.push({ node: n, section: s.title, sectionOrder: si })),
    );

    const path = await db.learningPath.create({
      data: {
        userId: user.id,
        sourceType: "topic",
        topic: pack.topic,
        title: pack.title,
        description: pack.description,
        emoji: pack.emoji,
        level: script.level,
        goal: script.goal,
        style: script.style,
        timePerDay: script.timePerDay,
        createdAt: new Date(now.getTime() - 14 * DAY),
      },
    });

    const nodeMasteries: { masteryScore: number; status: string }[] = [];
    const nodeIdToIndex = new Map<string, number>();

    for (let i = 0; i < flat.length; i++) {
      const { node, section, sectionOrder } = flat[i];
      const isCompleted = i < script.completed;
      const isCurrent = i === script.completed;
      const status = isCompleted ? "completed" : isCurrent ? "unlocked" : "locked";

      const quizScore = isCompleted ? script.quizScores[i] ?? 80 : null;
      const explainScore = isCompleted ? (script.explainScores[i] ?? null) : null;
      const mastery = isCompleted
        ? computeNodeMastery({ quizScore, explainScore, challengeScore: null })
        : 0;
      nodeMasteries.push({ masteryScore: mastery, status });

      const xpReward = { beginner: 40, intermediate: 60, advanced: 80 }[node.difficulty] ?? 50;

      const dbNode = await db.skillNode.create({
        data: {
          pathId: path.id,
          title: node.title,
          description: node.description,
          order: i,
          levelSection: section,
          sectionOrder,
          difficulty: node.difficulty,
          xpReward,
          estimatedMinutes: node.estimatedMinutes,
          status,
          masteryScore: mastery,
          prerequisites: toJson(i === 0 ? [] : [i - 1]),
          quizScore,
          explainScore,
          completedAt: isCompleted
            ? new Date(now.getTime() - (script.completed - i) * 2 * DAY)
            : null,
        },
      });

      nodeIdToIndex.set(dbNode.id, i);

      // Content for completed + current + next node (mirrors lazy generation).
      if (i <= script.completed + 1) {
        await storeNodeContent(dbNode.id, path.id, packNodeToContent(node));
      }

      if (isCompleted && quizScore != null) {
        totalXp += Math.round((xpReward * quizScore) / 100 / 5) * 5 + (quizScore === 100 ? 15 : 0);
        await db.userAnswer.create({
          data: {
            userId: user.id,
            nodeId: dbNode.id,
            kind: "quiz_session",
            answer: toJson({ summary: "seeded demo quiz session" }),
            score: quizScore,
            feedback: null,
            createdAt: new Date(now.getTime() - (script.completed - i) * 2 * DAY),
          },
        });
      }
      if (isCompleted && explainScore != null) {
        totalXp += Math.round((25 * explainScore) / 100);
        await db.userAnswer.create({
          data: {
            userId: user.id,
            nodeId: dbNode.id,
            kind: "explain",
            answer:
              "Seeded demo explanation: I explained this concept in my own words during the demo data setup.",
            score: explainScore,
            createdAt: new Date(now.getTime() - (script.completed - i) * 2 * DAY + 3_600_000),
          },
        });
      }
    }

    // Spread flashcard review dates: completed nodes' cards are in rotation —
    // some due now (review queue demo), some scheduled out.
    const cards = await db.flashcard.findMany({
      where: { pathId: path.id },
      orderBy: { createdAt: "asc" },
    });
    for (let c = 0; c < cards.length; c++) {
      const card = cards[c];
      const nodeIndex = card.nodeId ? (nodeIdToIndex.get(card.nodeId) ?? -1) : -1;
      const inRotation = nodeIndex !== -1 && nodeIndex < script.completed;
      if (!inRotation) continue;
      const variant = c % 4;
      const reviewed = new Date(now.getTime() - (variant + 1) * DAY);
      const schedule =
        variant === 0
          ? { intervalDays: 1, ease: 2.3, reps: 1, next: new Date(now.getTime() - 2 * 3_600_000), difficulty: "learning" }
          : variant === 1
            ? { intervalDays: 3, ease: 2.5, reps: 2, next: new Date(now.getTime() - 1 * 3_600_000), difficulty: "review" }
            : variant === 2
              ? { intervalDays: 3, ease: 2.5, reps: 1, next: new Date(now.getTime() + 2 * DAY), difficulty: "learning" }
              : { intervalDays: 7, ease: 2.6, reps: 2, next: new Date(now.getTime() + 5 * DAY), difficulty: "review" };
      await db.flashcard.update({
        where: { id: card.id },
        data: {
          intervalDays: schedule.intervalDays,
          ease: schedule.ease,
          reps: schedule.reps,
          difficulty: schedule.difficulty,
          lastReviewedAt: reviewed,
          nextReviewAt: schedule.next,
        },
      });
      await db.reviewLog.create({
        data: {
          userId: user.id,
          flashcardId: card.id,
          rating: variant === 0 ? "hard" : "good",
          intervalDays: schedule.intervalDays,
          reviewedAt: reviewed,
        },
      });
    }

    await db.learningPath.update({
      where: { id: path.id },
      data: {
        progress: computePathProgress(nodeMasteries),
        masteryScore: computePathMastery(nodeMasteries),
      },
    });
  }

  await db.user.update({ where: { id: user.id }, data: { xp: totalXp } });

  for (const code of ["first_path", "first_lesson", "streak_3", "quiz_perfect", "topic_explorer"] as const) {
    await awardBadge(db, user.id, code);
  }

  // A short believable tutor history on the flagship path.
  const aiPath = await db.learningPath.findFirst({
    where: { userId: user.id, topic: "AI Startups" },
  });
  if (aiPath) {
    const msgs: { role: string; content: string; minsAgo: number }[] = [
      { role: "user", content: "I'm stuck on how to tell if my idea is a wrapper or a real product", minsAgo: 2880 },
      {
        role: "assistant",
        content:
          "Great question to be asking this early. Try this test: if your favorite model provider shipped your exact feature tomorrow, what would your users lose by switching? If the answer is 'nothing', it's a wrapper. So — what would YOUR users lose? Think about data, workflow, and history.",
        minsAgo: 2879,
      },
      { role: "user", content: "They'd lose their tuned templates and the history of what worked I guess", minsAgo: 2875 },
      {
        role: "assistant",
        content:
          "That's the right instinct — templates and outcome history are switching costs. Now make them real: how does your product *capture* what worked? If that loop isn't designed in, the moat is theoretical. Sketch that feedback loop before our next session. 🌱",
        minsAgo: 2874,
      },
    ];
    for (const m of msgs) {
      await db.tutorMessage.create({
        data: {
          pathId: aiPath.id,
          userId: user.id,
          role: m.role,
          content: m.content,
          createdAt: new Date(now.getTime() - m.minsAgo * 60_000),
        },
      });
    }
  }

  return user;
}

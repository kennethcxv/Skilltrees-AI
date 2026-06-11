import type { Db } from "@/lib/db";

/** Badge catalog. Awarding is idempotent via the (userId, code) unique index. */
export const BADGES = {
  first_path: {
    name: "First Path Created",
    description: "You planted your first skill tree.",
    icon: "🌱",
  },
  first_lesson: {
    name: "First Lesson Completed",
    description: "First node down — the loop has begun.",
    icon: "📖",
  },
  streak_3: {
    name: "3-Day Streak",
    description: "Three days in a row. Momentum is real.",
    icon: "🔥",
  },
  quiz_perfect: {
    name: "Quiz Perfect Score",
    description: "100% on a quiz. Flawless.",
    icon: "🎯",
  },
  explain_master: {
    name: "Explain-It-Back Master",
    description: "Scored 90+ explaining a concept in your own words.",
    icon: "🧠",
  },
  topic_explorer: {
    name: "Topic Explorer",
    description: "Three different skill trees planted.",
    icon: "🧭",
  },
} as const;

export type BadgeCode = keyof typeof BADGES;

export async function awardBadge(
  db: Db,
  userId: string,
  code: BadgeCode,
): Promise<boolean> {
  const meta = BADGES[code];
  try {
    await db.achievement.create({
      data: { userId, code, name: meta.name, description: meta.description, icon: meta.icon },
    });
    return true;
  } catch {
    return false; // already owned (unique constraint) — idempotent
  }
}

/** Evaluate event-driven badges; returns newly awarded codes. */
export async function checkBadges(
  db: Db,
  userId: string,
  event:
    | { type: "path_created" }
    | { type: "node_completed" }
    | { type: "quiz"; score: number }
    | { type: "explain"; score: number }
    | { type: "streak"; days: number },
): Promise<BadgeCode[]> {
  const earned: BadgeCode[] = [];
  const grant = async (code: BadgeCode) => {
    if (await awardBadge(db, userId, code)) earned.push(code);
  };

  switch (event.type) {
    case "path_created": {
      await grant("first_path");
      const count = await db.learningPath.count({ where: { userId } });
      if (count >= 3) await grant("topic_explorer");
      break;
    }
    case "node_completed":
      await grant("first_lesson");
      break;
    case "quiz":
      if (event.score === 100) await grant("quiz_perfect");
      break;
    case "explain":
      if (event.score >= 90) await grant("explain_master");
      break;
    case "streak":
      if (event.days >= 3) await grant("streak_3");
      break;
  }
  return earned;
}

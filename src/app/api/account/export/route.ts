import { apiHandler, json } from "@/lib/api";
import { requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";

/** Privacy: full export of the user's learning data as JSON. */
export const GET = apiHandler(async (req) => {
  const user = await requireUserFromRequest(req);

  const [paths, answers, achievements, reviewLogs, tutorMessages] = await Promise.all([
    db.learningPath.findMany({
      where: { userId: user.id },
      include: {
        nodes: { include: { quizQuestions: true, challenges: true }, orderBy: { order: "asc" } },
        flashcards: true,
      },
    }),
    db.userAnswer.findMany({ where: { userId: user.id }, orderBy: { createdAt: "asc" } }),
    db.achievement.findMany({ where: { userId: user.id } }),
    db.reviewLog.findMany({ where: { userId: user.id } }),
    db.tutorMessage.findMany({ where: { userId: user.id }, orderBy: { createdAt: "asc" } }),
  ]);

  const payload = {
    exportedAt: new Date().toISOString(),
    format: "skilltree-ai/v1",
    user: {
      name: user.name,
      email: user.email,
      xp: user.xp,
      streak: user.streak,
      createdAt: user.createdAt,
    },
    paths,
    answers,
    achievements,
    reviewLogs,
    tutorMessages,
  };

  return json(payload, {
    headers: {
      "content-disposition": `attachment; filename="skilltree-export-${
        new Date().toISOString().split("T")[0]
      }.json"`,
    },
  });
});

import { apiHandler, json, readJsonBody } from "@/lib/api";
import { requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";
import { checkBadges } from "@/lib/learning/achievements";
import { createLearningPath } from "@/lib/learning/generatePath";
import { checkRateLimit } from "@/lib/rateLimit";
import { createPathSchema } from "@/lib/validation/inputs";

export const POST = apiHandler(async (req) => {
  const user = await requireUserFromRequest(req);
  checkRateLimit(req, "generate");
  const input = createPathSchema.parse(await readJsonBody(req));

  const path = await createLearningPath(user.id, input);
  const newBadges = await checkBadges(db, user.id, { type: "path_created" });

  return json({ ok: true, pathId: path.id, newBadges }, { status: 201 });
});

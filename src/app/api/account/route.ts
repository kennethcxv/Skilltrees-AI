import { apiHandler, json, readJsonBody } from "@/lib/api";
import { requireUserFromRequest } from "@/lib/auth/ownership";
import { db } from "@/lib/db";
import { fromJson, toJson } from "@/lib/db/json";
import { updateProfileSchema } from "@/lib/validation/inputs";
import { z } from "zod";

const prefsSchema = z
  .object({
    dailyGoalMinutes: z.number().optional(),
    defaultLevel: z.string().optional(),
    defaultStyle: z.string().optional(),
  })
  .nullable();

/** Update profile info / learning preferences. */
export const PATCH = apiHandler(async (req) => {
  const user = await requireUserFromRequest(req);
  const input = updateProfileSchema.parse(await readJsonBody(req));

  const currentPrefs = fromJson(user.preferences, prefsSchema, null) ?? {};
  const updated = await db.user.update({
    where: { id: user.id },
    data: {
      ...(input.name ? { name: input.name } : {}),
      ...(input.preferences
        ? { preferences: toJson({ ...currentPrefs, ...input.preferences }) }
        : {}),
    },
  });

  return json({ ok: true, user: { id: updated.id, name: updated.name } });
});

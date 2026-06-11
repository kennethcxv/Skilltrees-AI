import { apiHandler, json } from "@/lib/api";
import { createSession, sessionCookieHeader } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { DEMO_EMAIL, seedDemoUser } from "@/lib/demo/seed";
import { checkRateLimit } from "@/lib/rateLimit";

/**
 * One-click demo: signs the visitor into the seeded demo account
 * (seeding it on the fly if the database is fresh).
 */
export const POST = apiHandler(async (req) => {
  checkRateLimit(req, "auth");
  let user = await db.user.findUnique({ where: { email: DEMO_EMAIL } });
  if (!user) {
    user = await seedDemoUser(db);
  }
  const { token, expiresAt } = await createSession(user.id);
  return json(
    { ok: true, user: { id: user.id, name: user.name, email: user.email } },
    { headers: { "set-cookie": sessionCookieHeader(token, expiresAt) } },
  );
});

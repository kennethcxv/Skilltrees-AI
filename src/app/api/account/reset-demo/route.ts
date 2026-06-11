import { apiHandler, forbidden, json } from "@/lib/api";
import { requireUserFromRequest } from "@/lib/auth/ownership";
import { createSession, sessionCookieHeader } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { seedDemoUser } from "@/lib/demo/seed";

/** Reset the demo account back to its freshly-seeded state. Demo user only. */
export const POST = apiHandler(async (req) => {
  const user = await requireUserFromRequest(req);
  if (!user.isDemo) {
    throw forbidden();
  }
  const fresh = await seedDemoUser(db);
  // Re-seeding replaced the user row (and cascaded sessions) — issue a new session.
  const { token, expiresAt } = await createSession(fresh.id);
  return json(
    { ok: true },
    { headers: { "set-cookie": sessionCookieHeader(token, expiresAt) } },
  );
});

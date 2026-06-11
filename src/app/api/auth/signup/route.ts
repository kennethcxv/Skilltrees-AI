import { apiHandler, badRequest, json, readJsonBody } from "@/lib/api";
import { hashPassword } from "@/lib/auth/password";
import { createSession, sessionCookieHeader } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { checkRateLimit } from "@/lib/rateLimit";
import { signupSchema } from "@/lib/validation/inputs";

export const POST = apiHandler(async (req) => {
  checkRateLimit(req, "auth");
  const input = signupSchema.parse(await readJsonBody(req));

  const existing = await db.user.findUnique({ where: { email: input.email } });
  if (existing) throw badRequest("An account with that email already exists — try signing in.");

  const user = await db.user.create({
    data: {
      email: input.email,
      name: input.name,
      passwordHash: hashPassword(input.password),
    },
  });

  const { token, expiresAt } = await createSession(user.id);
  return json(
    { ok: true, user: { id: user.id, name: user.name, email: user.email } },
    { status: 201, headers: { "set-cookie": sessionCookieHeader(token, expiresAt) } },
  );
});

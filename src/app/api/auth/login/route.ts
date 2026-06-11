import { apiHandler, badRequest, json, readJsonBody } from "@/lib/api";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, sessionCookieHeader } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { checkRateLimit } from "@/lib/rateLimit";
import { loginSchema } from "@/lib/validation/inputs";

export const POST = apiHandler(async (req) => {
  checkRateLimit(req, "auth");
  const input = loginSchema.parse(await readJsonBody(req));

  const user = await db.user.findUnique({ where: { email: input.email } });
  // Uniform error: never reveal whether the email exists.
  if (!user || !verifyPassword(input.password, user.passwordHash)) {
    throw badRequest("Email or password is incorrect.");
  }

  const { token, expiresAt } = await createSession(user.id);
  return json(
    { ok: true, user: { id: user.id, name: user.name, email: user.email } },
    { headers: { "set-cookie": sessionCookieHeader(token, expiresAt) } },
  );
});

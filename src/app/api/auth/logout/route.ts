import { apiHandler, json } from "@/lib/api";
import {
  clearSessionCookieHeader,
  destroySession,
  readCookie,
  SESSION_COOKIE,
} from "@/lib/auth/session";

export const POST = apiHandler(async (req) => {
  const token = readCookie(req, SESSION_COOKIE);
  if (token) await destroySession(token);
  return json({ ok: true }, { headers: { "set-cookie": clearSessionCookieHeader() } });
});

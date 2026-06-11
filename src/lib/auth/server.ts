import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getUserByToken, SESSION_COOKIE } from "@/lib/auth/session";

/** Current user for Server Components (cached per request). */
export const getCurrentUser = cache(async () => {
  const jar = await cookies();
  return getUserByToken(jar.get(SESSION_COOKIE)?.value);
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

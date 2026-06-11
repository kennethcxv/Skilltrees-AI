import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * Password hashing with Node's built-in scrypt — no native deps.
 * Format: scrypt$N$salt(hex)$hash(hex)
 */
const SCRYPT_N = 16384;
const KEY_LEN = 64;

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, KEY_LEN, { N: SCRYPT_N }).toString(
    "hex",
  );
  return `scrypt$${SCRYPT_N}$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length !== 4 || parts[0] !== "scrypt") return false;
  const [, nStr, salt, expectedHex] = parts;
  const N = Number(nStr);
  if (!Number.isFinite(N) || N < 1024) return false;
  try {
    const expected = Buffer.from(expectedHex, "hex");
    const actual = scryptSync(password, salt, expected.length, { N });
    return timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

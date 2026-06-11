import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/** Fresh SQLite database for the integration suite. */
export default function setup() {
  const dbFile = path.join(process.cwd(), "prisma", "test.db");
  if (fs.existsSync(dbFile)) fs.rmSync(dbFile);
  execSync("npx prisma db push", {
    env: { ...process.env, DATABASE_URL: "file:./prisma/test.db" },
    stdio: "pipe",
  });
  return () => {
    if (fs.existsSync(dbFile)) fs.rmSync(dbFile);
  };
}

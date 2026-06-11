import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    globalSetup: ["./tests/globalSetup.ts"],
    env: {
      DATABASE_URL: "file:./prisma/test.db",
      AUTH_SECRET: "test-secret",
      AI_PROVIDER: "mock",
    },
    testTimeout: 30_000,
    sequence: { hooks: "list" },
  },
});

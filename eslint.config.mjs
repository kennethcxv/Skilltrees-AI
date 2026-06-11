import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "src/generated/**", // Prisma client output
  ]),
  {
    rules: {
      // Curly quotes in UI copy hurt more than they help; plain apostrophes
      // in JSX text are intentional throughout the product.
      "react/no-unescaped-entities": "off",
    },
  },
]);

export default eslintConfig;

import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

/**
 * Unit/integration test runner for the pure helpers, hooks and schemas under
 * `src/`. Component tests live in the same tree and get jsdom + Testing
 * Library via `tests/setup.ts`; server actions and backend calls are out of
 * scope (see AGENTS.md — no test runner conventions exist yet, `tests/` is
 * the agreed home).
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    include: [
      "tests/unit/**/*.test.ts",
      "tests/unit/**/*.test.tsx",
      "tests/integration/**/*.test.ts",
      "tests/integration/**/*.test.tsx",
    ],
    setupFiles: ["./tests/setup.ts"],
  },
});

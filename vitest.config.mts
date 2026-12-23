import { defineConfig } from "vitest/config";

// Unit tests of plain modules, such as the exam view's calculator and
// spreadsheet (npm test).
export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
  },
});

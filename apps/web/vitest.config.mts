import { defineConfig } from "vitest/config";

// Unit tests of plain modules, such as the exam view's calculator and
// spreadsheet and the site data collector, and checks of the simulations in simulations/ (npm test).
export default defineConfig({
  test: {
    include: ["src/**/*.test.ts", "simulations/**/*.test.ts"],
    environment: "node",
  },
});

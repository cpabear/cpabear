import { defineConfig } from "vitest/config";

// Unit tests of the site's plain modules, such as the exam view's calculator
// and spreadsheet and the site data collector, and checks of the simulations in
// simulations/ (npm test). The shared code's tests are in packages/core.
export default defineConfig({
  test: {
    include: ["src/**/*.test.ts", "simulations/**/*.test.ts"],
    environment: "node",
  },
});

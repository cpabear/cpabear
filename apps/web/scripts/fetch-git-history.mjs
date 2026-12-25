// Runs before every build (see "build" in package.json). Docusaurus dates each
// chapter ("Last updated on ...") from git history, and a shallow clone, which
// CI services often make, holds only recent commits. This fetches the rest.
// It never fails the build: if the fetch does not work, docusaurus.config.ts
// sees the clone is still shallow and leaves the dates off for this build.

import { execFileSync } from "node:child_process";

function git(args, options = {}) {
  return execFileSync("git", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...options,
  }).trim();
}

try {
  if (git(["rev-parse", "--is-shallow-repository"]) === "true") {
    console.log("[git history] Shallow clone; fetching full history for page dates");
    git(["fetch", "--unshallow", "--quiet"], {
      timeout: 120_000,
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    });
  }
} catch (error) {
  console.warn(
    `[git history] Could not fetch full history, so pages will not show when they were last updated: ${error.message}`,
  );
}

import { execFileSync } from "node:child_process";

// The book's version is the date of the commit it was built from. On main,
// every pull request lands as a new commit (squash, merge, or rebase), and
// GitHub stamps that commit with the merge time, so each production build
// carries the date of the latest merge with no number to bump by hand.
//
// Workers Builds sets WORKERS_CI_COMMIT_SHA to the commit being built. Local
// builds use HEAD. If git is not available, the build date stands in.
//
// Dates are in UTC, so a merge late in the evening in the Americas shows the
// next day's date.

export type BookVersion = {
  /** The commit date, YYYY-MM-DD (UTC) */
  date: string;
  /** The same date for readers, such as "December 4, 2026" */
  label: string;
  /** The full commit SHA, or null when git is not available */
  commit: string | null;
};

function git(args: string[]): string | null {
  try {
    const output = execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return output || null;
  } catch {
    return null;
  }
}

export function getBookVersion(): BookVersion {
  const commit =
    process.env.WORKERS_CI_COMMIT_SHA || git(["rev-parse", "HEAD"]) || null;
  const committed = commit && git(["log", "-1", "--format=%cI", commit]);
  const when = committed ? new Date(committed) : new Date();
  return {
    date: when.toISOString().slice(0, 10),
    label: new Intl.DateTimeFormat("en-US", {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(when),
    commit,
  };
}

// Each chapter's "Last updated" date comes from git history. A shallow clone
// holds only recent commits, so every older page would show the date of the
// oldest commit in the clone. scripts/fetch-git-history.mjs fetches the rest
// before a build; if it could not, the dates are left off rather than shown
// wrong.
export function hasFullGitHistory(): boolean {
  return git(["rev-parse", "--is-shallow-repository"]) === "false";
}

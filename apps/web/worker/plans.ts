import type { Env } from "./env";

// Roles and membership plans.
//
// Every reader has a role and a plan, both columns on better-auth's user
// table (migrations/0001_auth.sql) that only the server sets:
//
// - role: "user" or "admin". better-auth's admin plugin (worker/auth.ts)
//   reads it, so an admin can later list readers, change roles, and ban
//   accounts through its endpoints. A reader whose verified email is in the
//   ADMIN_EMAILS secret is made an admin when they sign in.
// - plan: the reader's membership. Everyone is on "free" for now. A paid
//   plan is a new entry in PLANS, set on the reader's row when they pay.
//
// Admins have no daily limit.

export const ROLES = ["user", "admin"] as const;
export type Role = (typeof ROLES)[number];

type PlanSpec = {
  /** The plan's name as readers see it. */
  name: string;
  /** Ask AI questions per UTC day, or null for no limit. */
  dailyQuestions: (env: Env) => number | null;
};

export const PLANS = {
  free: { name: "Free", dailyQuestions: (env) => parseLimit(env.AI_DAILY_LIMIT) },
  // A paid plan, when there is one:
  // pro: { name: "Pro", dailyQuestions: (env) => parseLimit(env.AI_DAILY_LIMIT_PRO) },
} satisfies Record<string, PlanSpec>;

export type PlanId = keyof typeof PLANS;
export const DEFAULT_PLAN: PlanId = "free";

/** What the limit and the role checks need to know about a reader. */
export type Member = {
  id: string;
  email: string;
  emailVerified: boolean;
  role: string | null;
  plan: string | null;
};

function parseLimit(value: string | undefined): number {
  const limit = Number.parseInt(value ?? "", 10);
  return Number.isFinite(limit) && limit >= 0 ? limit : 0;
}

/** The comma-separated ADMIN_EMAILS secret, in lowercase. */
export function adminEmails(env: Env): string[] {
  return (env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * An admin by role, or by a verified email in ADMIN_EMAILS. The email must
 * be verified: otherwise anyone could sign up with an admin's address.
 */
export function isAdmin(member: Member, env: Env): boolean {
  if (member.role === "admin") return true;
  return (
    member.emailVerified && adminEmails(env).includes(member.email.toLowerCase())
  );
}

export function planOf(member: Member | null): PlanId {
  const plan = member?.plan;
  return plan && plan in PLANS ? (plan as PlanId) : DEFAULT_PLAN;
}

/** Questions the reader may ask today, or null for no limit. Signed out,
 *  this is the free plan's limit, which the sign-in view quotes. */
export function questionLimit(member: Member | null, env: Env): number | null {
  if (member && isAdmin(member, env)) return null;
  return PLANS[planOf(member)].dailyQuestions(env);
}

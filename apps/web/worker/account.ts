import type { AccountInfo, SignInMethod } from "../src/components/Dashboard/protocol";
import { configuredProviders, currentUser, FRESH_AGE, signInReady } from "./auth";
import { emailConfigured } from "./email";
import type { Env } from "./env";
import { historySummary } from "./history";
import { apiError, json } from "./http";
import { isAdmin, planOf, PLANS, questionLimit } from "./plans";
import { utcDay } from "./usage";

// GET /api/account: what the account page (/account) shows about the
// signed-in reader: their plan, whether their email is verified, the ways
// they sign in, their Ask AI questions, their reading history, and whether
// they can delete the account without signing in again. Changes go through
// better-auth's own routes under /api/auth/ (linking and unlinking Google
// and GitHub, deleting the account).

const METHODS: readonly string[] = ["google", "github", "credential"];

export async function handleAccount(request: Request, env: Env): Promise<Response> {
  if (!signInReady(request, env)) {
    return apiError(503, "unavailable", "Sign-in is not set up yet.");
  }
  // Read from D1 rather than the session cookie, so a change shows at once.
  const user = await currentUser(request, env, { fresh: true });
  if (!user) return apiError(401, "signin", "Sign in to see your account.");

  const [methods, usage, impersonator] = await env.DB.batch([
    env.DB.prepare(
      `select "providerId", "createdAt" from "account"
       where "userId" = ?1 order by "createdAt"`,
    ).bind(user.id),
    env.DB.prepare(
      `select coalesce(sum(case when "day" = ?2 then "questions" end), 0) as "today",
              coalesce(sum("questions"), 0) as "total"
       from "ai_usage" where "user_id" = ?1`,
    ).bind(user.id, utcDay()),
    env.DB.prepare(`select "name", "email" from "user" where "id" = ?1`).bind(
      user.impersonatedBy ?? "",
    ),
  ]);
  const history = await historySummary(env, user.id);
  const counts = usage.results[0] as { today: number; total: number } | undefined;
  const admin = impersonator.results[0] as { name: string; email: string } | undefined;
  const plan = planOf(user);

  const body: AccountInfo = {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: user.image,
      plan,
      planName: PLANS[plan].name,
      role: user.role ?? "user",
      admin: isAdmin(user, env),
      createdAt: user.createdAt.toISOString(),
    },
    methods: (methods.results as { providerId: string; createdAt: string }[])
      .filter((row) => METHODS.includes(row.providerId))
      .map((row) => ({
        method: row.providerId as SignInMethod,
        connectedAt: new Date(row.createdAt).toISOString(),
      })),
    providers: configuredProviders(env),
    password: emailConfigured(env),
    freshSession: Date.now() - user.sessionCreatedAt < FRESH_AGE * 1000,
    impersonatedBy: user.impersonatedBy && admin ? admin : null,
    askAi: {
      today: counts?.today ?? 0,
      limit: questionLimit(user, env),
      total: counts?.total ?? 0,
    },
    history,
  };
  return json(body);
}

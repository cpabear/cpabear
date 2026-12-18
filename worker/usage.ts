import type { Usage } from "../src/components/AskAI/protocol";
import type { Env } from "./env";

// Each signed-in reader may ask a number of questions per UTC day, set by
// their plan (worker/plans.ts); admins have no limit. A question counts when
// the API accepts it; one the model cannot answer (an error before any text,
// or a refusal) is given back. Questions are counted even with no limit, so
// the table shows how much Ask AI is used.

export function utcDay(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

function nextMidnight(now = new Date()): string {
  const next = new Date(now);
  next.setUTCHours(24, 0, 0, 0);
  return next.toISOString();
}

function usageOf(limit: number | null, used: number): Usage {
  return { limit, used, resetsAt: nextMidnight() };
}

export async function readUsage(
  env: Env,
  userId: string,
  limit: number | null,
): Promise<Usage> {
  const row = await env.DB.prepare(
    `select "questions" from "ai_usage" where "user_id" = ?1 and "day" = ?2`,
  )
    .bind(userId, utcDay())
    .first<{ questions: number }>();
  return usageOf(limit, row?.questions ?? 0);
}

/**
 * Counts one question against today's limit (null for none), in a single
 * statement so two questions sent at once cannot both take the last one.
 * Returns the usage after counting, and whether the question was allowed.
 */
export async function takeQuestion(
  env: Env,
  userId: string,
  limit: number | null,
): Promise<{ allowed: boolean; usage: Usage; day: string }> {
  const day = utcDay();
  if (limit === 0) return { allowed: false, usage: usageOf(limit, 0), day };
  const row = await env.DB.prepare(
    `insert into "ai_usage" ("user_id", "day", "questions") values (?1, ?2, 1)
     on conflict ("user_id", "day") do update set "questions" = "questions" + 1
     where ?3 is null or "questions" < ?3
     returning "questions"`,
  )
    .bind(userId, day, limit)
    .first<{ questions: number }>();
  if (row) return { allowed: true, usage: usageOf(limit, row.questions), day };
  return { allowed: false, usage: usageOf(limit, limit ?? 0), day };
}

/** Gives back a question counted on `day`. */
export async function refundQuestion(
  env: Env,
  userId: string,
  day: string,
): Promise<void> {
  await env.DB.prepare(
    `update "ai_usage" set "questions" = "questions" - 1
     where "user_id" = ?1 and "day" = ?2 and "questions" > 0`,
  )
    .bind(userId, day)
    .run();
}

import type { ApiError } from "../src/components/AskAI/protocol";
import type { Env } from "./env";

const NO_STORE = { "cache-control": "no-store" };

export function json(body: unknown, status = 200): Response {
  return Response.json(body, { status, headers: NO_STORE });
}

export function apiError(
  status: number,
  code: ApiError["code"],
  message: string,
  extra: Partial<ApiError> = {},
): Response {
  const body: ApiError = { code, message, ...extra };
  return json(body, status);
}

/** The hosts in AUTH_HOSTS, as patterns where `*` matches any run of
 *  characters other than a dot. */
export function hostPatterns(env: Env): string[] {
  return env.AUTH_HOSTS.split(",")
    .map((host) => host.trim())
    .filter(Boolean);
}

function matchesHost(host: string, pattern: string): boolean {
  const regex = new RegExp(
    `^${pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^.]+")}$`,
    "i",
  );
  return regex.test(host);
}

/** Whether the request came to one of the hosts in AUTH_HOSTS. Sign-in
 *  builds its links from the request's host, so Ask AI works only there. */
export function onOwnHost(request: Request, env: Env): boolean {
  const { host } = new URL(request.url);
  return hostPatterns(env).some((pattern) => matchesHost(host, pattern));
}

/**
 * Whether a request that changes something comes from the book's own pages.
 * Browsers send Origin on every POST, so a request without one, or from
 * another site, is refused. (The session cookie is SameSite=Lax, so another
 * site's requests carry no session anyway; this is a second lock.)
 */
export function fromOwnSite(request: Request, env: Env): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  let host: string;
  try {
    host = new URL(origin).host;
  } catch {
    return false;
  }
  if (host === new URL(request.url).host) return true;
  return hostPatterns(env).some((pattern) => matchesHost(host, pattern));
}

/** The request's JSON body, or null if it has none or is not JSON. */
export async function readJson<T>(request: Request): Promise<T | null> {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return null;
  }
  try {
    return (await request.json()) as T;
  } catch {
    return null;
  }
}

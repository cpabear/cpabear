import { API, type Status } from "@site/src/components/AskAI/protocol";

// Calls to better-auth's routes under /api/auth/ for the sign-in pages, with
// plain fetch: the pages need only a handful of them.

export type AuthError = { code: string | null; message: string; status: number };
export type AuthResult<T> = { data: T; error: null } | { data: null; error: AuthError };

const OFFLINE = "Could not reach the server. Check your connection and try again.";

export async function authPost<T = Record<string, unknown>>(
  path: string,
  body: unknown,
): Promise<AuthResult<T>> {
  try {
    const response = await fetch(`/api/auth${path}`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await response.json().catch(() => null)) as
      | (T & { code?: string; message?: string })
      | null;
    if (!response.ok) {
      const message =
        response.status === 429
          ? "Too many tries. Wait a minute, then try again."
          : (json?.message ?? "Something went wrong. Try again.");
      return {
        data: null,
        error: { code: json?.code ?? null, message, status: response.status },
      };
    }
    return { data: (json ?? {}) as T, error: null };
  } catch {
    return { data: null, error: { code: null, message: OFFLINE, status: 0 } };
  }
}

/** What sign-in offers on this site, and whether the reader is signed in.
 *  Null when the API is not running. */
export async function fetchStatus(): Promise<Status | null> {
  try {
    const response = await fetch(API.status, {
      credentials: "same-origin",
      headers: { accept: "application/json" },
    });
    return response.ok ? ((await response.json()) as Status) : null;
  } catch {
    return null;
  }
}

export const AUTH_PAGES = ["/sign-in", "/sign-up", "/forgot-password", "/reset-password"];

/** The page to return to after signing in: `?next=` when it is a path on
 *  this site and not another sign-in page, else the home page. */
export function nextPath(): string {
  const next = new URLSearchParams(window.location.search).get("next");
  if (
    next &&
    next.startsWith("/") &&
    !next.startsWith("//") &&
    !next.startsWith("/\\") &&
    !AUTH_PAGES.some((page) => next === page || next.startsWith(`${page}?`) || next.startsWith(`${page}/`))
  ) {
    return next;
  }
  return "/";
}

/** The same query string, for links between the sign-in pages, so `next`
 *  goes along. */
export function withNext(path: string): string {
  const next = new URLSearchParams(window.location.search).get("next");
  return next ? `${path}?next=${encodeURIComponent(next)}` : path;
}

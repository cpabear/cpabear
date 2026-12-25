import { authPost, type AuthResult } from "@site/src/components/Auth/api";

// Requests from the account and admin pages: the book's own endpoints
// (worker/account.ts, worker/history.ts, worker/admin.ts) and better-auth's
// routes under /api/auth/.

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string; code?: string | null };

const OFFLINE = "Could not reach the server. Check your connection and try again.";

export async function request<T>(
  url: string,
  init: { method?: string; body?: unknown } = {},
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(url, {
      method: init.method ?? "GET",
      credentials: "same-origin",
      headers:
        init.body === undefined
          ? { accept: "application/json" }
          : { accept: "application/json", "content-type": "application/json" },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    });
    if (response.status === 204) return { ok: true, data: null as T };
    const json = (await response.json().catch(() => null)) as
      | (T & { message?: string })
      | null;
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        message: json?.message ?? "Something went wrong. Try again.",
      };
    }
    return { ok: true, data: json as T };
  } catch {
    return { ok: false, status: 0, message: OFFLINE };
  }
}

/** A better-auth route, with its error as one message. */
export async function auth<T = Record<string, unknown>>(
  path: string,
  body: unknown = {},
): Promise<ApiResult<T>> {
  const result: AuthResult<T> = await authPost<T>(path, body);
  if (result.error) {
    return {
      ok: false,
      status: result.error.status,
      message: result.error.message,
      code: result.error.code,
    };
  }
  return { ok: true, data: result.data };
}

/** Leaves an admin's impersonation and goes back to the admin pages. */
export async function stopImpersonating(): Promise<ApiResult<unknown>> {
  const result = await auth("/admin/stop-impersonating");
  if (result.ok) window.location.assign("/admin");
  return result;
}

/** Becomes `userId` in this browser, then opens their account page. Admins
 *  cannot be impersonated. */
export async function impersonate(userId: string): Promise<ApiResult<unknown>> {
  const result = await auth("/admin/impersonate-user", { userId });
  if (result.ok) window.location.assign("/account");
  return result;
}

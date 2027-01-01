import { API, type Status } from "@cpabear/core/ask-ai/protocol";
import { DASHBOARD_API } from "@cpabear/core/account/protocol";
import { STUDY_API } from "@cpabear/core/account/study";
import { SITE_DATA_API } from "@cpabear/core/site-data/protocol";
import { handleAccount } from "./account";
import { handleAdminHistory, handleAdminUsage, handleAdminUsers } from "./admin";
import { handleAdminStudy } from "./adminStudy";
import { configuredProviders, currentUser, getAuth, signInReady } from "./auth";
import { handleChat, isAvailable } from "./chat";
import { emailConfigured } from "./email";
import type { Env } from "./env";
import { handleFeedback } from "./feedback";
import { handleHistory } from "./history";
import { apiError, json, onOwnHost } from "./http";
import { isAdmin, planOf, questionLimit } from "./plans";
import { handleSiteData } from "./siteData";
import { handleAdminTraffic } from "./traffic";
import { readUsage } from "./usage";
import { handleVideos } from "./videos";

// The book's Worker. Static assets serve every page; wrangler.jsonc sends
// only /api/* here (run_worker_first), for Ask AI, readers' accounts, and data
// about how people use the site:
//
//   /api/auth/*           sign-in with Google, Apple, GitHub, or an email
//                         and password (better-auth), and its admin routes
//   /api/ask-ai/status    whether Ask AI is set up, the reader, and their
//                         questions left today
//   /api/ask-ai/chat      ask a question; the answer streams back
//   /api/ask-ai/feedback  rate an answer
//   /api/account          the account page (worker/account.ts)
//   /api/history          the reader's reading and practice history
//                         (worker/history.ts)
//   /api/admin/*          the admin pages' readers, history, and Ask AI usage
//                         (worker/admin.ts), and what readers ask and how they
//                         answer the practice questions (worker/adminStudy.ts),
//                         and how many people come to the site
//                         (worker/traffic.ts)
//   /api/admin/videos/*   the videos' review page, and /api/videos/*, where
//                         the workflow that renders them uploads them
//                         (worker/videos.ts)
//   /api/site-data        how people use the site, and what they allow
//                         (worker/siteData.ts)
//
// See "Ask AI", "Accounts", and "Site data" in AGENTS.md for the setup.

async function handleStatus(request: Request, env: Env): Promise<Response> {
  const available = isAvailable(request, env);
  // The reader is named whenever sign-in works, even while Ask AI itself is
  // not set up, so the navbar can show their account.
  const user = signInReady(request, env) ? await currentUser(request, env) : null;
  const status: Status = {
    available,
    providers: available ? configuredProviders(env) : [],
    email: available && emailConfigured(env),
    limit: questionLimit(null, env) ?? 0,
    user: user
      ? {
          name: user.name,
          email: user.email,
          image: user.image,
          plan: planOf(user),
          admin: isAdmin(user, env),
          impersonating: user.impersonatedBy !== null,
        }
      : null,
    usage: user ? await readUsage(env, user.id, questionLimit(user, env)) : null,
  };
  return json(status);
}

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const { pathname } = new URL(request.url);
    try {
      if (pathname.startsWith("/api/auth/")) {
        if (!env.BETTER_AUTH_SECRET || !onOwnHost(request, env)) {
          return apiError(503, "unavailable", "Sign-in is not set up yet.");
        }
        return await getAuth(env).handler(request);
      }
      if (pathname === API.status && request.method === "GET") {
        return await handleStatus(request, env);
      }
      if (pathname === API.chat && request.method === "POST") {
        return await handleChat(request, env, ctx);
      }
      if (pathname === API.feedback && request.method === "POST") {
        return await handleFeedback(request, env);
      }
      if (pathname === DASHBOARD_API.account && request.method === "GET") {
        return await handleAccount(request, env);
      }
      if (pathname === DASHBOARD_API.adminUsers && request.method === "GET") {
        return await handleAdminUsers(request, env);
      }
      if (pathname === DASHBOARD_API.adminHistory && request.method === "GET") {
        return await handleAdminHistory(request, env);
      }
      if (pathname === DASHBOARD_API.adminUsage && request.method === "GET") {
        return await handleAdminUsage(request, env);
      }
      if (pathname === DASHBOARD_API.adminTraffic && request.method === "GET") {
        return await handleAdminTraffic(request, env);
      }
      if (
        (Object.values(STUDY_API) as string[]).includes(pathname) &&
        request.method === "GET"
      ) {
        return await handleAdminStudy(request, env, pathname);
      }
      if (pathname.startsWith("/api/admin/videos") || pathname.startsWith("/api/videos/")) {
        return await handleVideos(request, env, pathname);
      }
      if (pathname === DASHBOARD_API.history || pathname === DASHBOARD_API.historySettings) {
        if (!signInReady(request, env)) {
          return apiError(503, "unavailable", "Sign-in is not set up yet.");
        }
        return await handleHistory(request, env, pathname);
      }
      if (pathname === SITE_DATA_API.data || pathname === SITE_DATA_API.choice) {
        return await handleSiteData(request, env, pathname);
      }
      return apiError(404, "not-found", "Not found.");
    } catch (error) {
      console.error("Ask AI: request failed", error);
      return apiError(500, "server", "Something went wrong. Try again.");
    }
  },
} satisfies ExportedHandler<Env>;

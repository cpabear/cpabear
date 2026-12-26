import { betterAuth, type BetterAuthOptions } from "better-auth";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { admin, oAuthProxy } from "better-auth/plugins";
import { waitUntil } from "cloudflare:workers";
import { PROVIDERS, type Provider } from "@cpabear/core/ask-ai/protocol";
import { appleKeys, appleOptions } from "./apple";
import {
  emailConfigured,
  resetPasswordMessage,
  sendEmail,
  verifyEmailMessage,
} from "./email";
import type { Env } from "./env";
import { hostPatterns, onOwnHost } from "./http";
import { adminEmails, DEFAULT_PLAN, type Member } from "./plans";

// Sign-in with better-auth, stored in D1. Readers sign in with Google,
// Apple, GitHub, or an email and password on the sign-in pages
// (src/pages/sign-in and its siblings), which call better-auth's routes under
// /api/auth/ on the same domain, so the session is a first-party cookie.
//
// A password account needs a verified email: better-auth sends a link when
// the reader signs up (worker/email.ts), and they can sign in once they
// follow it. So email and password sign-in is on only when email can go out.
//
// Each OAuth app needs its callback URL registered:
//   https://cpabear.com/api/auth/callback/google
//   https://cpabear.com/api/auth/callback/github
//   https://cpabear.com/api/auth/callback/apple
// and, for local development, the same paths on http://localhost:3030, except
// Apple's, which allows no localhost.
//
// Previews sign in with these through the production site, so their
// workers.dev addresses need no callback of their own (better-auth's OAuth
// proxy). A preview sends the reader to the provider with production's
// callback; production finishes the sign-in with the provider
// and sends the reader's profile back to the preview, encrypted with
// OAUTH_PROXY_SECRET; the preview signs the reader in on its own address.
// So previews use production's client IDs and secrets, and the proxy is on
// only where OAUTH_PROXY_SECRET is set, to the same value in production and
// in previews. Production needs it too, for the middle step.

/** How recent a session must be, in seconds, to delete the account
 *  without entering a password: a reader whose last sign-in was longer ago
 *  signs in again first (worker/account.ts tells the account page which). */
export const FRESH_AGE = 60 * 60 * 24;

/** better-auth routes that change the signed-in account. An admin browsing
 *  as a reader (impersonating them) may look, but not change these. */
const ACCOUNT_CHANGES = new Set([
  "/delete-user",
  "/link-social",
  "/unlink-account",
  "/update-user",
  "/change-email",
  "/change-password",
]);

/** Whether sign-in can work on this request: the auth secret is set and
 *  the request came to the site's own host. */
export function signInReady(request: Request, env: Env): boolean {
  return Boolean(env.BETTER_AUTH_SECRET) && onOwnHost(request, env);
}

/** The providers whose client ID and secret are set, in the order the site
 *  offers them. */
export function configuredProviders(env: Env): Provider[] {
  const ready: Record<Provider, boolean> = {
    google: Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
    apple: appleKeys(env) !== null,
    github: Boolean(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET),
  };
  return PROVIDERS.filter((provider) => ready[provider]);
}

function createAuth(env: Env) {
  const socialProviders: BetterAuthOptions["socialProviders"] = {};
  if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) {
    socialProviders.google = {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      // Always show Google's account chooser, so a reader with several
      // Google accounts picks one.
      prompt: "select_account",
    };
  }
  if (env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET) {
    socialProviders.github = {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    };
  }
  const apple = appleKeys(env);
  if (apple) socialProviders.apple = () => appleOptions(apple);

  return betterAuth({
    appName: "CPA Bear Book",
    // better-auth talks to D1 directly through its built-in Kysely dialect.
    database: env.DB,
    secret: env.BETTER_AUTH_SECRET,
    // The site is served at one production host, and previews at
    // workers.dev hosts; the base URL is whichever of them the request came
    // to.
    baseURL: { allowedHosts: hostPatterns(env), protocol: "auto" },
    basePath: "/api/auth",
    socialProviders,
    // Apple sends the reader back with a form posted from its own site, which
    // better-auth would refuse as another site's request.
    trustedOrigins: ["https://appleid.apple.com"],
    account: {
      accountLinking: {
        // A signed-in reader may connect an account that uses another email.
        // With Apple's Hide My Email, it always does.
        allowDifferentEmails: true,
      },
    },
    emailAndPassword: {
      enabled: emailConfigured(env),
      requireEmailVerification: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      // A reset signs the account out everywhere.
      revokeSessionsOnPasswordReset: true,
      resetPasswordTokenExpiresIn: 60 * 60,
      sendResetPassword: async ({ user, url }) => {
        await sendEmail(env, user.email, resetPasswordMessage(url), url);
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      // Signing in before verifying sends a fresh link.
      sendOnSignIn: true,
      autoSignInAfterVerification: true,
      expiresIn: 60 * 60 * 24,
      sendVerificationEmail: async ({ user, url }) => {
        await sendEmail(env, user.email, verifyEmailMessage(url), url);
      },
    },
    // A failed sign-in with a provider lands on the sign-in page, which
    // explains the error code it is given.
    onAPIError: { errorURL: "/sign-in" },
    // Limit attempts per visitor address, counted in D1 so the limits hold
    // across the Worker's instances. Sign-in, sign-up, and the requests
    // that send email get tighter limits.
    rateLimit: {
      enabled: true,
      storage: "database",
      window: 60,
      max: 60,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
        "/sign-up/email": { window: 60, max: 3 },
        "/request-password-reset": { window: 300, max: 3 },
        "/send-verification-email": { window: 300, max: 3 },
        "/reset-password": { window: 60, max: 5 },
      },
    },
    user: {
      additionalFields: {
        // The membership plan (worker/plans.ts). Readers cannot set it.
        plan: {
          type: "string",
          required: false,
          defaultValue: DEFAULT_PLAN,
          input: false,
        },
      },
      // Readers delete their own account on the account page
      // (src/components/Dashboard/AccountPage.tsx). better-auth asks for the
      // password, or else a session younger than FRESH_AGE, so a reader whose
      // last sign-in is older signs in again first. Everything the book keeps
      // about a reader (their sign-in methods, sessions, chats, ratings,
      // question counts, and reading history) references the user row with
      // "on delete cascade", so it goes with it.
      deleteUser: { enabled: true },
    },
    plugins: [
      // Roles ("user" or "admin") and bans, with endpoints under
      // /api/auth/admin/ that only admins may call.
      // Impersonation (an admin browsing as a reader, from the admin pages)
      // lasts an hour, and admins cannot be impersonated.
      admin({
        defaultRole: "user",
        adminRoles: ["admin"],
        bannedUserMessage: "This account has been suspended.",
      }),
      // Sign-in with the providers on previews, through production (see the
      // top of this file). A request to OAUTH_PROXY_URL itself is never
      // proxied, so production signs readers in directly.
      ...(env.OAUTH_PROXY_SECRET && env.OAUTH_PROXY_URL
        ? [
            oAuthProxy({
              productionURL: env.OAUTH_PROXY_URL,
              secret: env.OAUTH_PROXY_SECRET,
            }),
          ]
        : []),
    ],
    hooks: {
      // An admin impersonating a reader browses as them but cannot change
      // or delete their account.
      before: createAuthMiddleware(async (ctx) => {
        if (!ACCOUNT_CHANGES.has(ctx.path)) return;
        const session = await getSessionFromCtx(ctx);
        if (session?.session.impersonatedBy) {
          throw new APIError("FORBIDDEN", {
            code: "IMPERSONATING",
            message: "Stop impersonating to change this account.",
          });
        }
      }),
    },
    databaseHooks: {
      session: {
        create: {
          // Make a reader listed in ADMIN_EMAILS an admin when they sign in,
          // once their email is verified. Taking an address off the list
          // does not demote anyone: change their role instead.
          before: async (session) => {
            await promoteListedAdmin(env, session.userId);
          },
        },
      },
    },
    session: {
      // Keep sessions for 30 days, and refresh them once a day of use.
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
      freshAge: FRESH_AGE,
      // Check most requests against a signed cookie instead of D1.
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    advanced: {
      // Workers send the visitor's address in cf-connecting-ip, not
      // x-forwarded-for.
      ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
      backgroundTasks: { handler: waitUntil },
    },
    telemetry: { enabled: false },
  });
}

export type Auth = ReturnType<typeof createAuth>;

// One instance per isolate: the bindings object stays the same between
// requests, and better-auth sets itself up lazily.
const instances = new WeakMap<Env, Auth>();

export function getAuth(env: Env): Auth {
  let auth = instances.get(env);
  if (!auth) {
    auth = createAuth(env);
    instances.set(env, auth);
  }
  return auth;
}

async function promoteListedAdmin(env: Env, userId: string): Promise<void> {
  const emails = adminEmails(env);
  if (emails.length === 0) return;
  await env.DB.prepare(
    `update "user" set "role" = 'admin'
     where "id" = ?1 and "role" <> 'admin' and "emailVerified" = 1
       and lower("email") in (select value from json_each(?2))`,
  )
    .bind(userId, JSON.stringify(emails))
    .run();
}

export type SessionUser = Member & {
  name: string;
  image: string | null;
  createdAt: Date;
  /** The admin's user ID, while an admin impersonates this reader. */
  impersonatedBy: string | null;
  /** When the session began, in milliseconds since the epoch. */
  sessionCreatedAt: number;
};

/**
 * The signed-in reader, or null. Most requests read the session from its
 * signed cookie, which can trail a change by up to five minutes (a ban, a
 * new role); `fresh` reads it from D1, for the account and admin pages.
 */
export async function currentUser(
  request: Request,
  env: Env,
  { fresh = false }: { fresh?: boolean } = {},
): Promise<SessionUser | null> {
  if (!env.BETTER_AUTH_SECRET) return null;
  const session = await getAuth(env).api.getSession({
    headers: request.headers,
    query: fresh ? { disableCookieCache: true } : undefined,
  });
  if (!session) return null;
  const { id, name, email, emailVerified, image, role, plan, createdAt } =
    session.user;
  return {
    id,
    name,
    email,
    emailVerified,
    image: image ?? null,
    role: role ?? null,
    plan: plan ?? null,
    createdAt: new Date(createdAt),
    impersonatedBy: session.session.impersonatedBy ?? null,
    sessionCreatedAt: new Date(session.session.createdAt).getTime(),
  };
}

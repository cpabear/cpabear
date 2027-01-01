/** The Worker's bindings, from wrangler.jsonc, and its secrets. */
export interface Env {
  /** The static build of the book. */
  ASSETS: Fetcher;
  DB: D1Database;
  /** The videos on their review page (worker/videos.ts). The bucket is
   *  private: only this Worker reads it. */
  VIDEOS?: R2Bucket;

  /** The Claude model that answers, such as "claude-haiku-5-5". */
  AI_MODEL: string;
  /** Questions a reader on the free plan may ask per day (UTC). */
  AI_DAILY_LIMIT: string;
  /** Comma-separated hosts that sign-in accepts as the site's own address,
   *  such as "cpabear.com" or "*.*.workers.dev". */
  AUTH_HOSTS: string;
  /** The production site, such as "https://cpabear.com", which finishes
   *  sign-ins with the providers started on previews (worker/auth.ts). */
  OAUTH_PROXY_URL?: string;

  /** "on" keeps data about how people use the site (worker/siteData.ts).
   *  Production only: previews share its database. */
  SITE_DATA?: string;
  /** The rate limit on that data, by address (ratelimits in
   *  wrangler.jsonc). */
  SITE_DATA_LIMIT?: RateLimit;

  /** Where Cloudflare Web Analytics keeps the site's numbers, for
   *  /admin/traffic (worker/traffic.ts): the account's ID, and the tag of the
   *  site in Web Analytics. */
  ANALYTICS_ACCOUNT?: string;
  ANALYTICS_SITE?: string;

  // Secrets. Ask AI reports itself unavailable until the API key, the auth
  // secret, and at least one sign-in provider are set.
  ANTHROPIC_API_KEY?: string;
  /** A random string of at least 32 characters that signs sessions. */
  BETTER_AUTH_SECRET?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
  /** Sign in with Apple, which is on once all four are set (worker/apple.ts).
   *  The client ID is the Services ID, and the private key is the whole text
   *  of the .p8 file. */
  APPLE_CLIENT_ID?: string;
  APPLE_TEAM_ID?: string;
  APPLE_KEY_ID?: string;
  APPLE_PRIVATE_KEY?: string;
  /** Comma-separated emails of the book's admins, who have no daily limit.
   *  A secret rather than a var, so the addresses stay out of the repo. */
  ADMIN_EMAILS?: string;
  /** A random string of at least 32 characters, the same in production and
   *  in previews, that encrypts sign-ins passed between them. Unset, previews
   *  sign in with the providers directly. */
  OAUTH_PROXY_SECRET?: string;
  /** A Cloudflare API token that may read the account's analytics and nothing
   *  else. Unset, /admin/traffic says how to make one. */
  CLOUDFLARE_ANALYTICS_TOKEN?: string;

  /** Cloudflare Email Service, for verification and password reset emails
   *  (send_email in wrangler.jsonc, and worker/email.ts). */
  EMAIL?: SendEmail;
  /** The sender, on the domain onboarded to Email Service, such as
   *  "CPA Bear Book <no-reply@cpabear.com>". */
  EMAIL_FROM?: string;

  /** For local testing only: another address for the Claude API, such as a
   *  mock server. Leave it unset in production. */
  ANTHROPIC_BASE_URL?: string;
  /** The same for Cloudflare's API, which /admin/traffic reads. */
  CLOUDFLARE_API_BASE_URL?: string;
  /** For local testing only: "1" prints each email's link to the console
   *  instead of sending it. */
  EMAIL_LOG?: string;
  /** For local testing only: the country to take the reader to be in, such as
   *  "DE", in place of the one Cloudflare gives. */
  SITE_DATA_COUNTRY?: string;
}

import type { AppleOptions } from "better-auth/social-providers";
import { importPKCS8, SignJWT } from "jose";
import type { Env } from "./env";

// Sign in with Apple, for worker/auth.ts. Apple takes a signed token in
// place of a fixed client secret, good for six months at most, so the Worker
// signs its own with the key from Apple's developer portal and there is
// nothing to renew.
//
// Each isolate signs one when it first sets up sign-in, and no isolate lives
// anywhere near as long as the token.

const APPLE = "https://appleid.apple.com";
/** How long a client secret lasts, in seconds. Apple refuses one that
 *  lasts more than 15,777,000 (about 182 days). */
const SECRET_AGE = 60 * 60 * 24 * 180;

type AppleKeys = {
  clientId: string;
  teamId: string;
  keyId: string;
  privateKey: string;
};

/** The secrets for Sign in with Apple, or null unless all four are set. */
export function appleKeys(env: Env): AppleKeys | null {
  const {
    APPLE_CLIENT_ID: clientId,
    APPLE_TEAM_ID: teamId,
    APPLE_KEY_ID: keyId,
    APPLE_PRIVATE_KEY: privateKey,
  } = env;
  return clientId && teamId && keyId && privateKey
    ? { clientId, teamId, keyId, privateKey }
    : null;
}

async function clientSecret({ clientId, teamId, keyId, privateKey }: AppleKeys): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT()
    .setProtectedHeader({ alg: "ES256", kid: keyId })
    .setIssuer(teamId)
    .setSubject(clientId)
    .setAudience(APPLE)
    .setIssuedAt(now)
    .setExpirationTime(now + SECRET_AGE)
    .sign(await importPKCS8(privateKey, "ES256"));
}

/** better-auth's options for Apple. */
export async function appleOptions(keys: AppleKeys): Promise<AppleOptions & { enabled?: boolean }> {
  try {
    return {
      clientId: keys.clientId,
      clientSecret: await clientSecret(keys),
      // Apple sends the reader's name only the first time they allow it, so
      // someone who deletes their account and comes back has none. Name them
      // as a sign-up by email does.
      mapProfileToUser: ({ name, email }) => ({ name: name || email?.split("@")[0] || "" }),
    };
  } catch (error) {
    // better-auth sets up every provider before it answers anything, so an
    // error here would stop all sign-ins and sessions, not only Apple's.
    console.error("Sign in with Apple is off: APPLE_PRIVATE_KEY could not be used.", error);
    return { clientId: keys.clientId, enabled: false };
  }
}

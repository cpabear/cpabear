import type { Env } from "./env";

// Email for sign-in: verifying a new address and resetting a password. It
// goes out through Cloudflare Email Service, from the EMAIL binding
// (send_email in wrangler.jsonc), so there is no API key to keep.
//
// Setup: onboard cpabear.com in the Cloudflare dashboard (Compute, Email
// Service, Email Sending), which adds its DNS records, and keep EMAIL_FROM in
// wrangler.jsonc on that domain. Sending to any address needs the Workers
// Paid plan. For local development, EMAIL_LOG=1 in .dev.vars prints each
// email's link to the wrangler console instead of sending it.

const DEFAULT_FROM = "CPA Bear Book <no-reply@cpabear.com>";

/** The book's link color in light mode, which passes 4.5:1 on white. */
const LINK = "#008940";
const INK = "#1c1e21";
const QUIET = "#5c6066";
const FONT =
  "'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

/** Whether email can go out, so sign-in with a password can be offered. */
export function emailConfigured(env: Env): boolean {
  return Boolean(env.EMAIL) || env.EMAIL_LOG === "1";
}

type Message = { subject: string; html: string; text: string };

/** EMAIL_FROM as the binding takes it: "Name <address>" becomes a name and
 *  an address, so inboxes show the book's name. */
function sender(env: Env): string | EmailAddress {
  const from = (env.EMAIL_FROM || DEFAULT_FROM).trim();
  const match = /^(.+?)\s*<([^<>\s]+@[^<>\s]+)>$/.exec(from);
  return match ? { name: match[1].trim(), email: match[2] } : from;
}

/** Sends one email. Throws when Email Service refuses it, so better-auth
 *  reports the failure rather than dropping the message. */
export async function sendEmail(
  env: Env,
  to: string,
  message: Message,
  link: string,
): Promise<void> {
  if (env.EMAIL_LOG === "1") {
    console.log(`Email to ${to}: ${message.subject}\n  ${link}`);
    return;
  }
  if (!env.EMAIL) {
    throw new Error("The EMAIL binding is missing, so no email can be sent.");
  }
  try {
    await env.EMAIL.send({ from: sender(env), to, ...message });
  } catch (error) {
    // The binding throws errors with a string code, such as
    // E_SENDER_DOMAIN_NOT_AVAILABLE when the domain is not onboarded.
    const code = (error as { code?: unknown }).code;
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Email Service refused the email${typeof code === "string" ? ` (${code})` : ""}: ${detail}`,
    );
  }
}

function escape(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** A plain email: the book's name, a heading, a sentence, one button, and
 *  the link written out. Styles are inline, since email clients drop style
 *  sheets, and there are no images. */
function layout(heading: string, body: string, action: string, url: string): string {
  const href = escape(url);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escape(heading)}</title>
</head>
<body style="margin:0;padding:0;background:#ffffff;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="padding:40px 20px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:480px;">
<tr><td style="font-family:${FONT};color:${INK};">
<p style="margin:0 0 32px;font-size:16px;font-weight:600;letter-spacing:-0.01em;">CPA Bear Book</p>
<h1 style="margin:0 0 12px;font-size:22px;font-weight:600;letter-spacing:-0.02em;">${escape(heading)}</h1>
<p style="margin:0 0 28px;font-size:15px;line-height:1.6;">${escape(body)}</p>
<a href="${href}" style="display:inline-block;padding:12px 22px;border-radius:8px;background:${INK};color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;">${escape(action)}</a>
<p style="margin:28px 0 0;font-size:13px;line-height:1.6;color:${QUIET};">Or paste this link into your browser:<br><a href="${href}" style="color:${LINK};word-break:break-all;">${href}</a></p>
<p style="margin:28px 0 0;font-size:13px;line-height:1.6;color:${QUIET};">If you did not ask for this, you can ignore this email.</p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

export function verifyEmailMessage(url: string): Message {
  const body =
    "Confirm this address to finish creating your CPA Bear Book account. The link works for 24 hours.";
  return {
    subject: "Verify your email for CPA Bear Book",
    text: `${body}\n\n${url}\n\nIf you did not ask for this, you can ignore this email.`,
    html: layout("Verify your email", body, "Verify email", url),
  };
}

export function resetPasswordMessage(url: string): Message {
  const body =
    "We received a request to reset the password for your CPA Bear Book account. The link works for one hour.";
  return {
    subject: "Reset your CPA Bear Book password",
    text: `${body}\n\n${url}\n\nIf you did not ask for this, you can ignore this email.`,
    html: layout("Reset your password", body, "Reset password", url),
  };
}

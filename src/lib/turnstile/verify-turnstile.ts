import "server-only";

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TOKEN_LENGTH = 2048;

type SiteverifyResponse = {
  success: boolean;
  "error-codes"?: string[];
  hostname?: string;
};

/**
 * Checks a Turnstile token with Cloudflare. Returns false for missing,
 * invalid, expired, or already-used tokens.
 */
export async function verifyTurnstileToken(token: unknown, remoteIp?: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) throw new Error("Missing environment variable TURNSTILE_SECRET_KEY");

  if (typeof token !== "string" || !token || token.length > MAX_TOKEN_LENGTH) return false;

  const response = await fetch(SITEVERIFY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, response: token, ...(remoteIp && { remoteip: remoteIp }) }),
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`Turnstile siteverify returned ${response.status}`);

  const result = (await response.json()) as SiteverifyResponse;
  if (!result.success) {
    console.warn("[turnstile] verification failed", result["error-codes"]);
  }
  return result.success;
}

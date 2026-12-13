/**
 * Contact form contract, shared by the client form and the API route so both
 * sides agree on field names and limits.
 */

export type ContactField = "name" | "email" | "projectType" | "message";

export type ContactSubmission = Record<ContactField, string>;

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: ContactFieldErrors };

/** Body field carrying the Cloudflare Turnstile token. */
export const TURNSTILE_FIELD = "turnstileToken";

/** Hidden field real visitors never fill in; bots usually do. */
export const HONEYPOT_FIELD = "company";

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  projectType: 100,
  message: 5000,
} as const satisfies Record<ContactField, number>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const asTrimmedString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

type ParseResult =
  | { success: true; data: ContactSubmission; isSpam: boolean }
  | { success: false; fieldErrors: ContactFieldErrors };

export function parseContactSubmission(input: unknown): ParseResult {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;

  const data: ContactSubmission = {
    name: asTrimmedString(raw.name),
    email: asTrimmedString(raw.email),
    projectType: asTrimmedString(raw.projectType),
    message: asTrimmedString(raw.message),
  };

  const fieldErrors: ContactFieldErrors = {};
  if (!data.name) fieldErrors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(data.email)) fieldErrors.email = "Please enter a valid email address.";
  if (!data.message) fieldErrors.message = "Please tell me a little about your project.";

  for (const field of Object.keys(CONTACT_LIMITS) as ContactField[]) {
    if (data[field].length > CONTACT_LIMITS[field]) {
      fieldErrors[field] = `Please keep this under ${CONTACT_LIMITS[field]} characters.`;
    }
  }

  if (Object.keys(fieldErrors).length > 0) return { success: false, fieldErrors };

  return { success: true, data, isSpam: asTrimmedString(raw[HONEYPOT_FIELD]) !== "" };
}

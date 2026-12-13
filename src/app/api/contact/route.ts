import {
  parseContactSubmission,
  TURNSTILE_FIELD,
  type ContactResponse,
} from "@/lib/contact/schema";
import { sendContactEmail } from "@/lib/contact/send-contact-email";
import { verifyTurnstileToken } from "@/lib/turnstile/verify-turnstile";

const json = (body: ContactResponse, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request body." }, 400);
  }

  const result = parseContactSubmission(body);
  if (!result.success) {
    return json(
      { ok: false, error: "Please fix the highlighted fields.", fieldErrors: result.fieldErrors },
      422,
    );
  }

  // Pretend success so bots get no signal that they were filtered.
  if (result.isSpam) return json({ ok: true });

  const token = (body as Record<string, unknown>)[TURNSTILE_FIELD];
  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  try {
    if (!(await verifyTurnstileToken(token, clientIp))) {
      return json(
        { ok: false, error: "We couldn't confirm you're human. Please complete the check and try again." },
        403,
      );
    }
    await sendContactEmail(result.data);
  } catch (error) {
    console.error("[contact] failed to process submission", error);
    return json(
      { ok: false, error: "Something went wrong sending your message. Please email me directly." },
      502,
    );
  }

  return json({ ok: true });
}

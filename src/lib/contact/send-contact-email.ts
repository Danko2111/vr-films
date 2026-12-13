import "server-only";

import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import type { ContactSubmission } from "./schema";

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

/** Emails a contact form submission to the studio inbox via Resend. */
export async function sendContactEmail(submission: ContactSubmission) {
  const resend = new Resend(requireEnv("RESEND_API_KEY"));
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.email;
  const from = requireEnv("CONTACT_FROM_EMAIL");

  const projectType = submission.projectType || "Not specified";

  // Plain text only: visitor input is never interpreted as HTML.
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: submission.email,
    subject: `New enquiry from ${submission.name} (${projectType})`,
    text: [
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      `Project type: ${projectType}`,
      "",
      submission.message,
    ].join("\n"),
  });

  if (error) throw new Error(`Resend rejected the email: ${error.message}`);
}

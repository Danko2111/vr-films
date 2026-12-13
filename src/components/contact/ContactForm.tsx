"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  CONTACT_LIMITS,
  HONEYPOT_FIELD,
  TURNSTILE_FIELD,
  type ContactField,
  type ContactFieldErrors,
  type ContactResponse,
} from "@/lib/contact/schema";
import { TurnstileWidget, type TurnstileHandle } from "./TurnstileWidget";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; message: string };

async function submitContact(
  form: HTMLFormElement,
  turnstileToken: string,
): Promise<ContactResponse> {
  const payload = {
    ...Object.fromEntries(new FormData(form)),
    [TURNSTILE_FIELD]: turnstileToken,
  };
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return (await response.json()) as ContactResponse;
  } catch {
    return {
      ok: false,
      error: "Network error. Please check your connection and try again.",
    };
  }
}

export function ContactForm({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!turnstileToken) {
      setStatus({
        state: "error",
        message: "Please complete the verification check.",
      });
      return;
    }

    setStatus({ state: "submitting" });
    setFieldErrors({});

    const result = await submitContact(form, turnstileToken);
    // Each token can only be verified once, so always start a fresh check.
    turnstileRef.current?.reset();
    if (result.ok) {
      form.reset();
      setStatus({ state: "success" });
    } else {
      setFieldErrors(result.fieldErrors ?? {});
      setStatus({ state: "error", message: result.error });
    }
  }

  const submitting = status.state === "submitting";

  return (
    <div className={`w-full ${className}`}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        <Field id="name" label="Name" error={fieldErrors.name}>
          <input
            {...inputProps("name", fieldErrors)}
            type="text"
            autoComplete="name"
            placeholder="Your Name"
            required
          />
        </Field>

        <Field id="email" label="Email" error={fieldErrors.email}>
          <input
            {...inputProps("email", fieldErrors)}
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            required
          />
        </Field>

        <Field
          id="projectType"
          label="Project Type"
          error={fieldErrors.projectType}
        >
          <input
            {...inputProps("projectType", fieldErrors)}
            type="text"
            placeholder="Commercial, Event, Brand Video..."
          />
        </Field>

        <Field id="message" label="Message" error={fieldErrors.message}>
          <textarea
            {...inputProps("message", fieldErrors)}
            placeholder="Tell me about your project, timeline, and goals..."
            required
            className={`${inputClass} min-h-35 resize-y`}
          />
        </Field>

        {/* Honeypot: hidden from people and assistive tech. */}
        <div
          aria-hidden
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label>
            Company
            <input
              type="text"
              name={HONEYPOT_FIELD}
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        <TurnstileWidget
          ref={turnstileRef}
          siteKey={TURNSTILE_SITE_KEY}
          onTokenChange={setTurnstileToken}
        />

        <div className="flex flex-wrap items-center gap-5">
          <button
            type="submit"
            disabled={submitting || !turnstileToken}
            className="cursor-pointer rounded-md bg-white px-7 py-4 text-sm font-bold tracking-[2px] text-ink uppercase transition-colors duration-300 hover:bg-highlight focus-visible:bg-highlight disabled:cursor-wait disabled:opacity-60 disabled:hover:bg-white"
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>

          <p role="status" aria-live="polite" className="text-sm">
            {status.state === "success" && (
              <span className="text-white">
                Thanks! Your message is on its way.
              </span>
            )}
            {status.state === "error" && (
              <span className="text-red-400">{status.message}</span>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}

const inputClass =
  "w-full rounded-md border border-transparent bg-[#25282d] px-4.5 py-3.5 text-[0.95rem] text-white outline-none transition-colors duration-300 placeholder:text-white/30 focus:border-highlight/60 aria-invalid:border-red-400/70";

function inputProps(field: ContactField, errors: ContactFieldErrors) {
  return {
    id: field,
    name: field,
    maxLength: CONTACT_LIMITS[field],
    className: inputClass,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  };
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: ContactField;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-xs font-bold tracking-[2px] text-white/70 uppercase"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

"use client";

import { useState, type FormEvent } from "react";

export type FormStatus = "idle" | "submitting" | "success" | "error";
export type Errors = Record<string, string>;

/**
 * Web3Forms access key. Set NEXT_PUBLIC_WEB3FORMS_KEY in Vercel (Project → Settings →
 * Environment Variables) and in a local `.env.local` file. The key is meant to be public:
 * it only lets visitors send messages to your inbox.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

/**
 * Validates a form and sends it with Web3Forms, which emails each submission to the
 * inbox linked to the access key. `subject` becomes the email subject line.
 */
export function useEnquiryForm(validate: (data: FormData) => Errors, subject: string) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Spam trap: real people never tick the hidden "botcheck" box.
    if (data.get("botcheck")) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    try {
      if (!ACCESS_KEY) throw new Error("Missing NEXT_PUBLIC_WEB3FORMS_KEY");
      // Multi-select fields (e.g. kits) are joined into one line for the email.
      const fields: Record<string, string> = {};
      for (const key of new Set(data.keys())) {
        if (key === "botcheck") continue;
        fields[key] = data.getAll(key).map(String).join(", ");
      }
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          from_name: "StemVerse website",
          ...(fields.email ? { replyto: fields.email } : {}),
          ...fields,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error(`Form submission failed: ${res.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return { status, setStatus, errors, onSubmit };
}

const required = (data: FormData, name: string) => String(data.get(name) ?? "").trim() !== "";

/** Small validation helpers shared by the forms. */
export function check(data: FormData, rules: Record<string, string>): Errors {
  const errors: Errors = {};
  for (const [name, message] of Object.entries(rules)) {
    if (!required(data, name)) errors[name] = message;
  }
  const phone = String(data.get("phone") ?? "").replace(/[\s()-]/g, "");
  if (phone && !/^\+?\d{9,15}$/.test(phone)) errors.phone = "Please enter a valid number, for example 024 123 4567.";
  const email = String(data.get("email") ?? "").trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  return errors;
}

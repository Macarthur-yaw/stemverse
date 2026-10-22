"use client";

import { useState, type FormEvent } from "react";

export type FormStatus = "idle" | "submitting" | "success" | "error";
export type Errors = Record<string, string>;

/**
 * Validates and submits a form to Netlify Forms. The form must be registered in
 * public/__forms.html with the same name and fields. Returns status + errors.
 */
export function useNetlifyForm(validate: (data: FormData) => Errors) {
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

    setStatus("submitting");
    try {
      const body = new URLSearchParams();
      data.forEach((value, key) => body.append(key, String(value)));
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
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

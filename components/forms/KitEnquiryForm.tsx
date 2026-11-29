"use client";

import { Suspense, useCallback, useState } from "react";
import { contactPage } from "@/content/contact";
import { kitList, kits } from "@/content/kits";
import {
  FieldError,
  FormError,
  FormSuccess,
  NetlifyHidden,
  SelectField,
  SubmitButton,
  TextAreaField,
  TextField,
  formCardClass,
} from "./Fields";
import { SearchParamSync } from "./SearchParamSync";
import { check, useNetlifyForm } from "./useNetlifyForm";

// Netlify Forms: keep the name and fields in sync with public/__forms.html.
const FORM_NAME = "kit-enquiry";

const validate = (data: FormData) => {
  const errors = check(data, {
    name: "Please enter your name.",
    phone: "Please enter a phone or WhatsApp number.",
    buyer: "Please tell us who the kits are for.",
    quantity: "Please tell us how many you need.",
    location: "Please enter your town or city.",
  });
  if (data.getAll("kits").length === 0) errors.kits = "Please choose at least one kit.";
  return errors;
};

/** Kit enquiry form. `?kit=<id>` (from a kit's "Enquire" button) ticks that kit. */
export function KitEnquiryForm() {
  const { status, setStatus, errors, onSubmit } = useNetlifyForm(validate);
  const [selected, setSelected] = useState<string[]>([]);
  const syncKit = useCallback((id: string) => {
    if (!kitList.some((k) => k.id === id)) return;
    setSelected((s) => (s.includes(id) ? s : [...s, id]));
    // Next.js doesn't follow the #enquire hash when only the query changes, so scroll here.
    document.getElementById("enquire")?.scrollIntoView();
  }, []);

  if (status === "success") {
    return (
      <FormSuccess
        title={contactPage.form.success.title}
        text="We'll get back to you with a quote soon."
        onReset={() => {
          setSelected([]);
          setStatus("idle");
        }}
      />
    );
  }

  return (
    <form name={FORM_NAME} method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} noValidate className={formCardClass}>
      <Suspense fallback={null}>
        <SearchParamSync param="kit" onValue={syncKit} />
      </Suspense>
      <NetlifyHidden formName={FORM_NAME} />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="name" label="Your name" autoComplete="name" errors={errors} />
        <TextField name="phone" label="Phone or WhatsApp" type="tel" inputMode="tel" autoComplete="tel" placeholder="024 123 4567" errors={errors} />
        <SelectField
          name="buyer"
          label="Kits are for"
          options={["School", "Parent", "Learner", "Other"].map((v) => ({ value: v, label: v }))}
          errors={errors}
        />
        <TextField name="location" label="Town or city" errors={errors} />

        <fieldset className="sm:col-span-2" aria-describedby={errors.kits ? "kits-error" : undefined}>
          <legend className="text-sm font-semibold text-navy">Kits wanted</legend>
          <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
            {kitList.map((kit) => (
              <label
                key={kit.id}
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-none border px-4 text-sm font-medium text-navy transition-colors has-checked:border-brand has-checked:bg-brand-tint has-focus-visible:ring-4 has-focus-visible:ring-brand/15 ${
                  errors.kits ? "border-red-500" : "border-line hover:border-line-strong"
                }`}
              >
                <input
                  type="checkbox"
                  name="kits"
                  value={kit.name}
                  checked={selected.includes(kit.id)}
                  onChange={(e) =>
                    setSelected((s) => (e.target.checked ? [...s, kit.id] : s.filter((id) => id !== kit.id)))
                  }
                  className="size-4 accent-brand"
                />
                {kit.name}
              </label>
            ))}
          </div>
          <FieldError name="kits" errors={errors} />
        </fieldset>

        <TextField name="quantity" label="Quantity" placeholder="e.g. 1 kit, or 10 for a class" errors={errors} className="sm:col-span-2" />
        <TextAreaField name="message" label="Message" optional className="sm:col-span-2" errors={errors} />
      </div>

      {status === "error" && <FormError {...contactPage.form.error} whatsappMessage={kits.enquiry.whatsappMessage} />}
      <SubmitButton status={status}>Send kit enquiry</SubmitButton>
    </form>
  );
}

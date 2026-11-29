"use client";

import { Suspense, useCallback, useState } from "react";
import { contactPage } from "@/content/contact";
import { interests } from "@/content/site";
import {
  FormError,
  FormSuccess,
  SelectField,
  SpamTrap,
  SubmitButton,
  TextAreaField,
  TextField,
  formCardClass,
} from "./Fields";
import { SearchParamSync } from "./SearchParamSync";
import { check, useEnquiryForm } from "./useEnquiryForm";

const SUBJECT = "New enquiry from the StemVerse website";

const validate = (data: FormData) =>
  check(data, {
    name: "Please enter your name.",
    phone: "Please enter a phone or WhatsApp number.",
    role: "Please tell us who you are.",
    location: "Please enter your town or city and region.",
    interest: "Please choose what you're interested in.",
  });

/** Main contact form. `?interest=weekend|school|summer|kits|other` pre-selects the interest. */
export function EnquiryForm() {
  const { status, setStatus, errors, onSubmit } = useEnquiryForm(validate, SUBJECT);
  const [interest, setInterest] = useState("");
  const syncInterest = useCallback((v: string) => {
    // The URL uses short ids; the submitted value is the readable label.
    const match = interests.find((i) => i.id === v);
    if (match) setInterest(match.label);
  }, []);
  const { form } = contactPage;

  if (status === "success") {
    return <FormSuccess {...form.success} onReset={() => setStatus("idle")} />;
  }

  return (
    <form name="enquiry" onSubmit={onSubmit} noValidate className={formCardClass}>
      <Suspense fallback={null}>
        <SearchParamSync param="interest" onValue={syncInterest} />
      </Suspense>
      <SpamTrap />
      <h2 className="text-2xl">{form.title}</h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <TextField name="name" label="Your name" autoComplete="name" errors={errors} />
        <TextField name="phone" label="Phone or WhatsApp" type="tel" inputMode="tel" autoComplete="tel" placeholder="024 123 4567" errors={errors} />
        <TextField name="email" label="Email" type="email" autoComplete="email" optional errors={errors} />
        <SelectField name="role" label="I am a" options={form.roles.map((r) => ({ value: r, label: r }))} errors={errors} />
        <TextField name="school" label="School name" autoComplete="organization" optional errors={errors} />
        <TextField name="location" label="Town or city and region" placeholder="e.g. Kumasi, Ashanti Region" errors={errors} />
        <SelectField
          name="interest"
          label="I'm interested in"
          className="sm:col-span-2"
          options={interests.map((i) => ({ value: i.label, label: i.label }))}
          value={interest}
          onChange={setInterest}
          errors={errors}
        />
        <TextAreaField name="message" label="Message" optional className="sm:col-span-2" placeholder="Tell us a little about what you need." errors={errors} />
      </div>

      {status === "error" && <FormError {...form.error} />}
      <SubmitButton status={status}>Send enquiry</SubmitButton>
    </form>
  );
}

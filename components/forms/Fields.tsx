"use client";

import type { ReactNode } from "react";
import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { contact } from "@/content/site";
import { mailtoUrl, whatsappUrl } from "@/lib/links";
import type { Errors, FormStatus } from "./useNetlifyForm";

export function inputClass(invalid: boolean) {
  return `mt-1.5 block min-h-12 w-full rounded-none border bg-white px-4 text-base text-navy transition-[border-color,box-shadow] duration-200 placeholder:text-muted/60 focus:outline-none focus:ring-4 ${
    invalid
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
      : "border-line-strong hover:border-muted focus:border-brand focus:ring-brand/15"
  }`;
}

type FieldProps = {
  name: string;
  label: string;
  errors: Errors;
  optional?: boolean;
  className?: string;
};

function Label({ name, label, optional }: { name: string; label: string; optional?: boolean }) {
  return (
    <label htmlFor={name} className="text-sm font-medium text-navy">
      {label} {optional && <span className="font-normal text-muted">(optional)</span>}
    </label>
  );
}

export function FieldError({ name, errors }: { name: string; errors: Errors }) {
  if (!errors[name]) return null;
  return (
    <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
      <CircleAlert className="size-4 shrink-0" aria-hidden />
      {errors[name]}
    </p>
  );
}

const aria = (name: string, errors: Errors) => ({
  "aria-invalid": !!errors[name],
  "aria-describedby": errors[name] ? `${name}-error` : undefined,
});

export function TextField({
  name,
  label,
  errors,
  optional,
  className = "",
  ...input
}: FieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <Label name={name} label={label} optional={optional} />
      <input id={name} name={name} className={inputClass(!!errors[name])} {...aria(name, errors)} {...input} />
      <FieldError name={name} errors={errors} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  errors,
  optional,
  className = "",
  options,
  value,
  onChange,
}: FieldProps & {
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
}) {
  const controlled = value !== undefined;
  return (
    <div className={className}>
      <Label name={name} label={label} optional={optional} />
      <div className="relative">
        <select
          id={name}
          name={name}
          {...(controlled ? { value, onChange: (e) => onChange?.(e.target.value) } : { defaultValue: "" })}
          className={`${inputClass(!!errors[name])} appearance-none pr-10`}
          {...aria(name, errors)}
        >
          <option value="" disabled>
            Choose one
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-[calc(50%+3px)] size-4.5 -translate-y-1/2 text-muted" aria-hidden />
      </div>
      <FieldError name={name} errors={errors} />
    </div>
  );
}

export function TextAreaField({ name, label, errors, optional, className = "", placeholder }: FieldProps & { placeholder?: string }) {
  return (
    <div className={className}>
      <Label name={name} label={label} optional={optional} />
      <textarea id={name} name={name} rows={4} placeholder={placeholder} className={`${inputClass(!!errors[name])} py-3`} {...aria(name, errors)} />
      <FieldError name={name} errors={errors} />
    </div>
  );
}

/** Hidden Netlify fields: form name and honeypot. */
export function NetlifyHidden({ formName }: { formName: string }) {
  return (
    <>
      <input type="hidden" name="form-name" value={formName} />
      <p className="hidden">
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
    </>
  );
}

export function SubmitButton({ status, children }: { status: FormStatus; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={status === "submitting"}
      className="group mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-none bg-brand px-6 text-[0.95rem] font-medium text-white transition-colors duration-200 hover:bg-brand-dark disabled:opacity-70 sm:w-auto"
    >
      {status === "submitting" ? (
        <>
          <LoaderCircle className="size-4 animate-spin" aria-hidden /> Sending…
        </>
      ) : (
        <>
          {children}
          <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </>
      )}
    </button>
  );
}

export function FormError({ title, text, whatsappMessage }: { title: string; text: string; whatsappMessage?: string }) {
  return (
    <div role="alert" className="mt-6 rounded-none border border-red-200 bg-red-50 p-4 text-sm">
      <p className="flex items-center gap-2 font-semibold text-red-700">
        <CircleAlert className="size-4" aria-hidden />
        {title}
      </p>
      <p className="mt-1 text-red-700/90">{text}</p>
      {process.env.NODE_ENV !== "production" && (
        <p className="mt-2 text-xs text-red-700/80">
          Local preview: forms can only send once the site is deployed on Netlify. This message does not appear on the live site.
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <a href={whatsappUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-none bg-[#25D366] px-4 font-semibold text-navy">
          <WhatsAppIcon className="size-4" /> WhatsApp us
        </a>
        <a href={mailtoUrl} className="inline-flex min-h-11 items-center gap-2 rounded-none border border-line bg-white px-4 font-semibold text-navy">
          <Mail className="size-4" aria-hidden /> {contact.email}
        </a>
      </div>
    </div>
  );
}

export function FormSuccess({ title, text, onReset }: { title: string; text: string; onReset: () => void }) {
  return (
    <div role="status" className="flex h-full flex-col items-center justify-center rounded-none border border-line bg-white p-8 text-center sm:p-12">
      <span className="flex size-16 animate-[hero-in_0.6s_var(--ease-out-soft)_both] items-center justify-center rounded-none bg-brand-tint">
        <CircleCheck className="size-8 text-brand" aria-hidden />
      </span>
      <h3 className="mt-6 text-2xl text-navy">{title}</h3>
      <p className="mt-2 max-w-sm text-muted">{text}</p>
      <button type="button" onClick={onReset} className="mt-6 min-h-11 rounded-none px-4 text-sm font-medium text-brand hover:bg-brand-tint">
        Send another message
      </button>
    </div>
  );
}

export const formCardClass =
  "h-full rounded-none border border-card-line bg-card p-6 sm:p-8";

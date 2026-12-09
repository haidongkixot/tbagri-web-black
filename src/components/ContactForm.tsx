"use client";

import { useState, type FormEvent } from "react";
import type { Content } from "@/content";

type Field = "name" | "email" | "phone" | "org" | "message";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Contact form with client-side validation. Errors show under each field. There is no
 * backend yet (step 2), so a valid form shows a notice instead of sending.
 */
export function ContactForm({ t }: { t: Content["contactPage"] }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const validate = (data: FormData): Errors => {
    const e: Errors = {};
    if (!String(data.get("name") ?? "").trim()) e.name = t.errors.name;
    if (!EMAIL.test(String(data.get("email") ?? "").trim())) e.email = t.errors.email;
    if (String(data.get("message") ?? "").trim().length < 10) e.message = t.errors.message;
    return e;
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const found = validate(new FormData(form));
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setTimeout(() => setStatus("done"), 600);
  };

  const clear = (name: Field) => {
    if (name in errors) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const input =
    "mt-2 block w-full rounded-lg border border-line bg-white px-4 py-3 text-ink placeholder:text-ink/40 transition-colors duration-(--m-out) hover:border-navy/40 focus:border-green focus:outline-none focus-visible:outline-2 aria-[invalid=true]:border-red-600";

  const field = (name: Field, opts: { type?: string; required?: boolean; textarea?: boolean; autoComplete?: string }) => {
    const err = errors[name as keyof Errors];
    const props = {
      id: `f-${name}`,
      name,
      placeholder: t.placeholders[name],
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `f-${name}-err` : undefined,
      onChange: () => clear(name),
      className: input,
      autoComplete: opts.autoComplete,
    };
    return (
      <div className={opts.textarea ? "sm:col-span-2" : ""}>
        <label htmlFor={`f-${name}`} className="font-medium text-navy">
          {t.fields[name]}
          {!opts.required && <span className="ml-1 text-sm font-normal text-ink/60">({t.optional})</span>}
        </label>
        {opts.textarea ? <textarea rows={5} {...props} /> : <input type={opts.type ?? "text"} {...props} />}
        {err && (
          <p id={`f-${name}-err`} className="mt-1.5 text-sm text-red-700">
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      {field("name", { required: true, autoComplete: "name" })}
      {field("email", { type: "email", required: true, autoComplete: "email" })}
      {field("phone", { type: "tel", autoComplete: "tel" })}
      {field("org", { autoComplete: "organization" })}
      {field("message", { required: true, textarea: true })}
      <div className="sm:col-span-2">
        <button type="submit" data-cta className="btn btn-primary w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.submit}
        </button>
        <p role="status" aria-live="polite" className="mt-4 text-navy">
          {status === "done" ? t.notice : ""}
        </p>
      </div>
    </form>
  );
}

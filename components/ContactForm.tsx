"use client";
import { useRef, useState, type FormEvent } from "react";
import { contact, site } from "@/content/de";
import { PillButton } from "./PillButton";

type Values = {
  name: string;
  company: string;
  trade: string;
  size: string;
  phone: string;
  email: string;
  callback: string;
  message: string;
  privacy: boolean;
  _gotcha: string;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const initial: Values = {
  name: "",
  company: "",
  trade: "",
  size: "",
  phone: "",
  email: "",
  callback: "",
  message: "",
  privacy: false,
  _gotcha: "",
};

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()/-]{6,}$/;

function validate(v: Values): Errors {
  const e = contact.errors;
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = e.name;
  if (!v.company.trim()) errors.company = e.company;
  if (!v.phone.trim()) errors.phone = e.phone;
  else if (!PHONE_RE.test(v.phone.trim()) || v.phone.replace(/\D/g, "").length < 6) errors.phone = e.phoneInvalid;
  if (!v.email.trim()) errors.email = e.email;
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = e.emailInvalid;
  if (!v.privacy) errors.privacy = e.privacy;
  return errors;
}

const ORDER: Field[] = ["name", "company", "phone", "email", "privacy"];

const inputBase =
  "block w-full min-h-12 rounded-xl bg-paper/[0.07] px-4 py-3 text-base text-paper placeholder:text-muted-dark/70 " +
  "ring-1 ring-inset transition-shadow focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent-light";

export function ContactForm() {
  const [values, setValues] = useState<Values>(initial);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [sendError, setSendError] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const errors = validate(values);
  const visibleError = (f: Field) => ((submitted || touched[f]) && errors[f]) || undefined;
  const summaryErrors = submitted ? ORDER.filter((f) => errors[f]) : [];

  const set = <K extends Field>(f: K, val: Values[K]) => setValues((v) => ({ ...v, [f]: val }));
  const blur = (f: Field) => setTouched((t) => ({ ...t, [f]: true }));

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setSubmitted(true);
    setSendError("");
    if (Object.keys(errors).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    // Honeypot ausgefüllt → vermutlich Bot. Still „Erfolg“ anzeigen, nichts senden.
    if (values._gotcha) {
      setStatus("success");
      return;
    }
    if (!ENDPOINT) {
      setStatus("error");
      setSendError(contact.errors.notConfigured);
      return;
    }
    setStatus("sending");
    try {
      const { privacy, _gotcha, ...data } = values;
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, datenschutz_akzeptiert: privacy, _subject: `Anfrage Prozessaufnahme: ${data.company}` }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus("error");
      setSendError(contact.errors.send);
    }
  }

  const f = contact.fields;
  const phoneLink = site.phoneHref ? (
    <a href={`tel:${site.phoneHref}`} className="font-semibold text-accent-light underline underline-offset-4">
      {site.phone}
    </a>
  ) : (
    <span className="font-semibold text-paper">{site.phone}</span>
  );

  if (status === "success") {
    return (
      <div role="status" className="mx-auto w-full max-w-2xl rounded-2xl bg-paper/[0.07] p-8 text-center ring-1 ring-paper/15 sm:p-12">
        <h3 ref={successRef} tabIndex={-1} className="font-display text-3xl font-semibold">
          {contact.success.title}
        </h3>
        <p className="mt-3 text-lg text-muted-dark">{contact.success.text}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-describedby="form-required-note">
        <p id="form-required-note" className="text-sm text-muted-dark sm:col-span-2">
          {contact.requiredNote}
        </p>

        {summaryErrors.length > 0 && (
          <div
            ref={summaryRef}
            tabIndex={-1}
            role="alert"
            className="rounded-xl bg-[#3a2326] p-4 text-paper ring-1 ring-[#ff9b8f]/60 sm:col-span-2"
          >
            <p className="font-semibold">{contact.errors.summary}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {summaryErrors.map((k) => (
                <li key={k}>
                  <a
                    href={`#f-${k}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(`f-${k}`)?.focus();
                    }}
                    className="underline underline-offset-4"
                  >
                    {errors[k]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <TextField id="name" label={f.name} required autoComplete="name" value={values.name} error={visibleError("name")} onChange={(v) => set("name", v)} onBlur={() => blur("name")} />
        <TextField id="company" label={f.company} required autoComplete="organization" value={values.company} error={visibleError("company")} onChange={(v) => set("company", v)} onBlur={() => blur("company")} />

        <SelectField id="trade" label={f.trade} options={contact.trades} value={values.trade} onChange={(v) => set("trade", v)} />
        <SelectField id="size" label={f.size} options={contact.sizes} value={values.size} onChange={(v) => set("size", v)} />

        <TextField id="phone" label={f.phone} type="tel" inputMode="tel" required autoComplete="tel" value={values.phone} error={visibleError("phone")} onChange={(v) => set("phone", v)} onBlur={() => blur("phone")} />
        <TextField id="email" label={f.email} type="email" inputMode="email" required autoComplete="email" value={values.email} error={visibleError("email")} onChange={(v) => set("email", v)} onBlur={() => blur("email")} />

        <div className="sm:col-span-2">
          <SelectField id="callback" label={f.callback} options={contact.callbackTimes} value={values.callback} onChange={(v) => set("callback", v)} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="f-message" className="mb-2 block text-sm font-semibold">
            {f.message} <span className="font-normal text-muted-dark">({f.messageHint})</span>
          </label>
          <textarea
            id="f-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            className={`${inputBase} ring-paper/25 resize-y`}
          />
        </div>

        {/* Honeypot: für Menschen unsichtbar, Bots füllen es aus */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor="f-gotcha">Bitte leer lassen</label>
          <input id="f-gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={values._gotcha} onChange={(e) => set("_gotcha", e.target.value)} />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="f-privacy"
              name="privacy"
              type="checkbox"
              required
              checked={values.privacy}
              onChange={(e) => set("privacy", e.target.checked)}
              onBlur={() => blur("privacy")}
              aria-invalid={visibleError("privacy") ? true : undefined}
              aria-describedby={visibleError("privacy") ? "f-privacy-error" : undefined}
              className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer rounded accent-accent-light"
            />
            <label htmlFor="f-privacy" className="cursor-pointer text-[0.95rem] leading-relaxed text-muted-dark">
              {f.privacyBefore}
              <a href="/datenschutz/" className="font-semibold text-accent-light underline underline-offset-4">
                {f.privacyLink}
              </a>
              {f.privacyAfter} <span aria-hidden="true">*</span>
              <span className="sr-only"> ({contact.required})</span>
            </label>
          </div>
          {visibleError("privacy") && <ErrorText id="f-privacy-error">{errors.privacy}</ErrorText>}
        </div>

        {sendError && (
          <p role="alert" className="rounded-xl bg-[#3a2326] p-4 text-paper ring-1 ring-[#ff9b8f]/60 sm:col-span-2">
            {sendError} {contact.callInstead} {phoneLink}
          </p>
        )}

        <div className="mt-2 flex justify-center sm:col-span-2">
          <PillButton type="submit" tone="dark" disabled={status === "sending"}>
            {status === "sending" ? contact.sending : contact.submit}
          </PillButton>
        </div>
      </form>

      <p className="mt-8 text-center text-muted-dark">
        {contact.callInstead} {phoneLink}
      </p>
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-[#ffb3a9]">
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0">
        <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 4.5v4.2M8 10.8v.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {children}
    </p>
  );
}

type TextFieldProps = {
  id: Field;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  required?: boolean;
  type?: string;
  inputMode?: "tel" | "email" | "text";
  autoComplete?: string;
};

function TextField({ id, label, value, onChange, onBlur, error, required, type = "text", inputMode, autoComplete }: TextFieldProps) {
  const inputId = `f-${id}`;
  return (
    <div>
      <label htmlFor={inputId} className="mb-2 block text-sm font-semibold">
        {label}
        {required && (
          <>
            {" "}
            <span aria-hidden="true">*</span>
          </>
        )}
      </label>
      <input
        id={inputId}
        name={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={`${inputBase} ${error ? "ring-[#ff9b8f]" : "ring-paper/25"}`}
      />
      {error && <ErrorText id={`${inputId}-error`}>{error}</ErrorText>}
    </div>
  );
}

type SelectFieldProps = {
  id: Field;
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
};

function SelectField({ id, label, value, options, onChange }: SelectFieldProps) {
  const inputId = `f-${id}`;
  return (
    <div>
      <label htmlFor={inputId} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      <select
        id={inputId}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputBase} select-arrow appearance-none pr-10 ring-paper/25 [&>option]:bg-ink [&>option]:text-paper`}
      >
        <option value="">{contact.fields.choose}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

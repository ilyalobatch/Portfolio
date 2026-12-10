"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import Section from "./Section";
import Reveal from "./Reveal";
import { profile } from "@/lib/content";

type Status = { kind: "idle" | "sending" | "ok" | "error"; text?: string };
type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const field =
  "mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-white placeholder:text-muted/60 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30 aria-invalid:border-rose-400/70";

function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!values.email) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!values.message) errors.message = "Please write a message.";
  return errors;
}

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <span id={id} className="mt-1.5 block text-sm text-rose-400">
      {text}
    </span>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  function clearError(e: React.FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name as Field;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: people never see this field, simple bots fill it in. Pretend it worked and send nothing.
    if (String(data.get("company") ?? "").trim()) {
      form.reset();
      setStatus({ kind: "ok", text: "Thanks! I'll get back to you soon." });
      return;
    }

    const values = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      setStatus({ kind: "idle" });
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({
        kind: "error",
        text: `The form isn't connected yet. Please email me at ${profile.links.email}.`,
      });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: values.name,
          to_name: profile.name,
          from_email: values.email,
          to_email: profile.links.email,
          message: values.message,
        },
        { publicKey: PUBLIC_KEY },
      );
      form.reset();
      setStatus({ kind: "ok", text: `Thanks, ${values.name}! I'll get back to you soon.` });
    } catch {
      setStatus({
        kind: "error",
        text: `Something went wrong. Please try again or email me at ${profile.links.email}.`,
      });
    }
  }

  const channels = [
    { label: "LinkedIn", value: profile.name, href: profile.links.linkedin },
    { label: "Telegram", value: "@ilya_lobatch", href: profile.links.telegram },
    { label: "Email", value: profile.links.email, href: `mailto:${profile.links.email}` },
  ];

  const describedBy = (name: Field) => (errors[name] ? `${name}-error` : undefined);

  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted">
            Open to full-stack roles and freelance projects: product builds, e-commerce, integrations and AI tooling.
            Send a message or reach me directly.
          </p>
          <ul className="mt-8 space-y-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-line bg-panel px-5 py-4 transition hover:border-accent/50"
                >
                  <span className="text-sm text-muted">{c.label}</span>
                  <span className="truncate text-white">{c.value} →</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <form
            onSubmit={onSubmit}
            onInput={clearError}
            noValidate
            className="relative rounded-2xl border border-line bg-panel p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-soft">
                Name
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={describedBy("name")}
                  className={field}
                />
                <FieldError id="name-error" text={errors.name} />
              </label>
              <label className="block text-sm text-soft">
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={describedBy("email")}
                  className={field}
                />
                <FieldError id="email-error" text={errors.email} />
              </label>
            </div>
            <label className="mt-5 block text-sm text-soft">
              Message
              <textarea
                name="message"
                rows={5}
                maxLength={2000}
                placeholder="Tell me about your project or role"
                required
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={describedBy("message")}
                className={`${field} resize-y`}
              />
              <FieldError id="message-error" text={errors.message} />
            </label>

            {/* Honeypot, hidden from people and screen readers. */}
            <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
              <label>
                Company
                <input name="company" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="rounded-lg bg-accent-strong px-5 py-3 text-sm font-medium text-white transition hover:bg-accent-strong/85 disabled:opacity-60"
              >
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`text-sm ${status.kind === "ok" ? "text-emerald-400" : "text-rose-400"}`}
              >
                {status.text}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

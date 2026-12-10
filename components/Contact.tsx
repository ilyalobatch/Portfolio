"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import Section from "./Section";
import Reveal from "./Reveal";
import { profile } from "@/lib/content";

type Status = { kind: "idle" | "sending" | "ok" | "error"; text?: string };

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const field =
  "mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-white placeholder:text-muted/60 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus({ kind: "error", text: "Please fill in your name, email and message." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ kind: "error", text: "Please enter a valid email address." });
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
          from_name: name,
          to_name: profile.name,
          from_email: email,
          to_email: profile.links.email,
          message,
        },
        { publicKey: PUBLIC_KEY },
      );
      form.reset();
      setStatus({ kind: "ok", text: `Thanks, ${name}! I'll get back to you soon.` });
    } catch {
      setStatus({
        kind: "error",
        text: `Something went wrong. Please try again or email me at ${profile.links.email}.`,
      });
    }
  }

  const channels = [
    { label: "LinkedIn", value: "Illia Lobach", href: profile.links.linkedin },
    { label: "Telegram", value: "@ilya_lobatch", href: profile.links.telegram },
    { label: "Email", value: profile.links.email, href: `mailto:${profile.links.email}` },
  ];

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
                  className="flex items-center justify-between rounded-xl border border-line bg-panel px-5 py-4 transition hover:border-accent/50"
                >
                  <span className="text-sm text-muted">{c.label}</span>
                  <span className="text-white">{c.value} →</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-soft">
                Name
                <input name="name" type="text" autoComplete="name" placeholder="Your name" className={field} />
              </label>
              <label className="block text-sm text-soft">
                Email
                <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} />
              </label>
            </div>
            <label className="mt-5 block text-sm text-soft">
              Message
              <textarea
                name="message"
                rows={5}
                maxLength={2000}
                placeholder="Tell me about your project or role"
                className={`${field} resize-y`}
              />
            </label>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent/90 disabled:opacity-60"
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

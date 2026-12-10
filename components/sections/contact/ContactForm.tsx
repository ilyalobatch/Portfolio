"use client";

import { useId, useState, type InputEvent, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
import { anim } from "@/components/motion/anim";
import { Icon } from "@/components/ui/icon/Icon";
import { toast } from "@/components/ui/toast/toast";
import { contactForm, type ContactFieldName } from "@/content/contact";
import { fillIn } from "@/lib/text";
import styles from "./ContactForm.module.css";
import { Button } from "@/components/ui/Button";

// EmailJS keys: .env.local locally, Netlify environment variables in production. Without them the form asks visitors
// to email directly.
const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_NAMES = Object.keys(contactForm.fields) as ContactFieldName[];

type Values = Record<ContactFieldName, string>;
type Errors = Partial<Record<ContactFieldName, string>>;

function validate(values: Values): Errors {
  const errors: Errors = {};
  for (const name of FIELD_NAMES) {
    const field = contactForm.fields[name];
    if (!values[name]) errors[name] = field.missing ?? field.error;
    else if (field.type === "email" && !EMAIL_PATTERN.test(values[name])) errors[name] = field.error;
  }
  return errors;
}

interface ContactFormProps {
  /** Who messages go to: the EmailJS template's to_name / to_email, and the address the fallback messages give. */
  recipient: { name: string; email: string };
}

/** The contact form. It validates in place, then sends with EmailJS, which is only downloaded on submit. */
export function ContactForm({ recipient }: ContactFormProps) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  // The inline status line: "not connected" or "something went wrong". Success is a toast.
  const [problem, setProblem] = useState("");
  const { fields, honeypot, submit, status } = contactForm;

  function clearError(event: InputEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as ContactFieldName;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(FIELD_NAMES.map((name) => [name, String(data.get(name) ?? "").trim()])) as Values;

    const found = validate(values);
    // Commit the messages before moving focus, so the field is announced together with its error.
    flushSync(() => {
      setErrors(found);
      setProblem("");
    });
    const firstInvalid = FIELD_NAMES.find((name) => found[name]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const succeed = () => {
      form.reset();
      toast(fillIn(status.sent, { name: values.name }));
    };

    // Honeypot: people never see this field, simple bots fill it in. Pretend it worked and send nothing.
    if (String(data.get(honeypot.name) ?? "").trim()) {
      succeed();
      return;
    }

    const { serviceId, templateId, publicKey } = EMAILJS;
    if (!serviceId || !templateId || !publicKey) {
      setProblem(fillIn(status.notConnected, { email: recipient.email }));
      return;
    }

    setSending(true);
    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          from_email: values.email,
          to_name: recipient.name,
          to_email: recipient.email,
          message: values.message,
        },
        { publicKey },
      );
      succeed();
    } catch {
      setProblem(fillIn(status.failed, { email: recipient.email }));
    } finally {
      setSending(false);
    }
  }

  return (
    <form className={styles.form} noValidate onSubmit={onSubmit} onInput={clearError} aria-busy={sending || undefined}>
      {FIELD_NAMES.map((name) => {
        const field = fields[name];
        const controlId = `${id}-${name}`;
        const errorId = `${controlId}-error`;
        const error = errors[name];
        const control = {
          id: controlId,
          name,
          placeholder: field.placeholder,
          autoComplete: field.autoComplete,
          maxLength: field.maxLength,
          required: true,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
          className: styles.control,
        };
        return (
          <div key={name} {...anim("fade-up", 70)}>
            <label htmlFor={controlId} className={styles.label}>
              <Icon name={field.icon} className={styles.labelIcon} />
              {field.label}
            </label>
            {field.rows ? (
              <textarea rows={field.rows} {...control} />
            ) : (
              <input type={field.type ?? "text"} {...control} />
            )}
            {error && (
              <p id={errorId} className={styles.error}>
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot: off screen, skipped by keyboard and hidden from screen readers. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label>
          {honeypot.label}
          <input name={honeypot.name} type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.actions} {...anim("fade-up", 70)}>
        {/* aria-disabled rather than disabled while sending, so the button keeps keyboard focus. */}
        <Button type="submit" primary className={styles.send} aria-disabled={sending || undefined}>
          {sending ? submit.sending : submit.idle}
          <Icon name={submit.icon} />
        </Button>
        <p role="status" className={styles.status}>
          {problem}
        </p>
      </div>
      <p className={styles.privacy}>{contactForm.privacy}</p>
    </form>
  );
}

"use client";

import clsx from "clsx";
import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";
import {
  emptyContact,
  serviceOptions,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "failed";

const inputClass =
  "w-full rounded-2xl border-[1.5px] bg-page px-5 py-4 text-lg text-fg placeholder:text-muted/60 transition focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/30";

export function ContactForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");
  const [failure, setFailure] = useState("");

  const set = (key: keyof ContactValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    // Once a field has shown an error, re-check it as the person types.
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: validateContact(next)[key] }));
  };

  const blur = (key: keyof ContactValues) => () => {
    const message = validateContact(values)[key];
    if (values[key] || errors[key]) setErrors((prev) => ({ ...prev, [key]: message }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setFailure("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) {
          // The server found a problem with a field: show it there and let the person fix it.
          setErrors(data.errors);
          setStatus("idle");
          return;
        }
        if (typeof data.message === "string") setFailure(data.message);
        throw new Error("Request failed");
      }
      setStatus("sent");
      setValues(emptyContact);
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="card !border-[1.5px] !border-fg shadow-[6px_6px_0_0_var(--color-fg)] flex min-h-96 flex-col items-start justify-center rounded-[2.5rem] p-8 sm:p-14">
        <CircleCheck size={40} strokeWidth={1.5} className="text-emerald-600" aria-hidden="true" />
        <h2 className="display mt-6 text-5xl text-fg">Message sent</h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          Thanks for telling us about your project. We will reply by email within one working day.
        </p>
        <Button variant="secondary" size="md" className="mt-8" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  const field = (key: keyof ContactValues) => ({
    id: `${id}-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    onBlur: blur(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
    className: clsx(inputClass, errors[key] ? "border-rose-500" : "border-fg/20 hover:border-fg/50"),
  });

  const Label = ({ k, children, optional }: { k: keyof ContactValues; children: string; optional?: boolean }) => (
    <label htmlFor={`${id}-${k}`} className="mb-2 block text-sm font-medium text-fg">
      {children} {optional && <span className="font-normal text-muted">(optional)</span>}
    </label>
  );

  const Err = ({ k }: { k: keyof ContactValues }) =>
    errors[k] ? (
      <p id={`${id}-${k}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-rose-600">
        <CircleAlert size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
        {errors[k]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="contact-form card !border-[1.5px] !border-fg shadow-[6px_6px_0_0_var(--color-fg)] rounded-[2.5rem] p-7 sm:p-12">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <Label k="name">Name</Label>
          <input type="text" autoComplete="name" required {...field("name")} />
          <Err k="name" />
        </div>
        <div>
          <Label k="email">Email</Label>
          <input type="email" autoComplete="email" inputMode="email" required {...field("email")} />
          <Err k="email" />
        </div>
        <div>
          <Label k="company" optional>
            Company
          </Label>
          <input type="text" autoComplete="organization" {...field("company")} />
          <Err k="company" />
        </div>
        <div>
          <Label k="phone" optional>
            Phone number
          </Label>
          <input type="tel" autoComplete="tel" inputMode="tel" {...field("phone")} />
          <Err k="phone" />
        </div>
        <div className="sm:col-span-2">
          <Label k="service">Service required</Label>
          <div className="relative">
            <select
              required
              {...field("service")}
              className={clsx(field("service").className, "appearance-none pr-11", !values.service && "text-muted/60")}
            >
              <option value="" disabled>
                Choose a service
              </option>
              {serviceOptions.map((s) => (
                <option key={s} value={s} className="bg-surface text-fg">
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
          </div>
          <Err k="service" />
        </div>
        <div className="sm:col-span-2">
          <Label k="message">Project description</Label>
          <textarea
            rows={6}
            required
            placeholder="What are you building, who is it for, and when do you need it?"
            {...field("message")}
            className={clsx(field("message").className, "resize-y")}
          />
          <Err k="message" />
        </div>
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      {status === "failed" && (
        <p role="alert" className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-700">
          <CircleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            {failure || "Your message was not sent. Check your connection and try again."} You can also email us at{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
            .
          </span>
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">We only use these details to reply to you.</p>
        <Button type="submit" disabled={status === "sending"} className="sm:min-w-48">
          {status === "sending" ? (
            <>
              <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            "Send message"
          )}
        </Button>
      </div>
    </form>
  );
}

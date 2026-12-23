"use client";

import clsx from "clsx";
import { CaretDown, CheckCircle, CircleNotch, LockSimple, PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react/ssr";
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
  "w-full rounded-xl border bg-soft px-4 py-3.5 text-base text-fg placeholder:text-muted/60 transition focus:bg-white focus:outline-none focus:border-electric focus:ring-4 focus:ring-electric/10";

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
      <div
        role="status"
        className="flex min-h-96 flex-col items-center justify-center rounded-[2rem] border border-line bg-white p-8 text-center shadow-float sm:p-14"
      >
        <span className="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle size={36} weight="fill" aria-hidden="true" />
        </span>
        <h2 className="display mt-6 text-4xl text-fg">Message sent</h2>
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
    className: clsx(inputClass, errors[key] ? "border-rose-500" : "border-line hover:border-fg/20"),
  });

  const Label = ({ k, children, optional }: { k: keyof ContactValues; children: string; optional?: boolean }) => (
    <label htmlFor={`${id}-${k}`} className="mb-2 block text-sm font-medium text-fg">
      {children} {optional && <span className="font-normal text-muted">(optional)</span>}
    </label>
  );

  const Err = ({ k }: { k: keyof ContactValues }) =>
    errors[k] ? (
      <p id={`${id}-${k}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-rose-600">
        <WarningCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
        {errors[k]}
      </p>
    ) : null;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="contact-form relative overflow-hidden rounded-[2rem] border border-line bg-white shadow-float"
    >
      {/* Card header */}
      <div className="flex items-start gap-4 border-b border-line px-7 py-7 sm:px-10 sm:py-8">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-tint-violet text-fg">
          <PaperPlaneTilt size={24} weight="duotone" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-fg">Start your project</h2>
          <p className="mt-1 text-sm text-muted">Fill in the details below. We reply within one working day.</p>
        </div>
      </div>

      <div className="grid gap-6 px-7 py-8 sm:grid-cols-2 sm:px-10 sm:py-10">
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
            <CaretDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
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
        <p role="alert" className="mx-7 mb-8 flex sm:mx-10 items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-700">
          <WarningCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            {failure || "Your message was not sent. Check your connection and try again."} You can also email us at{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
            .
          </span>
        </p>
      )}

      {/* Card footer */}
      <div className="flex flex-col gap-4 border-t border-line bg-soft px-7 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p className="flex items-center gap-2 text-sm text-muted">
          <LockSimple size={16} weight="duotone" aria-hidden="true" />
          We only use these details to reply to you.
        </p>
        <Button type="submit" disabled={status === "sending"} className="sm:min-w-48">
          {status === "sending" ? (
            <>
              <CircleNotch size={18} className="animate-spin" aria-hidden="true" />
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

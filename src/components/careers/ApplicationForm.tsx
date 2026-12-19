"use client";

import clsx from "clsx";
import { CircleAlert, CircleCheck, FileText, LoaderCircle, Upload, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";
import {
  CV_ACCEPT,
  emptyApplication,
  validateApplication,
  type ApplicationErrors,
  type ApplicationValues,
} from "@/lib/application";

type Status = "idle" | "sending" | "sent" | "failed";
type Field = keyof ApplicationErrors;

const inputClass =
  "w-full rounded-2xl border-[1.5px] bg-page px-5 py-3.5 text-fg placeholder:text-muted/60 transition focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/30";

const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

export function ApplicationForm({ role, roleTitle }: { role: string; roleTitle: string }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState<ApplicationValues>(emptyApplication(role));
  const [cv, setCv] = useState<File | null>(null);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [dragging, setDragging] = useState(false);

  const set = (key: keyof ApplicationValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: validateApplication(next, cv)[key] }));
  };
  const blur = (key: keyof ApplicationValues) => () => {
    if (values[key] || errors[key]) setErrors((prev) => ({ ...prev, [key]: validateApplication(values, cv)[key] }));
  };
  const chooseFile = (file: File | null) => {
    setCv(file);
    setErrors((prev) => ({ ...prev, cv: validateApplication(values, file).cv }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateApplication(values, cv);
    setErrors(found);
    const first = Object.keys(found)[0] as Field | undefined;
    if (first) {
      (first === "cv" ? fileRef.current : formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`))?.focus();
      return;
    }

    setStatus("sending");
    setFailure("");
    try {
      const body = new FormData();
      for (const [key, value] of Object.entries(values)) body.append(key, value);
      body.append("cv", cv!);
      body.append("website", honeypot);
      const res = await fetch("/api/careers", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
          setStatus("idle");
          return;
        }
        if (typeof data.message === "string") setFailure(data.message);
        throw new Error("Request failed");
      }
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="card !border-[1.5px] !border-fg shadow-[6px_6px_0_0_var(--color-fg)] rounded-[2.25rem] p-8 sm:p-10">
        <CircleCheck size={40} strokeWidth={1.5} className="text-emerald-600" aria-hidden="true" />
        <h2 className="display mt-6 text-4xl text-fg">Application sent</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Thank you for applying for {roleTitle}. We read every application and will email you if your experience
          matches what we need.
        </p>
      </div>
    );
  }

  const field = (key: keyof ApplicationValues) => ({
    id: `${id}-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    onBlur: blur(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
    className: clsx(inputClass, errors[key] ? "border-rose-500" : "border-fg/20 hover:border-fg/50"),
  });
  const label = (key: Field, text: string, optional = false) => (
    <label htmlFor={`${id}-${key}`} className="mb-2 block text-sm font-medium text-fg">
      {text} {optional && <span className="font-normal text-muted">(optional)</span>}
    </label>
  );
  const error = (key: Field) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-rose-600">
        <CircleAlert size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
        {errors[key]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="contact-form card !border-[1.5px] !border-fg shadow-[6px_6px_0_0_var(--color-fg)] rounded-[2.25rem] p-7 sm:p-10">
      <h2 className="display text-4xl text-fg">Apply for this role</h2>
      <p className="mt-2 text-muted">{roleTitle}</p>
      {errors.role && (
        <p role="alert" className="mt-4 text-sm text-rose-600">
          {errors.role}
        </p>
      )}

      <div className="mt-8 space-y-6">
        <div>
          {label("name", "Full name")}
          <input type="text" autoComplete="name" required {...field("name")} />
          {error("name")}
        </div>
        <div>
          {label("email", "Email")}
          <input type="email" autoComplete="email" inputMode="email" required {...field("email")} />
          {error("email")}
        </div>
        <div>
          {label("phone", "Phone number")}
          <input type="tel" autoComplete="tel" inputMode="tel" required {...field("phone")} />
          {error("phone")}
        </div>
        <div>
          {label("link", "Portfolio, LinkedIn or GitHub link", true)}
          <input type="url" inputMode="url" placeholder="https://" {...field("link")} />
          {error("link")}
        </div>

        <div>
          {label("cv", "CV")}
          <input
            ref={fileRef}
            id={`${id}-cv`}
            type="file"
            accept={CV_ACCEPT}
            className="peer sr-only"
            aria-invalid={errors.cv ? true : undefined}
            aria-describedby={`${id}-cv-hint${errors.cv ? ` ${id}-cv-error` : ""}`}
            onChange={(e) => chooseFile(e.target.files?.[0] ?? null)}
          />
          {cv ? (
            <div className={clsx("flex items-center gap-3 rounded-2xl border-[1.5px] bg-page px-4 py-3.5", errors.cv ? "border-rose-500" : "border-line")}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-lime text-fg">
                <FileText size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-fg">{cv.name}</span>
                <span className="block text-sm text-muted">{formatSize(cv.size)}</span>
              </span>
              <button
                type="button"
                aria-label="Remove CV"
                onClick={() => {
                  chooseFile(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-fg/5 hover:text-fg"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <label
              htmlFor={`${id}-cv`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                chooseFile(e.dataTransfer.files?.[0] ?? null);
              }}
              className={clsx(
                "flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed bg-page px-5 py-8 text-center transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-electric/70",
                dragging ? "border-electric bg-electric/5" : errors.cv ? "border-rose-500" : "border-fg/20 hover:border-electric",
              )}
            >
              <Upload size={22} className="text-electric" aria-hidden="true" />
              <span className="font-medium text-fg">Choose a file or drag it here</span>
            </label>
          )}
          <p id={`${id}-cv-hint`} className="mt-2 text-sm text-muted">
            PDF or Word, up to 4 MB.
          </p>
          {error("cv")}
        </div>

        <div>
          {label("message", "Anything you would like us to know", true)}
          <textarea rows={4} {...field("message")} className={clsx(field("message").className, "resize-y")} />
          {error("message")}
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
            {failure || "Your application was not sent. Check your connection and try again."} You can also email your CV
            to{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
            .
          </span>
        </p>
      )}

      <Button type="submit" disabled={status === "sending"} className="mt-8 w-full">
        {status === "sending" ? (
          <>
            <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          "Send application"
        )}
      </Button>
      <p className="mt-4 text-center text-sm text-muted">We use your details only to consider you for work with us.</p>
    </form>
  );
}

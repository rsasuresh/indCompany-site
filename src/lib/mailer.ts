import nodemailer from "nodemailer";
import { site } from "@/config/site";
import { allRoles } from "@/content/careers";
import type { ApplicationValues } from "@/lib/application";
import type { ContactValues } from "@/lib/contact";

/**
 * Email delivery for the contact form, over SMTP.
 * Works with any mailbox that offers SMTP: Gmail / Google Workspace, Zoho,
 * Outlook / Microsoft 365, or your hosting provider's mail.
 * Settings come from environment variables; see `.env.example`.
 */
const env = process.env;

export function isMailConfigured() {
  return Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);
}

function transport() {
  const port = Number(env.SMTP_PORT ?? 465);
  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

/** Sends the enquiry to the company inbox, then a confirmation to the visitor. */
export async function sendEnquiry(v: ContactValues) {
  const mail = transport();
  const from = env.CONTACT_FROM || env.SMTP_USER!;
  const to = env.CONTACT_TO || env.SMTP_USER!;
  const name = oneLine(v.name);

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", v.email.trim()],
    ["Company", v.company.trim() || "Not given"],
    ["Phone", v.phone.trim() || "Not given"],
    ["Service required", v.service],
  ];

  // 1. Notification to you. Replying to it answers the visitor directly.
  await mail.sendMail({
    from: `"${site.name} website" <${from}>`,
    to,
    replyTo: `"${name.replace(/"/g, "")}" <${v.email.trim()}>`,
    subject: `New enquiry: ${v.service} (${name})`,
    text: `${rows.map(([k, val]) => `${k}: ${val}`).join("\n")}\n\nProject description:\n${v.message.trim()}\n`,
    html: `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:15px;border-collapse:collapse">${rows
      .map(([k, val]) => `<tr><td style="color:#566080">${k}</td><td><strong>${escapeHtml(val)}</strong></td></tr>`)
      .join("")}</table><p style="font-family:system-ui,sans-serif;font-size:15px;color:#566080;margin:18px 0 6px">Project description</p><p style="font-family:system-ui,sans-serif;font-size:15px;white-space:pre-wrap;margin:0">${escapeHtml(v.message.trim())}</p>`,
  });

  // 2. Confirmation to the visitor. A failure here must not lose the enquiry,
  //    which has already reached you, so it is logged rather than thrown.
  if (env.CONTACT_AUTOREPLY !== "false") {
    try {
      await mail.sendMail({
        from: `"${site.name}" <${from}>`,
        to: v.email.trim(),
        replyTo: to,
        subject: `We received your message, ${name.split(" ")[0]}`,
        text: `Hi ${name.split(" ")[0]},\n\nThanks for getting in touch with ${site.name}. We have your message about "${v.service}" and will reply within one working day.\n\nFor reference, this is what you sent:\n\n${v.message.trim()}\n\n${site.name}\n${site.email} | ${site.phone}\n`,
      });
    } catch (error) {
      console.error("[contact] confirmation email failed", error);
    }
  }
}

/** Sends a job application, with the CV attached, to the hiring inbox, then a confirmation to the applicant. */
export async function sendApplication(v: ApplicationValues, cv: { filename: string; content: Buffer }) {
  const mail = transport();
  const from = env.CONTACT_FROM || env.SMTP_USER!;
  const to = env.CAREERS_TO || env.CONTACT_TO || env.SMTP_USER!;
  const name = oneLine(v.name);
  const role = allRoles.find((r) => r.slug === v.role)?.title ?? v.role;
  // Keep only safe characters in the attachment name.
  const filename = cv.filename.replace(/[^\w.\- ]+/g, "_").slice(-80);

  const rows: [string, string][] = [
    ["Role", role],
    ["Name", name],
    ["Email", v.email.trim()],
    ["Phone", v.phone.trim()],
    ["Portfolio / LinkedIn", v.link.trim() || "Not given"],
  ];
  const note = v.message.trim() || "No note added.";

  await mail.sendMail({
    from: `"${site.name} careers" <${from}>`,
    to,
    replyTo: `"${name.replace(/"/g, "")}" <${v.email.trim()}>`,
    subject: `Application: ${role} (${name})`,
    text: `${rows.map(([k, val]) => `${k}: ${val}`).join("\n")}\n\nNote from the applicant:\n${note}\n\nCV attached: ${filename}\n`,
    html: `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:15px;border-collapse:collapse">${rows
      .map(([k, val]) => `<tr><td style="color:#566080">${k}</td><td><strong>${escapeHtml(val)}</strong></td></tr>`)
      .join("")}</table><p style="font-family:system-ui,sans-serif;font-size:15px;color:#566080;margin:18px 0 6px">Note from the applicant</p><p style="font-family:system-ui,sans-serif;font-size:15px;white-space:pre-wrap;margin:0">${escapeHtml(note)}</p>`,
    attachments: [{ filename, content: cv.content }],
  });

  if (env.CONTACT_AUTOREPLY !== "false") {
    try {
      await mail.sendMail({
        from: `"${site.name}" <${from}>`,
        to: v.email.trim(),
        replyTo: to,
        subject: `We received your application, ${name.split(" ")[0]}`,
        text: `Hi ${name.split(" ")[0]},\n\nThank you for applying to ${site.name} (${role}). We have your application and CV, and we read every one. If your experience matches what we need, we will be in touch about next steps.\n\n${site.name}\n${site.email}\n`,
      });
    } catch (error) {
      console.error("[careers] confirmation email failed", error);
    }
  }
}

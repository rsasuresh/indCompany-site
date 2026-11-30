import { NextResponse } from "next/server";
import { emptyContact, validateContact, type ContactValues } from "@/lib/contact";
import { isMailConfigured, sendEnquiry } from "@/lib/mailer";
import { allow } from "@/lib/rate-limit";

// Email sending needs the full Node.js runtime.
export const runtime = "nodejs";

/**
 * Receives contact form submissions and emails them to the company inbox.
 * Steps: parse → spam trap → rate limit → validate → send → respond.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  // Honeypot field: real visitors never fill this in. Pretend it worked.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many messages sent from this connection. Wait ten minutes and try again." },
      { status: 429 },
    );
  }

  const values = { ...emptyContact };
  for (const key of Object.keys(emptyContact) as (keyof ContactValues)[]) {
    if (typeof body[key] === "string") values[key] = (body[key] as string).slice(0, 6000);
  }

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  if (!isMailConfigured()) {
    // Local development without email settings: show the enquiry in the terminal
    // so the form can be tried out. On a live site this is an error, never a silent success.
    if (process.env.NODE_ENV !== "production") {
      console.warn("[contact] Email is not set up (see .env.example). Enquiry was NOT emailed:\n", values);
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error("[contact] Email is not set up. Add the SMTP_* variables from .env.example.");
    return NextResponse.json({ ok: false, message: "Our contact form is not available right now." }, { status: 503 });
  }

  try {
    await sendEnquiry(values);
  } catch (error) {
    console.error("[contact] sending failed", error);
    return NextResponse.json({ ok: false, message: "We could not send your message." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}

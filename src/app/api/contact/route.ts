import { NextResponse } from "next/server";
import { emptyContact, validateContact, type ContactValues } from "@/lib/contact";

/**
 * Receives contact form submissions.
 *
 * Right now a valid submission is only written to the server log.
 * To receive enquiries, send `values` to your email provider or CRM
 * where marked below (for example Resend, SendGrid, Nodemailer or a HubSpot form).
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

  const values = { ...emptyContact };
  for (const key of Object.keys(emptyContact) as (keyof ContactValues)[]) {
    if (typeof body[key] === "string") values[key] = (body[key] as string).slice(0, 6000);
  }

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // TODO: deliver the enquiry (email / CRM / database).
  console.info("[contact] new enquiry", { ...values, receivedAt: new Date().toISOString() });

  return NextResponse.json({ ok: true });
}

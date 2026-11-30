import { NextResponse } from "next/server";
import { emptyApplication, validateApplication, type ApplicationValues } from "@/lib/application";
import { isMailConfigured, sendApplication } from "@/lib/mailer";
import { allow } from "@/lib/rate-limit";

export const runtime = "nodejs";

/**
 * Receives job applications (form fields plus a CV file) and emails them to the hiring inbox.
 * Steps: parse → spam trap → rate limit → validate fields and file → send → respond.
 */
export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, message: "We could not read your application. Your CV may be too large." }, { status: 400 });
  }

  // Honeypot field: real applicants never fill this in. Pretend it worked.
  if (form.get("website")) return NextResponse.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(`careers:${ip}`, 5)) {
    return NextResponse.json(
      { ok: false, message: "Too many applications sent from this connection. Wait ten minutes and try again." },
      { status: 429 },
    );
  }

  const values = emptyApplication("");
  for (const key of Object.keys(values) as (keyof ApplicationValues)[]) {
    const raw = form.get(key);
    if (typeof raw === "string") values[key] = raw.slice(0, 4000);
  }
  const upload = form.get("cv");
  const cv = upload instanceof File ? upload : null;

  const errors = validateApplication(values, cv);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  if (!isMailConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[careers] Email is not set up (see .env.example). Application was NOT emailed:\n", values, `\nCV: ${cv!.name} (${cv!.size} bytes)`);
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error("[careers] Email is not set up. Add the SMTP_* variables from .env.example.");
    return NextResponse.json({ ok: false, message: "Applications are not available right now." }, { status: 503 });
  }

  try {
    await sendApplication(values, { filename: cv!.name, content: Buffer.from(await cv!.arrayBuffer()) });
  } catch (error) {
    console.error("[careers] sending failed", error);
    return NextResponse.json({ ok: false, message: "We could not send your application." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}

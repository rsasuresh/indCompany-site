import { allRoles } from "@/content/careers";

/** Rules for job applications, shared by the form (instant feedback) and the server (final say). */
export const CV_MAX_BYTES = 4 * 1024 * 1024; // 4 MB: within the upload limit of common hosts
export const CV_EXTENSIONS = [".pdf", ".doc", ".docx"];
export const CV_ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export type ApplicationValues = {
  role: string; // slug of the role applied for
  name: string;
  email: string;
  phone: string;
  link: string;
  message: string;
};

export type ApplicationErrors = Partial<Record<keyof ApplicationValues | "cv", string>>;

export const emptyApplication = (role: string): ApplicationValues => ({ role, name: "", email: "", phone: "", link: "", message: "" });

/** The parts of an uploaded file these checks need; true of a browser File and a server-side one. */
type FileLike = { name: string; size: number } | null;

export function validateApplication(v: ApplicationValues, cv: FileLike): ApplicationErrors {
  const e: ApplicationErrors = {};
  if (!allRoles.some((r) => r.slug === v.role)) e.role = "This role is no longer open.";
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address, like name@example.com.";
  if (!/^[+()\d\s-]{7,20}$/.test(v.phone.trim())) e.phone = "Enter a phone number we can reach you on.";
  if (v.link.trim() && !/^https?:\/\/\S+\.\S+$/.test(v.link.trim()))
    e.link = "Enter a full link starting with https://, or leave this blank.";
  if (v.message.length > 3000) e.message = "Keep your note under 3,000 characters.";

  if (!cv || cv.size === 0) e.cv = "Attach your CV.";
  else if (!CV_EXTENSIONS.some((ext) => cv.name.toLowerCase().endsWith(ext))) e.cv = "Your CV must be a PDF or Word file.";
  else if (cv.size > CV_MAX_BYTES) e.cv = "Your CV must be 4 MB or smaller.";
  return e;
}

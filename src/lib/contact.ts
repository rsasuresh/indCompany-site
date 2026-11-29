import { services } from "@/content/services";

export const serviceOptions = [...services.map((s) => s.title), "Not sure yet"];

export type ContactValues = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const emptyContact: ContactValues = { name: "", email: "", company: "", phone: "", service: "", message: "" };

/** Shared by the form (instant feedback) and the API route (never trust the client). */
export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address, like name@company.com.";
  if (v.phone.trim() && !/^[+()\d\s-]{7,20}$/.test(v.phone.trim()))
    e.phone = "Enter a valid phone number, or leave this blank.";
  if (!serviceOptions.includes(v.service)) e.service = "Choose the service you need.";
  if (v.message.trim().length < 20) e.message = "Describe your project in at least 20 characters.";
  if (v.message.length > 5000) e.message = "Keep the description under 5,000 characters.";
  if (v.company.length > 200) e.company = "Keep the company name under 200 characters.";
  return e;
}

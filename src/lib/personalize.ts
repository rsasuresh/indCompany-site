import { services } from "@/content/services";

/**
 * Personalization, shared by the browser and the /api/personalize route.
 *
 * Privacy: the only signals are what the visitor chose in the "What brings you here?"
 * picker, which services they opened, and which pages of this site they visited. They are
 * kept in the visitor's own browser (localStorage) and can be cleared at any time. Nothing
 * that identifies a person is collected or sent.
 */

export const roles = [
  { id: "founder", label: "Founder or startup" },
  { id: "business", label: "Growing business" },
  { id: "enterprise", label: "Enterprise team" },
  { id: "talent", label: "Looking for a job" },
] as const;

export type RoleId = (typeof roles)[number]["id"];

export const nextSteps = ["contact", "portfolio", "services", "careers"] as const;
export type NextStep = (typeof nextSteps)[number];

export type Signals = {
  role: RoleId | null;
  /** Service slug -> how much interest the visitor has shown in it. */
  interests: Record<string, number>;
  /** Pages of this site visited, most recent last. */
  pages: string[];
};

export type Personalization = {
  headline: string;
  message: string;
  /** Three service slugs, best match first. */
  services: string[];
  nextStep: NextStep;
  /** "ai" when written by Claude, "rules" when computed locally. */
  source: "ai" | "rules";
};

export const emptySignals: Signals = { role: null, interests: {}, pages: [] };

export const serviceSlugs = services.map((s) => s.slug);
export const trackedPages = ["/", "/about", "/services", "/portfolio", "/careers", "/contact"];

export const hasSignals = (s: Signals) => s.role !== null || Object.keys(s.interests).length > 0;

/** Services each kind of visitor usually starts with, best first. */
const rolePriors: Record<RoleId, string[]> = {
  founder: ["saas", "mobile-apps", "ui-ux"],
  business: ["websites", "web-apps", "custom-software"],
  enterprise: ["custom-software", "ai-ml", "cloud"],
  talent: ["web-apps", "ai-ml", "mobile-apps"],
};

/** Only keep well-formed signals. Used on the server for every request body. */
export function cleanSignals(input: unknown): Signals {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const role = roles.some((r) => r.id === raw.role) ? (raw.role as RoleId) : null;
  const interests: Record<string, number> = {};
  if (raw.interests && typeof raw.interests === "object") {
    for (const [slug, n] of Object.entries(raw.interests as Record<string, unknown>)) {
      if (serviceSlugs.includes(slug) && typeof n === "number" && Number.isFinite(n) && n > 0) {
        interests[slug] = Math.min(Math.round(n), 50);
      }
    }
  }
  const pages = Array.isArray(raw.pages) ? raw.pages.filter((p): p is string => trackedPages.includes(p as string)).slice(-8) : [];
  return { role, interests, pages };
}

/** Rank services by what the visitor clicked, then by the usual needs of their role. */
export function rankServices(s: Signals): string[] {
  const prior = s.role ? rolePriors[s.role] : [];
  const score = (slug: string) => (s.interests[slug] ?? 0) * 2 + (prior.includes(slug) ? 3 - prior.indexOf(slug) : 0);
  return [...serviceSlugs].sort((a, b) => score(b) - score(a) || serviceSlugs.indexOf(a) - serviceSlugs.indexOf(b)).slice(0, 3);
}

/** Copy and picks computed locally: shown instantly, and whenever the AI is unavailable. */
export function rulesPersonalization(s: Signals): Personalization {
  const picks = rankServices(s);
  const top = services.find((x) => x.slug === picks[0])!;

  if (s.role === "talent") {
    return {
      headline: "Build products people rely on, with a small senior team",
      message: "We hire engineers and designers who like shipping every week. See the open roles, or the kind of work you'd be doing.",
      services: picks,
      nextStep: "careers",
      source: "rules",
    };
  }
  if (!hasSignals(s)) {
    return {
      headline: "Tell us what brings you here, and we'll point you to the right place",
      message: "Pick the option closest to you. The page adapts as you explore, and nothing leaves your browser except anonymous choices.",
      services: picks,
      nextStep: "services",
      source: "rules",
    };
  }
  const byRole: Record<Exclude<RoleId, "talent">, string> = {
    founder: "Get a first version in front of customers fast, without a rewrite later.",
    business: "Replace the spreadsheets and slow pages holding your team back.",
    enterprise: "Modernize core systems and add AI where it saves real hours.",
  };
  return {
    headline: `Your shortlist starts with ${top.title}`,
    message: `${s.role ? byRole[s.role] + " " : ""}Here is where we would start, based on what you've explored so far.`,
    services: picks,
    nextStep: Object.keys(s.interests).length >= 2 ? "contact" : "portfolio",
    source: "rules",
  };
}

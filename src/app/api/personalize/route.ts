import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { cleanSignals, hasSignals, nextSteps, roles, serviceSlugs, type Personalization } from "@/lib/personalize";
import { allow } from "@/lib/rate-limit";

export const runtime = "nodejs";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

/** Built once from the site's own content, so it never varies between requests and caches well. */
const systemPrompt = [
  `You write short personalized copy for the "Made for you" panel on the homepage of ${site.name}, a software development studio.`,
  site.description,
  "",
  "You receive anonymous signals: the visitor's self-selected role (may be null), how much interest they showed in each service (higher = more), and which pages they visited.",
  "Return:",
  "- headline: one warm, specific sentence (max 12 words), addressed to the visitor as 'you'. No exclamation marks, no emojis.",
  "- message: one or two plain sentences (max 40 words) on how the studio could help, grounded only in the services below.",
  "- services: exactly three different service slugs, best match first. Weigh explicit interest most, then the role.",
  "- nextStep: 'careers' for job seekers; 'contact' when interest is strong and focused; 'portfolio' when they are comparing; otherwise 'services'.",
  "Never invent clients, prices, timelines or facts about the visitor. Do not mention tracking or signals.",
  "",
  "Roles: " + roles.map((r) => `${r.id} (${r.label})`).join(", "),
  "",
  "Services:",
  ...services.map((s) => `- ${s.slug}: ${s.title}. ${s.summary} Choose it when: ${s.chooseWhen}`),
].join("\n");

const schema = {
  type: "object",
  properties: {
    headline: { type: "string" },
    message: { type: "string" },
    services: { type: "array", items: { type: "string", enum: serviceSlugs } },
    nextStep: { type: "string", enum: [...nextSteps] },
  },
  required: ["headline", "message", "services", "nextStep"],
  additionalProperties: false,
};

/**
 * Personalized homepage copy. Takes anonymous interest signals and returns a headline,
 * a short message, three recommended services and a next step. The browser shows a
 * locally computed version first and falls back to it if this route fails.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }
  const signals = cleanSignals(body);
  if (!hasSignals(signals)) {
    return NextResponse.json({ message: "Nothing to personalize yet." }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(`personalize:${ip}`, 20, 10 * 60 * 1000)) {
    return NextResponse.json({ message: "Too many requests." }, { status: 429 });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ message: "Personalization is not configured." }, { status: 503 });
  }

  try {
    const response = await client.beta.messages.create(
      {
        model: "claude-opus-5-5",
        max_tokens: 4000,
        // A short, well-defined writing task: low effort keeps it quick and inexpensive.
        output_config: { effort: "low", format: { type: "json_schema", schema } },
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default", // if a request is declined, the API retries it on a suitable model
        system: [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }],
        messages: [{ role: "user", content: JSON.stringify(signals) }],
      },
      { signal: request.signal, timeout: 20_000 },
    );

    if (response.stop_reason !== "end_turn") {
      return NextResponse.json({ message: "No personalization available." }, { status: 502 });
    }
    const text = response.content.find((b) => b.type === "text")?.text ?? "";
    const out = JSON.parse(text) as Omit<Personalization, "source">;

    // Structured output guarantees the shape; still enforce three distinct, known services.
    const picks = [...new Set(out.services.filter((s) => serviceSlugs.includes(s)))].slice(0, 3);
    if (picks.length < 3 || !out.headline.trim() || !out.message.trim()) {
      return NextResponse.json({ message: "No personalization available." }, { status: 502 });
    }

    const result: Personalization = {
      headline: out.headline.trim().slice(0, 140),
      message: out.message.trim().slice(0, 320),
      services: picks,
      nextStep: out.nextStep,
      source: "ai",
    };
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (!request.signal.aborted) console.error("[personalize] request failed", error);
    return NextResponse.json({ message: "No personalization available." }, { status: 502 });
  }
}

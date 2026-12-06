import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { assistantSystemPrompt } from "@/lib/assistant";
import { allow } from "@/lib/rate-limit";

export const runtime = "nodejs";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const MAX_TURNS = 20;
const MAX_CHARS = 2000;

/**
 * Website chat assistant. Receives the conversation so far and streams the reply back
 * as plain text, so the browser can show it word by word.
 */
export async function POST(request: Request) {
  let body: { messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  // Keep only well-formed turns, trimmed to a sane size, starting with the visitor.
  const raw = Array.isArray(body.messages) ? body.messages.slice(-MAX_TURNS) : [];
  const messages: Anthropic.Beta.BetaMessageParam[] = raw
    .filter(
      (m): m is { role: "user" | "assistant"; content: string } =>
        !!m &&
        typeof m === "object" &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ message: "Send a question to get started." }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(`chat:${ip}`, 30, 10 * 60 * 1000)) {
    return NextResponse.json(
      { message: "You've sent a lot of messages. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("[chat] ANTHROPIC_API_KEY is not set (see .env.example).");
    return NextResponse.json({ message: "The assistant is not available right now." }, { status: 503 });
  }

  const stream = client.beta.messages.stream(
    {
      model: "claude-opus-5-5",
      max_tokens: 2048,
      output_config: { effort: "low" }, // short chat answers do not need deep reasoning
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default", // if a request is declined, the API retries it on a suitable model
      system: [{ type: "text", text: assistantSystemPrompt, cache_control: { type: "ephemeral" } }],
      messages,
    },
    { signal: request.signal }, // stop generating when the visitor closes the chat
  );

  const encoder = new TextEncoder();
  const body$ = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("Sorry, I can't help with that. Please contact our team directly."));
        }
      } catch (error) {
        if (!request.signal.aborted) {
          console.error("[chat] stream failed", error);
          controller.enqueue(encoder.encode("\n\nSorry, something went wrong. Please try again in a moment."));
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body$, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

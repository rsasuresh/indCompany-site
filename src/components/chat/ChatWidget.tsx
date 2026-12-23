"use client";

import { ArrowUp, ChatCircleDots, Sparkle, X } from "@phosphor-icons/react/ssr";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/config/site";
import { assistantGreeting, assistantSuggestions } from "@/content/assistant";

type Turn = { role: "user" | "assistant"; content: string };

/** Turns site paths (/contact) and the email address in a reply into links. */
function linkify(text: string): ReactNode[] {
  return text.split(/(\/(?:contact|services|portfolio|careers(?:\/[a-z0-9-]+)?|about)\b|[\w.+-]+@[\w-]+\.[\w.]+)/g).map((part, i) => {
    if (/^\/[a-z]/.test(part))
      return (
        <Link key={i} href={part} className="font-medium underline underline-offset-2">
          {part}
        </Link>
      );
    if (part.includes("@"))
      return (
        <a key={i} href={`mailto:${part}`} className="font-medium underline underline-offset-2">
          {part}
        </a>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Floating AI chat assistant, available on every page. */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [turns]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const history: Turn[] = [...turns, { role: "user", content: question }];
    setTurns([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;
    const write = (content: string) =>
      setTurns((t) => [...t.slice(0, -1), { role: "assistant", content }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        write(data?.message ?? `Sorry, I couldn't answer that. You can reach us at ${site.email}.`);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        write(reply);
      }
      if (!reply.trim()) write(`Sorry, I couldn't answer that. You can reach us at ${site.email}.`);
    } catch {
      if (!controller.signal.aborted) write("Connection lost. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={`${site.name} assistant`}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="flex h-[min(38rem,calc(100dvh-7rem))] w-[min(25rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-float"
          >
            {/* Header: ink panel */}
            <header className="relative overflow-hidden border-b border-line bg-white px-5 pb-5 pt-5 text-fg">
              <div className="relative flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-electric text-on-accent">
                    <Sparkle size={18} weight="fill" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-semibold leading-tight">{site.name} Assistant</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-fg/60">
                      <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                      Online · replies instantly
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="grid size-9 place-items-center rounded-full bg-soft text-muted transition-colors hover:bg-raised hover:text-fg"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Conversation */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              aria-live="polite"
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-soft px-4 py-5"
            >
              <Bubble role="assistant">{assistantGreeting}</Bubble>

              {turns.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {assistantSuggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-line bg-white px-3.5 py-2 text-[13px] text-fg shadow-soft transition-colors hover:border-electric/40 hover:text-electric"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {turns.map((t, i) => (
                <Bubble key={i} role={t.role}>
                  {t.content ? linkify(t.content) : <TypingDots />}
                </Bubble>
              ))}
            </div>

            {/* Composer */}
            <form onSubmit={onSubmit} className="border-t border-line bg-white p-3">
              <div className="flex items-end gap-2 rounded-[1.25rem] border border-line bg-soft px-3 py-2 focus-within:border-electric/50 focus-within:bg-white">
                <label htmlFor="chat-input" className="sr-only">
                  Your message
                </label>
                <textarea
                  id="chat-input"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={2000}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  placeholder="Ask anything about our work…"
                  className="max-h-28 flex-1 resize-none bg-transparent py-1.5 text-[14px] text-fg outline-none placeholder:text-muted [field-sizing:content]"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  aria-label="Send"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-electric text-on-accent transition-opacity disabled:opacity-30"
                >
                  <ArrowUp size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-center text-[11px] text-muted">
                AI assistant. Answers may be imperfect, so{" "}
                <Link href="/contact" className="underline underline-offset-2" onClick={() => setOpen(false)}>
                  talk to our team
                </Link>{" "}
                for anything important.
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Open chat assistant"}
        className="group relative flex h-14 items-center gap-2.5 rounded-full bg-fg pl-4 pr-5 text-white shadow-float transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-fg/85"
      >
        <span className="relative">
          {open ? <X size={20} aria-hidden="true" /> : <ChatCircleDots size={20} weight="fill" aria-hidden="true" />}
        </span>
        <span className="relative text-sm font-medium">{open ? "Close" : "Ask AI"}</span>
      </button>
    </div>
  );
}

function Bubble({ role, children }: { role: Turn["role"]; children: ReactNode }) {
  const mine = role === "user";
  return (
    <div className={mine ? "flex justify-end" : "flex justify-start"}>
      <div
        className={
          mine
            ? "max-w-[85%] whitespace-pre-wrap rounded-[1.25rem] rounded-br-md bg-electric px-4 py-2.5 text-[14px] leading-relaxed text-on-accent"
            : "max-w-[85%] whitespace-pre-wrap rounded-[1.25rem] rounded-bl-md border border-line bg-surface px-4 py-2.5 text-[14px] leading-relaxed text-fg"
        }
      >
        {children}
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <span className="flex gap-1 py-1.5" aria-label="Assistant is typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 animate-bounce rounded-full bg-muted"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  );
}

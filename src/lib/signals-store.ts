"use client";

import { useSyncExternalStore } from "react";
import { emptySignals, trackedPages, type RoleId, type Signals } from "@/lib/personalize";

/**
 * The visitor's personalization signals, kept in their own browser.
 * Any component can read them with useSignals() and they stay in sync across
 * components and open tabs.
 */
const KEY = "cv:signals";
const listeners = new Set<() => void>();
let cache: Signals | null = null;

function read(): Signals {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "null");
    cache = parsed && typeof parsed === "object" ? { ...emptySignals, ...parsed } : emptySignals;
  } catch {
    cache = emptySignals;
  }
  return cache!;
}

function write(next: Signals) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSignals(): Signals {
  return useSyncExternalStore(subscribe, read, () => emptySignals);
}

/** Record interest in a service (opening its details counts more than a glance). */
export function trackInterest(slug: string, weight = 1) {
  const s = read();
  write({ ...s, interests: { ...s.interests, [slug]: Math.min((s.interests[slug] ?? 0) + weight, 50) } });
}

export function trackPage(pathname: string) {
  const page = trackedPages.find((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));
  if (!page) return;
  const s = read();
  if (s.pages.at(-1) === page) return;
  write({ ...s, pages: [...s.pages.filter((p) => p !== page), page].slice(-8) });
}

export function setRole(role: RoleId | null) {
  write({ ...read(), role });
}

export function resetSignals() {
  write(emptySignals);
  try {
    Object.keys(sessionStorage)
      .filter((k) => k.startsWith("cv:p:"))
      .forEach((k) => sessionStorage.removeItem(k));
  } catch {}
}

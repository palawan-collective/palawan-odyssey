"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

export type ShortlistKind = "destination" | "retreat";
export type ShortlistItem = { kind: ShortlistKind; slug: string };

/**
 * The shortlist lives in this browser only (localStorage). It is not an account,
 * not a booking and is never sent anywhere unless the visitor submits an enquiry.
 */
const STORAGE_KEY = "palawan-odyssey.shortlist.v1";
const CHANGE_EVENT = "palawan-odyssey:shortlist";
const EMPTY = "[]";

function readRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function isItem(value: unknown): value is ShortlistItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as ShortlistItem;
  return (
    (item.kind === "destination" || item.kind === "retreat") &&
    typeof item.slug === "string"
  );
}

function parse(raw: string): ShortlistItem[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter(isItem) : [];
  } catch {
    return [];
  }
}

function write(items: ShortlistItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage unavailable (private mode, blocked) — the list simply won't persist.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useShortlist() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => EMPTY);
  const items = useMemo(() => parse(raw), [raw]);

  const has = useCallback(
    (kind: ShortlistKind, slug: string) =>
      items.some((item) => item.kind === kind && item.slug === slug),
    [items],
  );

  const toggle = useCallback((kind: ShortlistKind, slug: string) => {
    const current = parse(readRaw());
    const exists = current.some((item) => item.kind === kind && item.slug === slug);
    write(
      exists
        ? current.filter((item) => !(item.kind === kind && item.slug === slug))
        : [...current, { kind, slug }],
    );
  }, []);

  const remove = useCallback((kind: ShortlistKind, slug: string) => {
    write(
      parse(readRaw()).filter((item) => !(item.kind === kind && item.slug === slug)),
    );
  }, []);

  const clear = useCallback(() => write([]), []);

  return { items, has, toggle, remove, clear };
}

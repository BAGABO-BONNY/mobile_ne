import type { Href } from "expo-router";

export function buildWordDetailHref(word: string): Href {
  const normalized = word.trim().toLowerCase();
  return `/word/${encodeURIComponent(normalized)}` as Href;
}

import type { DictionaryEntry } from "@/types/dictionary";

function normalizeAudioUrl(audio?: string): string | undefined {
  if (!audio?.trim()) return undefined;
  const trimmed = audio.trim();
  if (trimmed.startsWith("//")) return `https:${trimmed}`;
  return trimmed;
}

function normalizeEntry(entry: DictionaryEntry): DictionaryEntry {
  return {
    ...entry,
    phonetics: entry.phonetics.map((phonetic) => ({
      ...phonetic,
      audio: normalizeAudioUrl(phonetic.audio),
    })),
  };
}

export type AudioPronunciation = {
  text?: string;
  audioUrl: string;
};

/** Activity 3.1 — phonetics that include a valid audio URL from the API. */
export function getAudioPronunciations(entry: DictionaryEntry): AudioPronunciation[] {
  const seen = new Set<string>();
  const results: AudioPronunciation[] = [];

  for (const phonetic of entry.phonetics) {
    const audioUrl = normalizeAudioUrl(phonetic.audio);
    if (!audioUrl || seen.has(audioUrl)) continue;

    seen.add(audioUrl);
    results.push({
      text: phonetic.text?.trim() || undefined,
      audioUrl,
    });
  }

  return results;
}

/** Activity 3.6 — true when the API returned at least one pronunciation URL. */
export function hasAudioPronunciation(entry: DictionaryEntry): boolean {
  return getAudioPronunciations(entry).length > 0;
}

export function normalizeDictionaryEntry(entry: DictionaryEntry): DictionaryEntry {
  return normalizeEntry(entry);
}

export function getPrimaryPhoneticText(entry: DictionaryEntry): string | undefined {
  return (
    entry.phonetic ??
    entry.phonetics.find((phonetic) => phonetic.text)?.text
  );
}

export { normalizeAudioUrl };

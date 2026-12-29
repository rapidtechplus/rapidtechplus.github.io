/**
 * Carries a brief from the homepage box to the contact form. Session storage
 * only: the text never enters a URL and disappears with the tab. Storage can
 * be unavailable (private modes, blocked cookies); the form then opens empty.
 */
const KEY = "rtp-brief";

export type Brief = { type: string; text: string };

export function saveBrief(brief: Brief): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(brief));
  } catch {
    // Nothing to recover: the visitor can still type on the contact page.
  }
}

export function readBrief(): Brief | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (
      typeof value === "object" &&
      value !== null &&
      "type" in value &&
      "text" in value &&
      typeof value.type === "string" &&
      typeof value.text === "string"
    ) {
      return { type: value.type, text: value.text };
    }
  } catch {
    // Unreadable or malformed: treat it as no brief.
  }
  return null;
}

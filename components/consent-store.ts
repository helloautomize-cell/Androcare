export const CONSENT_KEY = "ac-consent";
export const CONSENT_EVENT = "ac-consent-change";

export type Consent = { preferences?: boolean; analytics?: boolean; ts?: number };

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

export function writeConsent(c: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...c, ts: Date.now() }));
  } catch {
    /* storage blocked */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

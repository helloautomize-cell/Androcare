"use client";

import { useEffect, useState } from "react";
import { CONSENT_EVENT, readConsent, writeConsent } from "@/components/consent-store";

/** First-visit notice: analytics stays off until the visitor chooses Allow analytics. */
export function CookieNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const check = () => setOpen(readConsent() === null && !location.pathname.startsWith("/cookie-settings"));
    check();
    window.addEventListener(CONSENT_EVENT, check);
    return () => window.removeEventListener(CONSENT_EVENT, check);
  }, []);

  if (!open) return null;

  const choose = (analytics: boolean) => {
    const prev = readConsent();
    writeConsent({ preferences: prev?.preferences !== false, analytics });
    setOpen(false);
  };

  return (
    <section className="ck-note" role="region" aria-label="Cookie notice">
      <p>
        <b>Can we count visits?</b> We would like to use Google Analytics to see which pages help patients. It only runs if
        you allow it, it never gets your name, phone number or health details, and you can change your mind any time.{" "}
        <a href="/cookie-settings/">Cookie settings</a> · <a href="/privacy-policy/#website">Privacy policy</a>
      </p>
      <div className="ck-acts">
        <button type="button" className="btn btn-c ck-btn" onClick={() => choose(true)}>
          Allow analytics
        </button>
        <button type="button" className="btn ck-btn ck-no" onClick={() => choose(false)}>
          Essential only
        </button>
      </div>
    </section>
  );
}

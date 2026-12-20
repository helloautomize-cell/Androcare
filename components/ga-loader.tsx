"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, readConsent } from "@/components/consent-store";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-RNX6BHX231";

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/** Loads Google Analytics 4 only after the visitor has switched analytics on. */
export function GaLoader() {
  useEffect(() => {
    const load = () => {
      if (readConsent()?.analytics !== true) return;
      if (document.getElementById("ga4")) return;
      const w = window as GtagWindow;
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
      w.gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      w.gtag("js", new Date());
      w.gtag("config", GA_ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
      const s = document.createElement("script");
      s.id = "ga4";
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
    };
    load();
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === "ac-consent") load();
    };
    window.addEventListener(CONSENT_EVENT, load);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(CONSENT_EVENT, load);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  return null;
}

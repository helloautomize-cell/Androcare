"use client";

import { useEffect } from "react";

/** Sends call and WhatsApp taps to GA4 as call_click and whatsapp_click (only once GA4 has loaded). */
export function LeadClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const w = window as Window & { gtag?: (...args: unknown[]) => void };
      if (!w.gtag) return;
      if (href.startsWith("tel:")) w.gtag("event", "call_click", { link_url: href, page_path: location.pathname });
      else if (/wa\.me|api\.whatsapp\.com|whatsapp:\/\//.test(href)) w.gtag("event", "whatsapp_click", { page_path: location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}

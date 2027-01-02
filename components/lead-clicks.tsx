"use client";

import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;

const WHATSAPP = /wa\.me|api\.whatsapp\.com|whatsapp:\/\//;

/** Adds the page name to a pre-filled WhatsApp message, so the clinic knows which page it came from. */
function addPageName(a: HTMLAnchorElement) {
  try {
    const url = new URL(a.href);
    const text = url.searchParams.get("text") || "Hello Androcare, I would like to book a consultation.";
    if (text.includes("\nPage: ")) return;
    const page = location.pathname === "/" ? "Home" : document.title.split(" | ")[0];
    url.searchParams.delete("text");
    a.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text}\nPage: ${page}`)}`;
  } catch {
    /* keep the original link */
  }
}

/**
 * Sends click_call, click_whatsapp, book_click and form_submit with the page path.
 * Events go out only after the visitor has allowed analytics.
 */
export function LeadClicks() {
  useEffect(() => {
    const send = (name: string) => {
      const gtag = (window as Window & { gtag?: Gtag }).gtag;
      gtag?.("event", name, { page_path: location.pathname });
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (a.id === "sxGo") send("form_submit");
      else if (href.startsWith("tel:")) send("click_call");
      else if (WHATSAPP.test(href)) {
        addPageName(a);
        send("click_whatsapp");
      } else if (href.endsWith("#book")) send("book_click");
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}

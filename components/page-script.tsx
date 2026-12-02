"use client";

import { useEffect, useRef } from "react";

/**
 * Runs page behaviour scripts once the server-rendered HTML is in the DOM.
 */
export function PageScript({ js, slug }: { js: string; slug: string }) {
  const ranFor = useRef<{ js: string; slug: string } | null>(null);
  useEffect(() => {
    if (!js || (ranFor.current?.js === js && ranFor.current.slug === slug)) return;
    ranFor.current = { js, slug };
    const el = document.createElement("script");
    el.dataset.page = slug;
    el.textContent = js;
    document.body.appendChild(el);
    return () => {
      el.remove();
    };
  }, [js, slug]);
  return null;
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Runs page behaviour scripts once the server-rendered HTML is in the DOM.
 */
export function PageScript({ slug }: { slug: string }) {
  const ranFor = useRef<string | null>(null);
  useEffect(() => {
    if (ranFor.current === slug) return;
    ranFor.current = slug;
    const el = document.createElement("script");
    el.dataset.page = slug;
    el.src = `/page-js/${slug}/`;
    document.body.appendChild(el);
    return () => {
      el.remove();
    };
  }, [slug]);
  return null;
}

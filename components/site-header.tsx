"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { careAreas, treatmentColumns, treatmentGroupsFlat, mainLinks, clinicLinks, whatsappBookingUrl, whatsappQuestionUrl } from "@/lib/navigation";
import { site } from "@/lib/site";
import { Icon } from "@/components/icon";

function useTextSize() {
  const [big, setBig] = useState(false);
  useEffect(() => {
    try {
      const consentRaw = localStorage.getItem("ac-consent");
      let prefOk = true;
      if (consentRaw) { try { prefOk = JSON.parse(consentRaw).preferences !== false; } catch { /* ignore */ } }
      const legacy = localStorage.getItem("androcare-textsize");
      if (legacy && prefOk) { try { localStorage.setItem("ac-textsize", legacy); localStorage.removeItem("androcare-textsize"); } catch { /* ignore */ } }
      if (localStorage.getItem("ac-textsize") === "big") {
        setBig(true);
        document.body.classList.add("big");
      }
    } catch { /* private mode */ }
  }, []);
  const apply = useCallback((next: boolean) => {
    setBig(next);
    document.body.classList.toggle("big", next);
    try {
      const consentRaw = localStorage.getItem("ac-consent");
      let prefOk = true;
      if (consentRaw) { try { prefOk = JSON.parse(consentRaw).preferences !== false; } catch { /* ignore */ } }
      if (prefOk) localStorage.setItem("ac-textsize", next ? "big" : "normal");
    } catch { /* ignore */ }
  }, []);
  return { big, apply };
}

function Chevron() {
  return (
    <svg className="sn-chev" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CareMenu({ close, pathname }: { close: () => void; pathname: string }) {
  return (
    <>
      <div className="sn-col sn-col2">
        <span className="sn-k">Care areas</span>
        <div className="sn-hubgrid">
          {careAreas.map((c) => (
            <a key={c.href} className="sn-hub" href={c.href} onClick={close} aria-current={pathname === c.href ? "page" : undefined}>
              <span className="sn-ic"><Icon name={c.icon} /></span>
              <span className="sn-t"><b>{c.title}</b><small>{c.description}</small></span>
            </a>
          ))}
        </div>
      </div>
      <div className="sn-feat">
        <span className="sn-k">Not sure where to start?</span>
        <b>Start with what worries you.</b>
        <p>Pick a concern and see which care area fits, in plain words.</p>
        <a className="sn-fb" href="/#concerns" onClick={close}>Find your concern <Icon name="arrow" /></a>
        <a className="sn-fw" href={whatsappQuestionUrl} target="_blank" rel="noopener"><Icon name="wa" />Ask on WhatsApp</a>
      </div>
    </>
  );
}

function TreatmentsMenu({ close, pathname }: { close: () => void; pathname: string }) {
  return (
    <>
      {treatmentColumns.map((col, ci) => (
        <div className="sn-col" key={ci}>
          {col.map((g) => (
            <div className="sn-tg" key={g.group}>
              <span className="sn-tk"><Icon name={g.icon} />{g.group}</span>
              {g.items.map((it) => (
                <a key={it.href} className="sn-g" href={it.href} onClick={close} aria-current={pathname === it.href ? "page" : undefined}>
                  <span className="sn-gi"><Icon name={it.icon} /></span>
                  <span className="sn-gl">{it.label}</span>
                  <Icon name="arrow" className="ic sn-arr" />
                </a>
              ))}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

type MenuId = "care" | "treat";

export function SiteHeader() {
  const pathname = usePathname();
  const { big, apply } = useTextSize();

  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mountedMenu, setMountedMenu] = useState<MenuId | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unmountTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<Record<MenuId, HTMLButtonElement | null>>({ care: null, treat: null });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerUnmount = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const openDrop = useCallback((id: MenuId) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    if (unmountTimer.current) clearTimeout(unmountTimer.current);
    setMountedMenu(id);
    requestAnimationFrame(() => setOpenMenu(id));
  }, []);
  const closeDrop = useCallback((immediate = false) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    const drop = () => {
      setOpenMenu(null);
      if (unmountTimer.current) clearTimeout(unmountTimer.current);
      unmountTimer.current = setTimeout(() => setMountedMenu(null), 260);
    };
    if (immediate) { drop(); return; }
    hoverTimer.current = setTimeout(drop, 180);
  }, []);

  const openDrawer = useCallback(() => {
    if (drawerUnmount.current) clearTimeout(drawerUnmount.current);
    setDrawerMounted(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setDrawerOpen(true)));
  }, []);
  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    if (drawerUnmount.current) clearTimeout(drawerUnmount.current);
    drawerUnmount.current = setTimeout(() => setDrawerMounted(false), 460);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames = [...document.querySelectorAll<HTMLElement>(".im,.imgb")];
    if (!frames.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      }),
      { threshold: 0.18, rootMargin: "0px 0px -4% 0px" }
    );
    frames.forEach((frame) => {
      if (frame.classList.contains("in")) return;
      if (frame.getBoundingClientRect().top < window.innerHeight * 0.9) frame.classList.add("in");
      else io.observe(frame);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (openMenu && rootRef.current && !rootRef.current.contains(e.target as Node)) closeDrop(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openMenu) { closeDrop(true); btnRefs.current[openMenu]?.focus(); }
        if (drawerOpen) closeDrawer();
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onDocClick); document.removeEventListener("keydown", onKey); };
  }, [openMenu, drawerOpen, closeDrop, closeDrawer]);

  useEffect(() => {
    document.documentElement.classList.toggle("sn-lock", drawerOpen);
    if (drawerOpen) {
      const t = setTimeout(() => drawerRef.current?.querySelector<HTMLButtonElement>(".sn-x")?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [drawerOpen]);

  const isActive = (href: string) => pathname === href;
  const careActive = careAreas.some((c) => c.href === pathname);
  const treatActive = treatmentGroupsFlat.some((g) => g.items.some((it) => it.href === pathname));

  const dropProps = (id: MenuId) => ({
    onMouseEnter: () => openDrop(id),
    onMouseLeave: () => closeDrop(),
  });

  return (
    <>
      <div className="util" role="region" aria-label="Clinic quick information">
        <div className="wrap">
          <span>Medical emergency? Call <b>108</b> or <b>112</b></span>
          <span className="hm">OPD by appointment</span>
          <span className="hm">{site.phones[0].display}</span>
          <span className="sp"></span><span className="hm">Text size</span>
          <button type="button" id="tsA" aria-label="A normal text size" aria-pressed={!big} onClick={() => apply(false)}>A</button>
          <button type="button" id="tsB" aria-label="A+ larger text size" aria-pressed={big} onClick={() => apply(true)}>A+</button>
        </div>
      </div>

      <header className={`hdr${scrolled ? " s" : ""}`} id="hdr" ref={rootRef}>
        <div className="wrap hdr-in">
          <a href="/" className="logo" aria-label="Androcare home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/androcare-logo.svg" alt="Androcare" width={150} height={35} />
          </a>
          <nav className="nav sn" aria-label="Main">
            <a href="/" aria-current={isActive("/") ? "page" : undefined}>Home</a>
            <div className="sn-dd" {...dropProps("care")}>
              <button
                type="button"
                className={`sn-care${careActive ? " sn-on" : ""}`}
                ref={(el) => { btnRefs.current.care = el; }}
                aria-expanded={openMenu === "care"}
                aria-controls="snMega"
                onClick={(e) => { e.stopPropagation(); if (openMenu === "care") closeDrop(true); else openDrop("care"); }}
              >
                Care areas <Chevron />
              </button>
              {mountedMenu === "care" ? (
                <div className={`sn-mega${openMenu === "care" ? " open" : ""}`} id="snMega">
                  <CareMenu close={() => closeDrop(true)} pathname={pathname} />
                </div>
              ) : null}
            </div>
            <div className="sn-dd" {...dropProps("treat")}>
              <button
                type="button"
                className={`sn-care${treatActive ? " sn-on" : ""}`}
                ref={(el) => { btnRefs.current.treat = el; }}
                aria-expanded={openMenu === "treat"}
                aria-controls="snTreat"
                onClick={(e) => { e.stopPropagation(); if (openMenu === "treat") closeDrop(true); else openDrop("treat"); }}
              >
                Treatments <Chevron />
              </button>
              {mountedMenu === "treat" ? (
                <div className={`sn-mega sn-tmega${openMenu === "treat" ? " open" : ""}`} id="snTreat">
                  <TreatmentsMenu close={() => closeDrop(true)} pathname={pathname} />
                </div>
              ) : null}
            </div>
            {mainLinks.map((l) => (
              <a key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined}>{l.label}</a>
            ))}
          </nav>
          <a className="btn btn-c hdr-cta" href="#book">
            Book a visit <span className="o"><Icon name="arrowur" /></span>
          </a>
          <button
            type="button"
            className="sn-burger"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="snDrawer"
            onClick={openDrawer}
          >
            <i /><i /><i />
          </button>
          <div className="prog" id="prog" aria-hidden="true" />
        </div>
      </header>

      {drawerMounted ? (
      <div className={`sn-drawer${drawerOpen ? " open" : ""}`} id="snDrawer" ref={drawerRef}>
        <div className="sn-scrim" onClick={closeDrawer} />
        <div className="sn-sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sn-sh">
            <b>Menu</b>
            <button type="button" className="sn-x" aria-label="Close menu" onClick={closeDrawer}><i /><i /></button>
          </div>
          <a className="sn-top" href="/" onClick={closeDrawer}>Home <Icon name="arrow" /></a>
          <span className="sn-k">Care areas</span>
          <div className="sn-list">
            {careAreas.map((c) => (
              <a key={c.href} className="sn-hub" href={c.href} onClick={closeDrawer} aria-current={pathname === c.href ? "page" : undefined}>
                <span className="sn-ic"><Icon name={c.icon} /></span>
                <span className="sn-t"><b>{c.title}</b><small>{c.description}</small></span>
              </a>
            ))}
          </div>
          <span className="sn-k">Treatments</span>
          <div className="sn-accs">
            {treatmentGroupsFlat.map((g) => {
              const hasCurrent = g.items.some((it) => it.href === pathname);
              return (
                <details className="sn-acc" key={g.group} open={hasCurrent || undefined}>
                  <summary><Icon name={g.icon} />{g.group}<span>{g.items.length}</span></summary>
                  <div className="sn-list">
                    {g.items.map((it) => (
                      <a key={it.href} className="sn-g" href={it.href} onClick={closeDrawer} aria-current={pathname === it.href ? "page" : undefined}>
                        <span className="sn-gi"><Icon name={it.icon} /></span>
                        <span className="sn-gl">{it.label}</span>
                        <Icon name="arrow" className="ic sn-arr" />
                      </a>
                    ))}
                  </div>
                </details>
              );
            })}
          </div>
          <span className="sn-k">About the clinic</span>
          <div className="sn-row">
            {clinicLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={closeDrawer}>{l.label}</a>
            ))}
          </div>
          <div className="sn-cta">
            <a className="btn btn-c" href={whatsappBookingUrl} target="_blank" rel="noopener">
              Book on WhatsApp <span className="o"><Icon name="wa" /></span>
            </a>
            <a className="sn-call" href={`tel:${site.phones[0].e164}`}><Icon name="phone" />{site.phones[0].display}</a>
          </div>
          <p className="sn-em">Medical emergency? Call 108 or 112.</p>
        </div>
      </div>
      ) : null}
    </>
  );
}

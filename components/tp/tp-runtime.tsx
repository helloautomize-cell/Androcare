"use client";

import { useEffect } from "react";

type GaugeMetric = {
  label: string; unit: string; min: number; max: number; step: number; val: number; ref: string;
  zones: [number, string, string][];
};

/**
 * Treatment-guide behavior runtime. Attaches widget behaviors to the
 * server-rendered markup and cleans listeners and observers up on unmount.
 */
export function TpRuntime() {
  useEffect(() => {
    const $ = (s: string) => document.querySelector(s) as HTMLElement | null;
    const $$ = (s: string) => [...document.querySelectorAll(s)] as HTMLElement[];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];
    const on = (el: EventTarget, ev: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      el.addEventListener(ev, fn, opts);
      cleanups.push(() => el.removeEventListener(ev, fn, opts));
    };

    // .js class + reduced-motion svg pause (from common.js)
    const root = document.documentElement;
    if (!RM) root.classList.add("js");
    else document.querySelectorAll("svg").forEach((v) => (v as SVGSVGElement).pauseAnimations?.());

    // reveal on scroll
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    $$(".tp-up,.tp-fig,.tp-chart,.tp-mx,.tp-cal,.tp-track,.tp-bento").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // bento spotlight follows the pointer
    $$(".tp-bc").forEach((c) => {
      on(c, "pointermove", ((e: PointerEvent) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", `${e.clientX - r.left}px`);
        c.style.setProperty("--my", `${e.clientY - r.top}px`);
      }) as EventListener);
    });

    // dots: light the first N
    $$(".tp-dots").forEach((d) => {
      const n = +getComputedStyle(d).getPropertyValue("--on") || 0;
      [...d.children].forEach((c, k) => {
        if (k < n) {
          c.classList.add("on");
          (c as HTMLElement).style.transitionDelay = k * 0.12 + "s";
        }
      });
    });

    // scrollspy + ring + shell progress bar
    const links = $$("#tpToc a");
    const secs = links.map((a) => document.querySelector(a.getAttribute("href")!));
    const art = $(".tp-article");
    const ring = $("#tpRing") as unknown as SVGCircleElement | null;
    const pct = $("#tpPct");
    const prog = $("#prog");
    const spy = () => {
      let cur = 0;
      secs.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = i;
      });
      links.forEach((a, i) => a.classList.toggle("on", i === cur));
      const onEl = links[cur];
      if (onEl && innerWidth <= 1100) {
        const ol = onEl.closest("ol")!;
        const l = onEl.offsetLeft - ol.clientWidth / 2 + onEl.clientWidth / 2;
        if (Math.abs(ol.scrollLeft - l) > 30) ol.scrollTo({ left: l, behavior: RM ? "auto" : "smooth" });
      }
      if (art && ring) {
        const r = art.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.5 - r.top) / r.height));
        (ring as unknown as HTMLElement).style.strokeDashoffset = String(100 - p * 100);
        if (pct) pct.textContent = Math.round(p * 100) + "%";
      }
      if (prog) {
        const max = document.documentElement.scrollHeight - innerHeight;
        prog.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
      }
    };
    let tk = false;
    const onScroll = () => {
      if (!tk) {
        tk = true;
        requestAnimationFrame(() => {
          spy();
          tk = false;
        });
      }
    };
    on(window, "scroll", onScroll, { passive: true });
    on(window, "resize", onScroll);
    spy();

    // hotspots
    const cap = $("#tpWhatCap");
    if (cap) {
      $$(".tp-hs").forEach((b) => {
        on(b, "click", () => {
          $$(".tp-hs").forEach((x) => x.classList.toggle("on", x === b));
          cap.textContent = b.dataset.t || "";
        });
      });
    }

    // tick list
    const tw = $("#tpTick");
    if (tw) {
      const tb = $$("#tpTick button");
      const tn = $("#tpTickN");
      const tt = $("#tpTickT");
      const M = JSON.parse(tw.dataset.msg || "[]") as string[];
      const tick = () => {
        const n = tb.filter((b) => b.getAttribute("aria-pressed") === "true").length;
        if (tn) tn.textContent = n + " of " + tb.length;
        if (tt) tt.textContent = n === 0 ? M[0] : n < 3 ? M[1] : M[2];
      };
      tb.forEach((b) =>
        on(b, "click", () => {
          b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true" ? "true" : "false");
          tick();
        })
      );
    }

    // fit picker
    const fo = $$("#tpFit .tp-fit-opts button");
    const cy = $(".tp-col.yes");
    const cn = $(".tp-col.no");
    const out = $("#tpFitOut");
    fo.forEach((b) =>
      on(b, "click", () => {
        fo.forEach((x) => x.classList.toggle("on", x === b));
        const col = b.dataset.v === "yes" ? cy : cn;
        [cy, cn].forEach((c) => {
          if (!c) return;
          c.classList.toggle("act", c === col);
          c.querySelectorAll(".tp-chipin").forEach((x) => x.remove());
        });
        const ch = document.createElement("div");
        ch.className = "tp-chipin";
        ch.textContent = b.textContent || "";
        col?.append(ch);
        if (out) out.textContent = b.dataset.t || "";
      })
    );

    // gauge
    const gd = $("#tpGdata");
    if (gd) {
      const M = JSON.parse(gd.textContent || "[]") as GaugeMetric[];
      const tabs = $$("#tpGauge .tp-gtabs button");
      const r = $("#tpGr") as HTMLInputElement | null;
      const bar = $("#tpGbar");
      const gv = $("#tpGv"), gu = $("#tpGu"), go = $("#tpGo"), gref = $("#tpGref");
      const mn = $("#tpGmin"), mx = $("#tpGmax");
      let m = M[0];
      const fmt = (v: number) => (+v).toFixed(m.step < 0.1 ? 2 : m.step < 1 ? 1 : 0);
      const upd = () => {
        if (!r || !bar) return;
        const v = +r.value;
        if (gv) gv.textContent = fmt(v);
        const p = ((v - m.min) / (m.max - m.min)) * 100;
        (bar.querySelector("em") as HTMLElement | null)?.style.setProperty("left", p + "%");
        const z = m.zones.find((z) => v <= z[0]) || m.zones[m.zones.length - 1];
        if (go) {
          go.textContent = z[2];
          go.className = "tp-gout" + (z[1] === "lo" || z[1] === "mid" ? " lo" : "");
        }
      };
      const load = (i: number) => {
        m = M[i];
        tabs.forEach((t, k) => t.setAttribute("aria-selected", k === i ? "true" : "false"));
        if (!r || !bar) return;
        r.min = String(m.min);
        r.max = String(m.max);
        r.step = String(m.step);
        r.value = String(m.val);
        if (gu) gu.textContent = m.unit;
        if (mn) mn.textContent = m.min + " " + m.unit;
        if (mx) mx.textContent = m.max + " " + m.unit;
        if (gref) gref.textContent = m.ref;
        let last = m.min;
        bar.innerHTML =
          m.zones
            .map((z) => {
              const w = ((Math.min(z[0], m.max) - last) / (m.max - m.min)) * 100;
              last = Math.min(z[0], m.max);
              return '<i class="' + z[1] + '" style="width:' + w + '%"></i>';
            })
            .join("") + "<em></em>";
        upd();
      };
      tabs.forEach((t, i) => on(t, "click", () => load(i)));
      if (r) on(r, "input", upd);
      load(0);
    }

    // track
    const tr = $("#tpTrack");
    if (tr) {
      const ns = $$("#tpTrack .tp-trn");
      const to = $("#tpTrOut");
      ns.forEach((b, i) => {
        b.style.transitionDelay = (RM ? 0 : i * 60) + "ms";
        on(b, "click", () => {
          ns.forEach((x) => x.classList.toggle("on", x === b));
          if (to) to.innerHTML = b.dataset.t || "";
        });
      });
    }

    // procedure pin steps
    const pin = $("#tpProc");
    const steps = $$(".tp-step");
    if (pin && steps.length) {
      const sio = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              steps.forEach((s) => s.classList.toggle("on", s === e.target));
              pin.dataset.s = (e.target as HTMLElement).dataset.s;
            }
          }),
        { rootMargin: "-45% 0px -45% 0px" }
      );
      steps.forEach((s) => sio.observe(s));
      cleanups.push(() => sio.disconnect());
    }

    // sortable comparison matrix
    const mxx = $("#tpMx");
    if (mxx) {
      $$("#tpSort button").forEach((b) =>
        on(b, "click", () => {
          $$("#tpSort button").forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
          const rows = [...mxx.querySelectorAll<HTMLElement>(".tp-mr:not(.tp-mh)")];
          const first = new Map(rows.map((r) => [r, r.getBoundingClientRect().top]));
          const k = b.dataset.k!;
          rows
            .sort((a, c) => +(a.dataset[k] ?? 0) - +(c.dataset[k] ?? 0))
            .forEach((r) => mxx.append(r));
          if (!RM)
            rows.forEach((r) => {
              const d = (first.get(r) ?? 0) - r.getBoundingClientRect().top;
              if (d) {
                r.style.transition = "none";
                r.style.transform = "translateY(" + d + "px)";
                requestAnimationFrame(() => {
                  r.style.transition = "";
                  r.style.transform = "";
                });
              }
            });
        })
      );
    }

    // recovery calendar
    const cal = $("#tpCal");
    if (cal) {
      const C = JSON.parse(cal.dataset.notes || "{}") as Record<string, string>;
      const g = $("#tpCalG"), cd = $("#tpCalD"), ct = $("#tpCalT");
      if (g) {
        const note = (d: number) => {
          let k = d;
          while (k > 0 && !C[k]) k--;
          return C[d] ? C[d] : "Continuing to heal. " + (C[k] || "");
        };
        const buttons: HTMLButtonElement[] = [];
        for (let d = 1; d <= 28; d++) {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = String(d);
          if (C[d]) b.className = "m";
          b.style.transitionDelay = (RM ? 0 : d * 18) + "ms";
          b.onclick = () => {
            g.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
            if (cd) cd.textContent = "Day " + d;
            if (ct) ct.textContent = note(d);
          };
          g.append(b);
          buttons.push(b);
        }
        buttons[0]?.click();
        const cio = new IntersectionObserver((es, o) => {
          if (es[0].isIntersecting) {
            o.disconnect();
            setTimeout(() => g.querySelectorAll("button").forEach((b) => (b.style.transitionDelay = "")), 1400);
          }
        });
        cio.observe(cal);
        cleanups.push(() => {
          cio.disconnect();
          buttons.forEach((b) => b.remove());
        });
      }
    }

    // magnetic buttons (from common.js)
    if (!RM && matchMedia("(pointer:fine)").matches) {
      $$(".mag").forEach((b) => {
        const move = (e: Event) => {
          const me = e as MouseEvent;
          const r = b.getBoundingClientRect();
          b.style.transform =
            "translate(" + (me.clientX - r.left - r.width / 2) * 0.18 + "px," + (me.clientY - r.top - r.height / 2) * 0.25 + "px)";
        };
        const leave = () => (b.style.transform = "");
        on(b, "mousemove", move);
        on(b, "mouseleave", leave);
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
      root.classList.remove("js");
    };
  }, []);

  return null;
}

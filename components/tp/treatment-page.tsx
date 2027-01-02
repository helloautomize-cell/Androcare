import type { ReactNode } from "react";
import type { TreatmentPage, TreatmentArt } from "@/lib/treatment";
import { waLink, SECTION_ORDER } from "@/lib/treatment";
import { site } from "@/lib/site";
import { treatmentImages, type PlacedImg } from "@/lib/treatment-images";
import { TpRuntime } from "./tp-runtime";

const D = ["", " d1", " d2", " d3"];

/** Converts numbered citation markers into citation links. */
function refsHtml(t: string): string {
  return t.replace(/\[\[(\d+)\]\]/g, (_m, n) => `<a class="tp-ref" href="#src-${n}">${n}</a>`);
}

/** Render trusted copy (from the page JSON) with citation links as HTML. */
function T({ t, className, as: Tag = "p" }: { t: string; className?: string; as?: "p" | "span" | "em" | "li" }) {
  // Content is trusted editorial data.
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: refsHtml(t) }} />;
}

/** Sprite icon reference. */
function Ic({ n, style }: { n: string; style?: React.CSSProperties }) {
  return (
    <svg className="ic" style={style} aria-hidden="true">
      <use href={`#i-${n}`} />
    </svg>
  );
}

/** Heading with accent span. */
function ac(h: [string, string], cls = "tp-ac"): ReactNode {
  return (
    <>
      {h[0]} <span className={cls}>{h[1]}</span>
    </>
  );
}


function PlacedImage({ img }: { img: PlacedImg }) {
  return (
    <figure className="p3 tp-up">
      <div className="im">
        <picture>
          <source srcSet={`${img.base}.webp`} type="image/webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${img.base}.jpg`}
            alt={img.alt}
            width={img.w}
            height={img.h}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 900px) calc(100vw - 36px), 720px"
          />
        </picture>
      </div>
    </figure>
  );
}

function HeroMedia({ img }: { img: PlacedImg }) {
  const doctor = img.base.includes("/doctors/");
  return (
    <div className="p8-wrap tp-hero-media">
      <figure className={`im p8${img.h > img.w ? " tall" : ""}`}>
        <picture>
          <source srcSet={`${img.base}.webp`} type="image/webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${img.base}.jpg`}
            alt={img.alt}
            width={img.w}
            height={img.h}
            decoding="async"
            fetchPriority="high"
            sizes="(max-width: 900px) calc(100vw - 36px), 560px"
            style={{ objectPosition: doctor ? "50% 18%" : "50% 50%" }}
          />
        </picture>
      </figure>
    </div>
  );
}

/** Eyebrow and h2 opening of a section. */
function SecHead({ eb, h2 }: { eb: string; h2: [string, string] }) {
  return (
    <>
      <span className="eb tp-up">
        <span className="b" />
        {eb}
      </span>
      <h2 className="tp-h2 tp-up">{ac(h2)}</h2>
    </>
  );
}

function Paras({ items, cls = "tp-up", lead = false }: { items: string[]; cls?: string; lead?: boolean }) {
  return (
    <>
      {items.map((p, i) => (
        <T key={i} t={p} className={cls + (i === 0 && lead ? " tp-lead" : "")} />
      ))}
    </>
  );
}

/** Converts legacy .html hrefs to trailing-slash routes. */
export function href(h: string): string {
  if (h === "index.html") return "/";
  if (h.endsWith(".html")) return "/" + h.replace(/\.html$/, "/");
  return h;
}

export function TreatmentPageView({ P, art, slugKey = "" }: { P: TreatmentPage; art: TreatmentArt; slugKey?: string }) {
  const secs = SECTION_ORDER.filter((k) => k in P && P[k as keyof TreatmentPage]);
  const timg = treatmentImages[slugKey];
  const tocLabel = (k: string) =>
    k === "quick" ? "In 60 seconds" : ((P[k as keyof TreatmentPage] as { toc?: string })?.toc ?? "");

  return (
    <main id="top" className="tp tp2">
      {/* hero */}
      <section className="tp-hero">
        <div className="wrap tp-hero-in">
          <div className="tp-hero-copy">
            <nav className="fh-crumb tp-up" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <a href={href(P.hub[0])}>{P.hub[1]}</a>
              <span>/</span>
              <b>{P.crumb}</b>
            </nav>
            <span className="tp-kick tp-up">
              <Ic n="file" />
              Treatment guide
            </span>
            <h1 className="tp-h1 tp-up">{ac(P.h1)}</h1>
            <p className="tp-dek tp-up">{P.dek}</p>
            <div className="tp-by tp-up">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/doctors/dr-g-rahul-reddy-avatar.webp" alt="" width={800} height={800} loading="lazy" decoding="async" />
              <div>
                <b>Medically reviewed by Dr. G. Rahul Reddy</b>
                <span>Consultant andrologist · Updated {P.updated ?? "2 January 2027"} · {P.read} minute read</span>
              </div>
            </div>
            <p className="tp-where tp-up">
              Treated by <a href="/dr-rahul-reddy/">{site.person[0].name}</a> at Androcare, Road No. 70, Jubilee Hills, Hyderabad. {site.hoursDisplay}.{" "}
              <a href={`tel:${site.phones[0].e164}`}>Call {site.phones[0].display}</a>
            </p>
          </div>
          <aside className={`tp-glance tp-up${timg?.hero ? " has-media" : ""}`} aria-label="At a glance">
            {timg?.hero ? <HeroMedia img={timg.hero} /> : <div className="tp-lens" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art.lens }} />}
            <div className="tp-gcard">
              <span className="tp-gk">At a glance</span>
              <dl>
                {P.glance.map(([icn, k, v]) => (
                  <div key={k}>
                    <dt>
                      <Ic n={icn} />
                      {k}
                    </dt>
                    <dd>
                      <T t={v} as="span" />
                    </dd>
                  </div>
                ))}
              </dl>
              <a className="btn btn-c mag tp-gbtn" href={waLink(P.wa)} target="_blank" rel="noopener">
                {P.ask}{" "}
                <span className="o">
                  <Ic n="wa" />
                </span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <div className="wrap tp-body">
        <aside className="tp-rail" aria-label="On this page">
          <div className="tp-rail-in">
            <div className="tp-ring" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="19" fill="none" stroke="#E3EAED" strokeWidth="3" />
                <circle
                  id="tpRing"
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  stroke="#1C6E8A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset="100"
                  transform="rotate(-90 22 22)"
                />
              </svg>
              <span id="tpPct">0%</span>
            </div>
            <span className="tp-rail-k">On this page</span>
            <ol id="tpToc">
              {secs.map((k) => (
                <li key={k}>
                  <a href={`#${k}`}>{tocLabel(k)}</a>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <article className="tp-article">
          {P.quick && (
            <section className="tp-sec" id="quick">
              <span className="eb tp-up">
                <span className="b" />
                In 60 seconds
              </span>
              <h2 className="tp-h2 tp-up">
                The short <span className="tp-ac">answer.</span>
              </h2>
              <div className="tp-quick">
                {P.quick.cards.map(([icn, b, p], i) => (
                  <div className={`tp-q tp-up${D[i] ?? ""}`} key={i}>
                    <Ic n={icn} />
                    <b>{b}</b>
                    <T t={p} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {P.spot && (
            <section className="tp-sec" id="spot">
              <SecHead eb={P.spot.eb} h2={P.spot.h2} />
              {P.spot.intro && (
                <p className="tp-up">
                  <T t={P.spot.intro} as="span" />
                </p>
              )}
              <div className="tp-bento">
                {P.spot.cards.map((c, i) => (
                  <div className={`tp-bc tp-bc-${c.s} tp-up${D[i % 4]}`} key={i}>
                    <span className="tp-bc-glow" aria-hidden="true" />
                    {c.s === "d" && (
                      <svg className="tp-bc-wave" viewBox="0 0 200 200" aria-hidden="true">
                        <circle cx="160" cy="40" r="20" />
                        <circle cx="160" cy="40" r="50" />
                        <circle cx="160" cy="40" r="80" />
                        <circle cx="160" cy="40" r="110" />
                      </svg>
                    )}
                    <div className="tp-bc-top">
                      <Ic n={c.i} />
                      <span className="tp-bc-k">{c.k}</span>
                    </div>
                    {c.n && <span className="tp-bc-n">{c.n}</span>}
                    <b>{c.t}</b>
                    <T t={c.p} />
                  </div>
                ))}
              </div>
              {P.spot.marquee && (
                <div className="tp-mq tp-up" role="group" aria-label={P.spot.marquee.join(", ")}>
                  <div className="tp-mq-in" aria-hidden="true">
                    {[...P.spot.marquee, ...P.spot.marquee].map((m, i) => (
                      <span key={i}>
                        <Ic n="check" />
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {P.what && (
            <section className="tp-sec" id="what">
              <SecHead eb={P.what.eb} h2={P.what.h2} />
              <div className="tp-split">
                <div className="tp-prose">
                  <Paras items={P.what.paras} lead />
                  {P.what.note && (
                    <p className="tp-note tp-up">
                      <b>Good to know.</b> <T t={P.what.note} as="span" />
                    </p>
                  )}
                </div>
                <figure className="tp-fig tp-up" id="tpWhat">
                  <div className="tp-figin">
                    <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: art.what }} />
                    {P.what.hs.map(([x, y, t], i) => (
                      <button
                        type="button"
                        className="tp-hs"
                        style={{ left: `${x}%`, top: `${y}%` }}
                        data-t={t}
                        key={i}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  <figcaption id="tpWhatCap">{P.what.cap}</figcaption>
                </figure>
              </div>
            {timg?.sections?.["what"] ? <PlacedImage img={timg.sections["what"]} /> : null}
            </section>
          )}

          {P.signs && (
            <section className="tp-sec" id="signs">
              <SecHead eb={P.signs.eb} h2={P.signs.h2} />
              <p className="tp-up">{P.signs.intro} Nothing you tick is stored or sent.</p>
              <div className="tp-tick tp-up" id="tpTick" data-msg={JSON.stringify(P.signs.msg)}>
                {P.signs.items.map((s, i) => (
                  <button type="button" aria-pressed="false" key={i}>
                    <i />
                    {s}
                  </button>
                ))}
              </div>
              <div className="tp-tickout tp-up">
                <b id="tpTickN">0 of {P.signs.items.length}</b>
                <span id="tpTickT">{P.signs.msg[0]}</span>
              </div>
              {P.signs.alert && (
                <p className="tp-alert tp-up">
                  <Ic n="phone" />
                  <span>
                    <b>{P.signs.alert[0]}</b> {P.signs.alert[1]}
                  </span>
                </p>
              )}
            {timg?.sections?.["signs"] ? <PlacedImage img={timg.sections["signs"]} /> : null}
            </section>
          )}

          {P.check && (
            <section className="tp-sec" id="check">
              <SecHead eb={P.check.eb} h2={P.check.h2} />
              <Paras items={P.check.intro} />
              {P.check.type === "gauge" && P.check.metrics && (
                <div className="tp-gauge tp-up" id="tpGauge">
                  <div className="tp-gtabs" role="tablist">
                    {P.check.metrics.map((m, i) => (
                      <button type="button" role="tab" aria-selected={i === 0 ? "true" : "false"} key={m.label}>
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <div className="tp-gbody">
                    <div className="tp-gread">
                      <b id="tpGv">0</b>
                      <span id="tpGu" />
                    </div>
                    <div className="tp-gbar" id="tpGbar" />
                    <input type="range" id="tpGr" aria-label="Value" />
                    <div className="tp-gscale">
                      <span id="tpGmin" />
                      <span id="tpGmax" />
                    </div>
                    <p className="tp-gout" id="tpGo" />
                    <p className="tp-gref" id="tpGref" />
                  </div>
                  <script
                    type="application/json"
                    id="tpGdata"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(P.check.metrics) }}
                  />
                </div>
              )}
              {P.check.type === "track" && P.check.lanes && P.check.cols && (
                <div
                  className="tp-track tp-up"
                  id="tpTrack"
                  style={{ ["--n" as string]: P.check.cols.length }}
                >
                  <div className="tp-trh">
                    <span />
                    {P.check.cols.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                  {P.check.lanes.map((lane) => (
                    <div className="tp-trl" key={lane.label}>
                      <span className="tp-trk">{lane.label}</span>
                      {lane.items.map(([col, t, d], i) => (
                        <button
                          type="button"
                          className="tp-trn"
                          style={{ gridColumn: col + 2 }}
                          data-t={refsHtml(d)}
                          key={i}
                        >
                          <i />
                          {t}
                        </button>
                      ))}
                    </div>
                  ))}
                  <div className="tp-trout" id="tpTrOut">
                    {P.check.hint}
                  </div>
                </div>
              )}
              {P.check.after && <Paras items={P.check.after} />}
              {P.check.note && <T t={P.check.note} className="tp-small tp-up" />}
            {timg?.sections?.["check"] ? <PlacedImage img={timg.sections["check"]} /> : null}
            </section>
          )}

          {P.fit && (
            <section className="tp-sec" id="fit">
              <SecHead eb={P.fit.eb} h2={P.fit.h2} />
              <p className="tp-up">
                <T t={P.fit.intro} as="span" />
              </p>
              <div className="tp-fit tp-up" id="tpFit">
                <div className="tp-fit-opts" role="group" aria-label="Your situation">
                  {P.fit.opts.map(([v, l, t]) => (
                    <button type="button" data-v={v} data-t={t} key={l}>
                      {l}
                    </button>
                  ))}
                </div>
                <div className="tp-fit-cols">
                  <div className="tp-col yes">
                    <span>
                      <Ic n="check" />
                      {(P.fit.cols ?? ["Usually suits", "Usually another path"])[0]}
                    </span>
                  </div>
                  <div className="tp-col no">
                    <span>
                      <Ic n="route" />
                      {(P.fit.cols ?? ["Usually suits", "Usually another path"])[1]}
                    </span>
                  </div>
                </div>
                <p className="tp-fit-out" id="tpFitOut">
                  Pick a situation above.
                </p>
              </div>
            {timg?.sections?.["fit"] ? <PlacedImage img={timg.sections["fit"]} /> : null}
            </section>
          )}

          {P.tests && (
            <section className="tp-sec" id="tests">
              <SecHead eb={P.tests.eb} h2={P.tests.h2} />
              {P.tests.intro && (
                <p className="tp-up">
                  <T t={P.tests.intro} as="span" />
                </p>
              )}
              <div className="tp-tests">
                {P.tests.cards.map(([icn, b, tm, p], i) => (
                  <div className={`tp-tc tp-up${D[i % 4]}`} key={i}>
                    <Ic n={icn} />
                    <b>{b}</b>
                    <span className="tp-tm">{tm}</span>
                    <T t={p} />
                  </div>
                ))}
              </div>
            {timg?.sections?.["tests"] ? <PlacedImage img={timg.sections["tests"]} /> : null}
            </section>
          )}

          {P.procedure && (
            <section className="tp-sec tp-proc" id="procedure">
              <div className="tp-proc-in">
                <div className="tp-proc-steps">
                  <span className="eb">
                    <span className="b" />
                    {P.procedure.eb}
                  </span>
                  <h2 className="tp-h2">{ac(P.procedure.h2)}</h2>
                  <p className="tp-proc-intro">
                    <T t={P.procedure.intro} as="span" /> Scroll to follow each step.
                  </p>
                  {P.procedure.steps.map(([h, t], i) => (
                    <div className="tp-step" data-s={i + 1} key={i}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <h3>{h}</h3>
                      <T t={t} />
                    </div>
                  ))}
                </div>
                <div className="tp-proc-art">
                  <div className="tp-proc-pin" id="tpProc" data-s="0" dangerouslySetInnerHTML={{ __html: art.proc }} />
                </div>
              </div>
            {timg?.sections?.["procedure"] ? <PlacedImage img={timg.sections["procedure"]} /> : null}
            </section>
          )}

          {P.compare && (
            <section className="tp-sec" id="compare">
              <SecHead eb={P.compare.eb} h2={P.compare.h2} />
              <p className="tp-up">
                <T t={P.compare.intro} as="span" />
              </p>
              <div className="tp-sort tp-up" id="tpSort">
                {P.compare.sorts.map(([k, l], i) => (
                  <button type="button" aria-pressed={i === 0 ? "true" : "false"} data-k={k} key={k}>
                    {l}
                  </button>
                ))}
              </div>
              <div className="tp-mx tp-up" id="tpMx" role="table" aria-label={P.compare.aria}>
                <div className="tp-mr tp-mh" role="row">
                  {P.compare.head.map((h) => (
                    <span role="columnheader" key={h}>
                      {h}
                    </span>
                  ))}
                </div>
                {P.compare.rows.map((r) => {
                  const dataAttrs: Record<string, string | number> = {};
                  for (const [k, v] of Object.entries(r.k)) dataAttrs[`data-${k}`] = v;
                  return (
                    <div className={`tp-mr${r.best ? " best" : ""}`} role="row" key={r.name[0]} {...dataAttrs}>
                      <span role="cell">
                        <b>{r.name[0]}</b>
                        <em>{r.name[1]}</em>
                      </span>
                      {r.cells.map((cell, ci) =>
                        Array.isArray(cell) ? (
                          <span role="cell" key={ci}>
                            <i className="tp-bar" style={{ ["--v" as string]: `${cell[0]}%` }} />
                            <T t={cell[1]} as="span" />
                          </span>
                        ) : (
                          <span role="cell" key={ci}>
                            <T t={cell} as="span" />
                          </span>
                        )
                      )}
                    </div>
                  );
                })}
              </div>
              <T t={P.compare.note} className="tp-small tp-up" />
            {timg?.sections?.["compare"] ? <PlacedImage img={timg.sections["compare"]} /> : null}
            </section>
          )}

          {P.results && (
            <section className="tp-sec" id="results">
              <SecHead eb={P.results.eb} h2={P.results.h2} />
              <div className="tp-charts">
                {P.results.charts.map((ch, i) => (
                  <figure className={`tp-chart tp-up${D[i] ?? ""}`} key={i}>
                    <figcaption>
                      <b>{ch.title}</b>
                      <span>{ch.sub}</span>
                    </figcaption>
                    {ch.type === "bars" ? (
                      <div className="tp-or">
                        {ch.rows.map((row, ri) => (
                          <div className={`tp-orr${row.length > 3 && row[3] ? " ref" : ""}`} key={ri}>
                            <span>{row[0]}</span>
                            <i>
                              <b style={{ ["--w" as string]: `${row[1]}%` }} />
                            </i>
                            <em>{row[2]}</em>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="tp-dots" aria-hidden="true" style={{ ["--on" as string]: ch.n }}>
                        {Array.from({ length: 10 }, (_, k) => (
                          <i key={k} />
                        ))}
                      </div>
                    )}
                    <p className="tp-src">
                      <T t={ch.src} as="span" />
                    </p>
                  </figure>
                ))}
              </div>
              <div className="tp-prose">
                <Paras items={P.results.paras} />
              </div>
              <div className="tp-risks tp-up">
                {P.results.risks.map((items, i) => (
                  <div key={i}>
                    <span className={`tp-rk ${["c", "u", "r"][i]}`}>
                      {(P.results!.risklabels ?? ["Common", "Uncommon", "Rare"])[i]}
                    </span>
                    <ul>
                      {items.map((x, xi) => (
                        <T t={x} as="li" key={xi} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            {timg?.sections?.["results"] ? <PlacedImage img={timg.sections["results"]} /> : null}
            </section>
          )}

          {P.recovery && (
            <section className="tp-sec" id="recovery">
              <SecHead eb={P.recovery.eb} h2={P.recovery.h2} />
              <p className="tp-up">
                <T t={P.recovery.intro} as="span" />
              </p>
              {P.recovery.cal && (
                <div className="tp-cal tp-up" id="tpCal" data-notes={JSON.stringify(P.recovery.cal)}>
                  <div className="tp-cal-h">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                  <div className="tp-cal-g" id="tpCalG" />
                  <div className="tp-cal-out">
                    <b id="tpCalD">Day 1</b>
                    <span id="tpCalT" />
                  </div>
                </div>
              )}
              <div className="tp-miles">
                {P.recovery.miles.map(([b, t], i) => (
                  <div className={`tp-up${D[i % 4]}`} key={i}>
                    <b>{b}</b>
                    <T t={t} as="span" />
                  </div>
                ))}
              </div>
            {timg?.sections?.["recovery"] ? <PlacedImage img={timg.sections["recovery"]} /> : null}
            </section>
          )}

          {P.faq && (
            <section className="tp-sec" id="faq">
              <SecHead eb="Questions" h2={["What men", "usually ask."]} />
              <div className="fh-qs tp-up">
                {P.faq.qs.map(([q, a], i) => (
                  <details className="fh-q" open={i === 0} key={i}>
                    <summary>{q}</summary>
                    <T t={a} />
                  </details>
                ))}
              </div>
              <div className="tp-srcs tp-up">
                <b>Sources</b>
                <ol>
                  {P.faq.src.map(([t, u, rest], i) => (
                    <li id={`src-${i + 1}`} key={i}>
                      <a href={u} target="_blank" rel="noopener">
                        {t}
                      </a>
                      , {rest}
                    </li>
                  ))}
                </ol>
                <p>
                  <span className="fh-rev">Medically reviewed</span> This page has been reviewed by Dr. G. Rahul
                  Reddy. It is for education and does not replace a consultation.
                </p>
              </div>
            {timg?.sections?.["faq"] ? <PlacedImage img={timg.sections["faq"]} /> : null}
            </section>
          )}
        </article>
      </div>

      {/* related */}
      <section className="pad tp-next">
        <div className="wrap">
          <span className="eb tp-up">
            <span className="b" />
            Keep reading
          </span>
          <h2 className="tp-h2 tp-up">
            Related <span className="tp-ac">guides.</span>
          </h2>
          <div className="tp-nextg">
            {P.related.map(([h, kk, t, c, soon], i) => (
              <a className={`tp-nc tp-up${D[i % 4]}${soon ? " soon" : ""}`} href={href(h)} key={t}>
                <span>{kk}</span>
                <b>{t}</b>
                <em>
                  {c} <Ic n="arrow" />
                </em>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* closing cta */}
      <section className="pad dark fh-cta" id="book">
        <div className="wrap">
          <div className="p9 tp-book-panel">
            <div className="txt">
              <span className="eb">
                <span className="b" />
                Ready when you are
              </span>
              <h2 className="fh-h2">
                {P.cta.h2[0]} <span className="fh-ac">{P.cta.h2[1]}</span>
              </h2>
              <p className="lede">{P.cta.lede}</p>
              <div className="fh-acts">
                <a className="btn btn-c mag" href={waLink(P.cta.wa)} target="_blank" rel="noopener">
                  Book on WhatsApp{" "}
                  <span className="o">
                    <Ic n="wa" />
                  </span>
                </a>
                <a className="btn btn-g" href="tel:+918332850090">
                  <Ic n="phone" style={{ fontSize: 19 }} />
                  +91 83328 50090
                </a>
              </div>
              <p className="tp-where">
                {site.addressDisplay}. Beside Canara Bank. {site.hoursDisplay}. English and Telugu. The team shares the consultation fee when you book.
              </p>
              <p className="fh-emerg">{P.cta.emerg}</p>
            </div>
            <figure className="im">
              <picture>
                <source srcSet="/images/doctors/dr-g-rahul-reddy-andrologist-hyderabad.webp" type="image/webp" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/doctors/dr-g-rahul-reddy-andrologist-hyderabad.jpg"
                  alt="Dr. G. Rahul Reddy in front of his awards wall at Androcare"
                  width="1122"
                  height="1402"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 760px) calc(100vw - 36px), 340px"
                />
              </picture>
            </figure>
          </div>
        </div>
      </section>

      <TpRuntime />
    </main>
  );
}

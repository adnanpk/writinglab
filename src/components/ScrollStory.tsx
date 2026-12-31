"use client";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./Providers";
import { CHECK_ROWS, CITE_ROWS, DELETES, INSERTS, PILL_ROWS, REFS, ROWS, SCATTER, SEAL_POINTS, squigglePath } from "@/lib/storyGeometry";

/**
 * "How it works": a 4-stage sticky scroll story. The manuscript card on the right is one inline SVG whose layers are
 * driven by scroll progress (GSAP + ScrollTrigger, transform and opacity only). GSAP is loaded on demand, only when the
 * section approaches the viewport. Without JS, or if GSAP fails, the SVG shows its finished state and all captions read normally.
 */
export default function ScrollStory() {
  const { t, openModal } = useApp();
  const s = t.story;
  const root = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const openRef = useRef(openModal); openRef.current = openModal;

  useEffect(() => {
    const el = root.current; if (!el) return;
    let dead = false; let teardown = () => {};

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const q = <T extends Element = Element>(sel: string) => el.querySelector(sel) as T;
      const qa = <T extends Element = Element>(sel: string) => Array.from(el.querySelectorAll(sel)) as T[];

      const build = () => {
        const mm = gsap.matchMedia();
        mm.add({ desktop: "(min-width: 900px)", mobile: "(max-width: 899px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
          // the block runs when any condition matches; desktop + mobile always cover every width
          const { mobile, reduce } = ctx.conditions as { mobile: boolean; reduce: boolean };
          const line = mobile ? 70 : 58;
          const sign = document.documentElement.dir === "rtl" ? -1 : 1;
          el.classList.add("ss-live");

          const rows = qa("#loose-lines .row"), sq = qa("#loose-lines .sq"), scan = q("#scanner-line");
          const checks = qa("#checkmarks .chk"), pills = qa("#pills .pill"), marks = qa("#track-marks .mark");
          const grid = q("#grid"), guides = q("#margin-guides"), cites = qa("#citation-badges .cite");
          const refs = qa("#references .ref, #references .ref-head"), seal = q("#gold-seal");
          const doc = q("#doc"), lift = q("#doc-lift"), cta = q("#ss-cta"), railFill = q("#ss-rail-fill");
          const steps = qa(".ss-step");

          // stage 1 state
          gsap.set(rows, { x: (i: number) => SCATTER.dx[i], y: (i: number) => SCATTER.dy[i], rotation: (i: number) => SCATTER.rot[i], transformOrigin: "50% 50%", opacity: 0.46 });
          gsap.set(sq, { opacity: 0.75 });
          gsap.set([checks, pills, cites, refs], { opacity: 0, transformOrigin: "50% 50%" });
          gsap.set(checks, { scale: 0 }); gsap.set(pills, { y: 6, scale: 0.92 }); gsap.set(marks, { opacity: 0 });
          gsap.set(cites, { x: -34 * sign }); gsap.set(qa("#references .ref"), { x: -14 * sign });
          gsap.set(scan, { y: 28, opacity: 0 });
          gsap.set(doc, { transformPerspective: 1500, transformOrigin: "50% 50%", rotationX: 0, rotationY: 0, rotationZ: 0, scale: 1 });
          gsap.set(lift, { opacity: 0 });
          gsap.set(seal, { opacity: 0, scale: 1.9, rotation: -18, transformOrigin: "50% 50%" });
          gsap.set(cta, { autoAlpha: 0, y: 14 });

          // master timeline: settled states at t = 0, 1, 2, 3
          const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
          tl.to(rows, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.55, ease: "back.out(1.6)", stagger: { each: 0.028 } }, 0.06)
            .to(sq, { opacity: 0, duration: 0.22 }, 0.5)
            .to(scan, { opacity: 1, duration: 0.05 }, 0.16)
            .fromTo(scan, { y: 28 }, { y: 640, duration: 0.72, ease: "power1.inOut" }, 0.16)
            .to(scan, { opacity: 0, duration: 0.1 }, 0.88);
          const pass = (y: number) => 0.16 + 0.72 * ((y - 28) / 612);
          checks.forEach((c) => tl.to(c, { scale: 1, opacity: 1, duration: 0.16, ease: "back.out(3)" }, pass(+c.getAttribute("data-y")!) + 0.02));
          pills.forEach((p, i) => tl.to(p, { y: 0, scale: 1, opacity: 1, duration: 0.2, ease: "back.out(2)" }, i === 0 ? 0.2 : pass(+p.getAttribute("data-y")!) + 0.02));
          marks.forEach((m) => tl.to(m, { opacity: 1, duration: 0.12 }, pass(+m.getAttribute("y")!) + 0.03));
          tl.to(doc, { rotationX: 14, rotationY: -20 * sign, rotationZ: 2 * sign, scale: 0.9, duration: 0.9, ease: "power3.inOut" }, 1.04)
            .to(lift, { opacity: 1, duration: 0.9 }, 1.04)
            .to(grid, { opacity: 1, duration: 0.45 }, 1.16)
            .to(guides, { opacity: 1, duration: 0.45 }, 1.2)
            .to(cites, { x: 0, opacity: 1, duration: 0.38, ease: "back.out(2.2)", stagger: 0.13 }, 1.34)
            .to(refs, { x: 0, opacity: 1, duration: 0.32, ease: "power2.out", stagger: 0.09 }, 1.6)
            .to(doc, { rotationX: 0, rotationY: 0, rotationZ: 0, scale: 1, duration: 0.85, ease: "back.out(1.15)" }, 2.04)
            .to(lift, { opacity: 0.35, duration: 0.85 }, 2.04)
            .to([grid, guides], { opacity: 0, duration: 0.5 }, 2.08);

          // seal stamp + button: time based, spring
          const sealTl = gsap.timeline({ paused: true });
          sealTl.to(seal, { scale: 1, rotation: -6, duration: 0.8, ease: "elastic.out(1, .55)" }, 0)
                .to(seal, { opacity: 1, duration: 0.12, ease: "none" }, 0)
                .to(cta, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out" }, 0.32);
          const setCta = (on: boolean) => { cta.setAttribute("aria-hidden", on ? "false" : "true"); (cta as HTMLButtonElement).tabIndex = on ? 0 : -1; };
          setCta(false);

          if (!reduce) {
            gsap.to(railFill, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".ss-story", start: "top top+=64", end: "bottom bottom", scrub: true } });
            ScrollTrigger.create({ trigger: ".ss-story", start: "top top+=64", end: "bottom bottom", scrub: 0.8, animation: tl });
          }
          steps.forEach((step, k) => {
            ScrollTrigger.create({
              trigger: step, start: `top ${line}%`, end: `bottom ${line}%`,
              onToggle: (self) => {
                step.classList.toggle("is-active", self.isActive);
                if (!self.isActive) return;
                setStage(k);
                if (reduce) { tl.progress(k / 3); gsap.set(railFill, { scaleY: (k + 1) / 4 }); }
                if (k === 3) { if (reduce) sealTl.progress(1); else sealTl.play(); setCta(true); }
                else if (reduce) { sealTl.progress(0); setCta(false); }
              },
            });
          });
          ScrollTrigger.create({ trigger: steps[3], start: `top ${line}%`, onLeaveBack: () => { sealTl.reverse(); setCta(false); } });
          return () => { el.classList.remove("ss-live"); steps.forEach((x) => x.classList.remove("is-active")); };
        });
        return () => mm.revert();
      };

      let revert = build();
      let timer = 0;
      const ro = new ResizeObserver(() => { window.clearTimeout(timer); timer = window.setTimeout(() => ScrollTrigger.refresh(), 200); });
      ro.observe(document.body);                                    // content above can change height (language, open lists)
      const mo = new MutationObserver(() => { revert(); revert = build(); });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] }); // mirror the tilt for RTL
      teardown = () => { window.clearTimeout(timer); ro.disconnect(); mo.disconnect(); revert(); };
    };

    // Load GSAP only when the section is about to be seen
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); start(); } }, { rootMargin: "900px 0px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); teardown(); };
  }, []);

  return (
    <section id="process" ref={root} className="ss py-20 sm:py-28" aria-labelledby="process-h">
      <div className="container-x">
        <div className="grid items-end gap-6 pb-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 sm:pb-14">
          <h2 id="process-h" className="max-w-[22ch] text-balance font-heading text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">{s.title}</h2>
          <p className="max-w-[55ch] text-base leading-relaxed text-muted">{s.sub}</p>
        </div>

        <div className="ss-story">
          {/* Sticky visual */}
          <div className="ss-stage">
            <div className="ss-doc" id="doc">
              <div className="ss-doc__lift" id="doc-lift" aria-hidden="true" />
              <div className="ss-doc__card" />
              <svg viewBox="0 0 560 680" role="img" aria-labelledby="ss-t ss-d" xmlns="http://www.w3.org/2000/svg">
                <title id="ss-t">{s.svgTitle}</title>
                <desc id="ss-d">{s.stages[stage].desc}</desc>
                <defs>
                  <linearGradient id="scanTrail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#37C2D9" stopOpacity="0" /><stop offset="1" stopColor="#37C2D9" stopOpacity=".34" /></linearGradient>
                  <linearGradient id="scanBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#37C2D9" stopOpacity="0" /><stop offset=".12" stopColor="#37C2D9" /><stop offset=".88" stopColor="#37C2D9" /><stop offset="1" stopColor="#37C2D9" stopOpacity="0" /></linearGradient>
                  <linearGradient id="goldFace" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#EAD6A1" /><stop offset=".45" stopColor="#C5A059" /><stop offset="1" stopColor="#9A7731" /></linearGradient>
                  <linearGradient id="goldRing" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3E4B8" /><stop offset=".5" stopColor="#B8903F" /><stop offset="1" stopColor="#E2C98A" /></linearGradient>
                  <pattern id="gridPat" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#1E3A6B" strokeOpacity=".11" strokeWidth="1" /></pattern>
                  <path id="sealArc" d="M -31 0 a 31 31 0 1 1 62 0 a 31 31 0 1 1 -62 0" />
                </defs>

                {/* Stage 3: margin guides, grid, citation badges, reference list */}
                <g id="citations-grid">
                  <rect id="grid" x="24" y="24" width="512" height="632" rx="10" fill="url(#gridPat)" opacity="0" />
                  <g id="margin-guides" opacity="0">
                    <rect x="48" y="40" width="372" height="520" fill="none" stroke="#1E3A6B" strokeOpacity=".55" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="48" y1="40" x2="48" y2="656" stroke="#1E3A6B" strokeOpacity=".25" /><line x1="420" y1="40" x2="420" y2="656" stroke="#1E3A6B" strokeOpacity=".25" />
                    <line x1="24" y1="566" x2="536" y2="566" stroke="#1E3A6B" strokeOpacity=".3" />
                  </g>
                  <g id="citation-badges">
                    {CITE_ROWS.map((c) => (<g key={c.label} transform={`translate(12 ${ROWS[c.row].y - 5})`}><g className="cite"><rect width="28" height="16" rx="8" fill="#fff" stroke="#1E3A6B" strokeOpacity=".5" /><text x="14" y="11.6" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E3A6B">{c.label}</text></g></g>))}
                  </g>
                  <g id="references">
                    <rect className="ref-head" x="48" y="578" width="70" height="6" rx="3" fill="#C9A24B" />
                    {REFS.map((r, k) => { const y = 598 + k * 18; return (<g key={r.label} className="ref"><rect x="48" y={y} width="24" height="12" rx="6" fill="#1E3A6B" fillOpacity=".1" /><text x="60" y={y + 9.2} textAnchor="middle" fontSize="8" fontWeight="700" fill="#1E3A6B">{r.label}</text><rect x="80" y={y + 3.5} width={r.w - 80} height="5" rx="2.5" fill="#1F2937" fillOpacity=".55" /></g>); })}
                  </g>
                </g>

                {/* Stage 1 to 2: manuscript text, scattered then snapped into a column */}
                <g id="loose-lines">
                  {ROWS.map((r, i) => { const sqz = squigglePath(i); return (
                    <g className="row" key={i}>
                      <rect className="ln" x="48" y={r.y} width={r.w} height={r.h} rx={r.h / 2} fill="#1F2937" />
                      {sqz && <path className="sq" d={sqz.d} fill="none" stroke={sqz.col} strokeWidth="1.4" strokeLinecap="round" opacity="0" />}
                    </g>); })}
                </g>

                {/* Stage 2: edits, checks and Track Changes badges */}
                <g id="track-changes">
                  <g id="track-marks">
                    {INSERTS.map((m) => (<rect key={`i${m.row}`} className="mark ins" x={m.x} y={ROWS[m.row].y - 2.5} width={m.w} height="12" rx="2.5" fill="#0E6B3A" fillOpacity=".14" />))}
                    {DELETES.map((m) => (<rect key={`d${m.row}`} className="mark del" x={m.x} y={ROWS[m.row].y + 2.7} width={m.w} height="1.6" rx=".8" fill="#D14343" />))}
                  </g>
                  <g id="checkmarks">
                    {CHECK_ROWS.map((r) => (<g key={r} transform={`translate(428 ${ROWS[r].y - 3})`}><path className="chk" data-y={ROWS[r].y} d="M0 5.5 l4.2 4.2 l8.4 -9.6" fill="none" stroke="#0E6B3A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></g>))}
                  </g>
                  <g id="pills">
                    <g transform="translate(404 30)"><g className="pill" data-y="30"><rect width="132" height="24" rx="12" fill="#fff" fillOpacity=".78" stroke="rgba(15,23,42,.14)" /><circle cx="13" cy="12" r="3.4" fill="#0E6B3A" /><text x="24" y="15.6" fontSize="10" fontWeight="600" fill="#0F172A">Track Changes</text><text x="108" y="15.6" fontSize="10" fontWeight="700" fill="#0E6B3A">14</text></g></g>
                    {PILL_ROWS.map((p) => (<g key={p.label} transform={`translate(452 ${ROWS[p.row].y - 8})`}><g className="pill" data-y={ROWS[p.row].y}><rect width={22 + 6.2 * p.label.length} height="20" rx="10" fill="#fff" fillOpacity=".74" stroke="rgba(15,23,42,.12)" /><circle cx="11" cy="10" r="2.8" fill="#0E6B3A" /><text x="19" y="13.2" fontSize="9.5" fontWeight="600" fill="#0F172A">{p.label}</text></g></g>))}
                  </g>
                </g>

                {/* Stage 2: cyan scanner beam */}
                <g id="scanner-line" opacity="0">
                  <rect x="24" y="-60" width="512" height="60" fill="url(#scanTrail)" />
                  <rect x="24" y="-1" width="512" height="2.2" rx="1.1" fill="url(#scanBeam)" />
                </g>

                {/* Stage 4: brushed-gold certificate seal (finished state by default) */}
                <g transform="translate(466 598)">
                  <g id="gold-seal" transform="rotate(-6)">
                    <circle r="52" fill="rgba(15,23,42,.10)" transform="translate(0 3)" />
                    <polygon points={SEAL_POINTS} fill="url(#goldFace)" />
                    <circle r="37" fill="none" stroke="url(#goldRing)" strokeWidth="3" />
                    <circle r="25" fill="#C5A059" fillOpacity=".35" stroke="#fff" strokeOpacity=".55" strokeWidth=".8" />
                    <text fontSize="5.6" fontWeight="700" letterSpacing="1.35" fill="#6E5320"><textPath href="#sealArc">WRITING LAB · CERTIFIED EDITING · PHD REVIEWED ·</textPath></text>
                    <g fill="none" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M-14 -9L-6 11L2 -9" stroke="#3B2C0E" /><path d="M-2 -9L6 11L14 -9" stroke="#FFF7E0" /></g>
                    <path d="M-38 -14 A 40 40 0 0 1 -10 -38" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
                  </g>
                </g>
              </svg>
            </div>
          </div>

          {/* Scrolling captions */}
          <div className="ss-steps">
            <div className="ss-rail" aria-hidden="true"><i className="ss-rail-fill" id="ss-rail-fill" /></div>
            {s.stages.map((st, k) => (
              <article key={k} className="ss-step" data-stage={k + 1}>
                <span className="ss-chip"><i>{k + 1}</i>{st.chip}</span>
                <h3 className="mt-4 max-w-[20ch] text-balance font-heading text-2xl font-bold leading-[1.14] tracking-tight sm:text-3xl">{st.h}</h3>
                <p className="mt-3.5 max-w-[44ch] text-base leading-relaxed text-muted sm:text-lg">{st.p}</p>
                {k === 3 && (
                  <button id="ss-cta" type="button" className="ss-btn" onClick={() => openRef.current("sample")}>
                    {s.cta}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

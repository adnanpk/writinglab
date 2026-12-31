"use client";
import { useEffect, useState } from "react";
import { useApp } from "./Providers";
import Reveal from "./Reveal";
import { ENGINEERING, type Seg } from "@/lib/data";

// Loops: errors get struck through, corrections appear one by one, then the cycle restarts.
const HOLD = 4;
export default function LiveEditAnimation({ segments = ENGINEERING }: { segments?: Seg[] }) {
  const { t } = useApp();
  const CHANGES = segments.filter((g) => g.k === "ins").length;
  const [step, setStep] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const h = () => setReduced(mq.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (CHANGES + 1 + HOLD)), 1000);
    return () => clearInterval(id);
  }, [reduced, CHANGES]);

  const applied = reduced ? CHANGES : step; // number of corrections applied so far
  let idx = -1;
  const done = applied >= CHANGES;
  return (
    <section aria-labelledby="live-h" className="bg-page py-20 sm:py-28">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <h2 id="live-h" className="max-w-[22ch] text-balance font-semibold leading-[1.05] tracking-[-0.035em] text-3xl sm:text-4xl lg:text-5xl">{t.live.title}</h2>
          <p className="max-w-[55ch] text-base leading-relaxed text-muted">{t.live.sub}</p>
        </div>
        <Reveal><div className="mt-12 max-w-4xl overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_20px_40px_-15px_rgba(24,24,27,0.08)]" role="img" aria-label={t.live.replay}>
          <div className="flex items-center gap-2 border-b border-line bg-mist px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ms-3 text-xs font-semibold text-muted">{t.live.replay}</span>
            <span className={`ms-auto rounded-full px-2.5 py-0.5 text-xs font-bold ${done ? "bg-emerald-brand/15 text-emerald-brand" : "bg-cobalt/15 text-cobalt-fg"}`}>{done ? t.live.after : t.live.before}</span>
          </div>
          <p dir="ltr" lang="en" aria-hidden="true" className="min-h-[9rem] p-6 font-serif text-lg leading-relaxed sm:p-8 sm:text-xl">
            {segments.map((g, i) => {
              if (g.k === "ins") idx += 1;
              if (g.k === "same") return <span key={i}>{g.t}</span>;
              if (g.k === "del") {
                // a deletion is struck through together with the next insertion
                const owner = idx + 1;
                const hit = owner < applied;
                return <span key={i} className={`transition-all duration-500 ${hit ? "bg-rose-500/10 text-rose-600 line-through decoration-2 dark:text-rose-400" : owner === applied && !done ? "bg-amber-400/25" : ""}`}>{g.t}</span>;
              }
              const shown = idx < applied;
              return shown ? <span key={i} className="animate-fadeUp rounded bg-emerald-brand/15 px-0.5 text-emerald-800 dark:text-emerald-300">{g.t}</span> : null;
            })}
          </p>
          <div className="h-1 bg-line"><div className="h-full bg-cobalt transition-all duration-700" style={{ width: `${(applied / CHANGES) * 100}%` }} /></div>
        </div></Reveal>
      </div>
    </section>
  );
}

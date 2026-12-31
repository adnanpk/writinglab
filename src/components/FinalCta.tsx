"use client";
import { CheckCircle } from "@phosphor-icons/react";
import { useApp } from "./Providers";
import { SOCIAL } from "@/lib/data";
import Reveal from "./Reveal";

export default function FinalCta() {
  const { t, openModal } = useApp();
  const c = t.cta;
  return (
    <section aria-labelledby="cta-h" className="bg-mist py-20 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal>
          <h2 id="cta-h" className="max-w-[16ch] text-balance font-semibold leading-[1.05] tracking-[-0.035em] text-3xl sm:text-4xl lg:text-5xl">{c.title}</h2>
          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-muted">{c.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn-primary" onClick={() => openModal("sample")}>{c.primary}</button>
            <button type="button" className="btn-ghost" onClick={() => openModal("quote")}>{c.secondary}</button>
          </div>
          <ul className="mt-8 space-y-2.5 text-sm text-muted" aria-label={t.sample.title}>
            {t.sample.perks.map((x) => (<li key={x} className="flex items-center gap-2.5"><CheckCircle weight="bold" size={18} className="shrink-0 text-emerald-brand" aria-hidden="true" />{x}</li>))}
          </ul>
        </Reveal>
        {/* Product preview: a tracked-changes document window */}
        <Reveal delay={120}>
          <div className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_20px_40px_-15px_rgba(24,24,27,0.10)]" aria-hidden="true">
            <div className="flex items-center gap-2 border-b border-line bg-mist px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ms-3 text-xs font-medium text-muted" dir="ltr">manuscript.docx · Track Changes</span>
            </div>
            <p dir="ltr" lang="en" className="p-7 font-serif text-lg leading-relaxed sm:p-10 sm:text-xl">
              {SOCIAL.map((g, i) => g.k === "same" ? <span key={i}>{g.t}</span>
                : g.k === "del" ? <del key={i} className="text-rose-600 decoration-rose-600 dark:text-rose-400 dark:decoration-rose-400">{g.t}</del>
                : <span key={i} className="rounded bg-emerald-brand/15 px-0.5 text-emerald-800 underline decoration-emerald-brand decoration-2 underline-offset-2 dark:text-emerald-300">{g.t}</span>)}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

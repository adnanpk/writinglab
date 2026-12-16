"use client";
import { useState } from "react";
import { useApp } from "./Providers";
import Reveal from "./Reveal";
export default function FaqAccordion() {
  const { t } = useApp();
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true }); // independent: opening one never moves another
  return (
    <section id="faq" aria-labelledby="faq-h" className="bg-page py-16 sm:py-24">
      <div className="container-x max-w-3xl">
        <h2 id="faq-h" className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">{t.faq.title}</h2>
        <Reveal className="mt-10 space-y-3">
          {t.faq.items.map((it, i) => {
            const on = !!open[i];
            return (
              <div key={it.q} className={`rounded-xl border bg-surface transition-colors duration-300 ${on ? "border-cobalt/60" : "border-line"}`}>
                <h3>
                  <button type="button" id={`faq-b-${i}`} aria-expanded={on} aria-controls={`faq-p-${i}`} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                    className="flex w-full items-center justify-between gap-4 p-4 text-start text-sm font-semibold sm:p-5 sm:text-base">
                    {it.q}
                    <svg className={`shrink-0 transition-transform duration-300 ${on ? "rotate-180" : ""}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                </h3>
                <div className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} inert={!on} className="overflow-hidden">
                    <p className={`px-4 pb-5 text-sm leading-relaxed text-muted transition-opacity duration-300 sm:px-5 ${on ? "opacity-100" : "opacity-0"}`}>{it.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

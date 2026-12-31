"use client";
import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { useApp } from "./Providers";
import Reveal from "./Reveal";

export default function FaqAccordion() {
  const { t } = useApp();
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true }); // independent: opening one never moves another
  return (
    <section id="faq" aria-labelledby="faq-h" className="bg-page py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <h2 id="faq-h" className="max-w-[14ch] text-balance font-semibold leading-[1.05] tracking-[-0.035em] text-3xl sm:text-4xl lg:sticky lg:top-28 lg:self-start lg:text-5xl">{t.faq.title}</h2>
        <Reveal as="div" className="divide-y divide-line border-y border-line">
          {t.faq.items.map((it, i) => {
            const on = !!open[i];
            return (
              <div key={it.q}>
                <h3>
                  <button type="button" id={`faq-b-${i}`} aria-expanded={on} aria-controls={`faq-p-${i}`} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                    className="flex w-full items-center justify-between gap-6 py-5 text-start text-base font-medium">
                    {it.q}
                    <CaretDown weight="bold" size={18} className={`shrink-0 text-muted transition-transform duration-300 ${on ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                <div className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} inert={!on} className="overflow-hidden">
                    <p className={`max-w-[60ch] pb-6 text-base leading-relaxed text-muted transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}>{it.a}</p>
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

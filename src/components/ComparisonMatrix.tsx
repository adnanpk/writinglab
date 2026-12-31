"use client";
import { useState } from "react";
import { CaretDown, Check, Minus } from "@phosphor-icons/react";
import { useApp } from "./Providers";
import Reveal from "./Reveal";
import { TIERS } from "@/lib/pricing";

export default function ComparisonMatrix() {
  const { t, setQuote, openModal } = useApp();
  const m = t.matrix;
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true });
  const [sel, setSel] = useState(1); // tier shown on phones (Premium by default)
  const hide = (i: number) => (i === sel ? "" : "max-md:hidden");
  const toggle = (i: number) => setOpen((o) => ({ ...o, [i]: !o[i] }));
  return (
    <section id="compare" aria-labelledby="compare-h" className="bg-page py-20 sm:py-28">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <h2 id="compare-h" className="max-w-[22ch] text-balance font-semibold leading-[1.05] tracking-[-0.035em] text-3xl sm:text-4xl lg:text-5xl">{m.title}</h2>
          <p className="max-w-[55ch] text-base leading-relaxed text-muted">{m.sub}</p>
        </div>
        <Reveal><div className="relative mt-10 overflow-x-auto rounded-[2rem] border border-line bg-surface shadow-[0_20px_40px_-15px_rgba(24,24,27,0.06)]">
          <div role="tablist" aria-label={m.title} className="grid grid-cols-3 gap-1 border-b border-line bg-mist p-1 md:hidden">
            {TIERS.map((tier, i) => (
              <button key={tier.id} role="tab" type="button" aria-selected={sel === i} onClick={() => setSel(i)}
                className={`rounded-lg px-1 py-2.5 text-xs font-bold transition-colors ${sel === i ? "bg-surface text-ink shadow ring-1 ring-cobalt" : "text-muted"}`}>{t.tiers[tier.id].name}</button>
            ))}
          </div>
          <table className="w-full border-collapse text-sm md:min-w-[680px]">
            <caption className="sr-only">{m.title}</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[58%] p-4 text-start align-bottom text-base font-bold md:w-[40%] md:p-5">{m.feature}</th>
                {TIERS.map((tier) => (
                  <th key={tier.id} scope="col" className={`p-4 text-center align-bottom md:p-5 ${hide(TIERS.indexOf(tier))}`}>
                    <span className="block font-heading text-sm font-bold">{t.tiers[tier.id].name}</span>
                    {tier.popular && <span className="mt-1 inline-block rounded-full bg-cobalt/15 px-2.5 py-0.5 text-xs font-bold text-cobalt-fg">{t.calc.popular}</span>}
                    <button type="button" className={`mt-3 !px-4 !py-2 !text-xs ${tier.popular ? "btn-primary" : "btn-ghost"}`} onClick={() => { setQuote({ tier: tier.id }); openModal("quote"); }}>{m.cta}</button>
                  </th>
                ))}
              </tr>
            </thead>
            {m.groups.map((grp, gi) => (
              <tbody key={grp.g} className="border-t border-line">
                <tr>
                  <th colSpan={4} scope="colgroup" className="p-0 text-start">
                    <button type="button" aria-expanded={!!open[gi]} aria-controls={`grp-${gi}`} onClick={() => toggle(gi)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start font-semibold hover:bg-mist">
                      {grp.g}
                      <CaretDown weight="bold" size={18} className={`shrink-0 transition-transform ${open[gi] ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                  </th>
                </tr>
                {grp.rows.map((row, ri) => (
                  <tr key={row.f} id={ri === 0 ? `grp-${gi}` : undefined} hidden={!open[gi]} className="border-t border-line/60">
                    <th scope="row" className="px-4 py-3.5 text-start font-medium text-muted md:px-5">{row.f}{gi === 1 && ri === 1 && <span className="mt-0.5 block text-xs font-normal text-muted">{m.humanHint}</span>}</th>
                    {row.v.map((v, i) => (
                      <td key={i} className={`px-4 py-3.5 text-center md:px-5 ${hide(i)}`}>
                        {typeof v === "string" ? <span className="text-xs font-semibold">{v}</span>
                          : v ? (<><Check weight="bold" size={18} className="mx-auto text-emerald-brand" aria-hidden="true" /><span className="sr-only">{m.yes}</span></>)
                          : (<><Minus weight="bold" size={16} className="mx-auto text-muted" aria-hidden="true" /><span className="sr-only">{m.no}</span></>)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div></Reveal>
      </div>
    </section>
  );
}

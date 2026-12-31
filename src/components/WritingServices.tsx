"use client";
import { ArrowRight } from "@phosphor-icons/react";
import { useApp } from "./Providers";
import Reveal from "./Reveal";

// Asymmetric bento: spans differ row to row so no three tiles ever sit side by side at equal width.
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6"];

export default function WritingServices() {
  const { t, openModal } = useApp();
  const w = t.writing;
  return (
    <section id="writing" aria-labelledby="writing-h" className="bg-page py-20 sm:py-28">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <h2 id="writing-h" className="max-w-[20ch] text-balance font-semibold leading-[1.05] tracking-[-0.035em] text-3xl sm:text-4xl lg:text-5xl">{w.title}</h2>
          <p className="max-w-[55ch] text-base leading-relaxed text-muted">{w.sub}</p>
        </div>
        <ul className="mt-12 grid gap-5 lg:grid-cols-12">
          {w.items.map((it, i) => (
            <Reveal as="li" key={it.t} delay={(i % 2) * 90} className={`rounded-[2rem] border border-line bg-surface p-8 shadow-[0_20px_40px_-15px_rgba(24,24,27,0.06)] sm:p-10 ${SPANS[i]}`}>
              <h3 className="font-heading text-xl font-semibold tracking-tight">{it.t}</h3>
              <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-muted sm:text-base">{it.d}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <button type="button" className="btn-primary group" onClick={() => openModal("quote")}>{w.cta}<ArrowRight weight="bold" size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" /></button>
          <p className="max-w-[48ch] text-sm leading-relaxed text-muted">{w.note}</p>
        </div>
      </div>
    </section>
  );
}

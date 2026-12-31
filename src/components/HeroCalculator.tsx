"use client";
import { useState } from "react";
import { ArrowDown, ArrowRight, Check, CheckCircle, Info } from "@phosphor-icons/react";
import { useApp } from "./Providers";
import AnimatedNumber from "./AnimatedNumber";
import HeroEditPeek from "./HeroEditPeek";
import { TIERS, TURNAROUNDS, computeQuote, money, saveBadge, type Currency, type TierId, type TurnId } from "@/lib/pricing";

const Tick = () => <Check weight="bold" size={16} className="mt-0.5 shrink-0 text-emerald-brand" aria-hidden="true" />;
const SHADOW = "shadow-[0_20px_40px_-15px_rgba(24,24,27,0.08)]"; // diffusion shadow: wide, light, no hard edge

export default function HeroCalculator() {
  const { t, lang, quote, setQuote, openModal } = useApp();
  const c = t.calc; const p = t.pricing; const pf = t.planFeatures;
  const fmt = (n: number) => money(n, quote.currency, lang);
  const spoken = (n: number) => money(n, quote.currency, lang, true);
  const promoTyped = quote.promo.trim().length > 0;
  const base = computeQuote(quote);
  const days = base.hours >= 72 ? `${base.hours / 24} ${c.days}` : `${base.hours} ${c.hours}`;
  const [openF, setOpenF] = useState<Record<string, boolean>>({}); // phones: feature lists start collapsed

  const plan = (id: TierId, featured: boolean) => {
    const tier = TIERS.find((x) => x.id === id)!;
    const r = computeQuote({ ...quote, tier: id });
    const info = t.tiers[id]; const feats = pf[id];
    const open = !!openF[id];
    return (
      <article key={id} aria-labelledby={`plan-${id}`}
        className={`relative flex flex-col rounded-[2rem] bg-surface transition-shadow duration-300 hover:shadow-[0_24px_48px_-16px_rgba(24,24,27,0.12)] ${featured ? `border-2 border-cobalt p-6 sm:p-10 ${SHADOW}` : `border border-line p-6 sm:p-7 ${SHADOW}`}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id={`plan-${id}`} className={`font-heading font-semibold tracking-tight ${featured ? "text-2xl" : "text-xl"}`}>{info.name}</h2>
          {tier.popular && <span className="rounded-full bg-cobalt px-3 py-1 text-xs font-semibold text-onaccent">{c.popular}</span>}
        </div>
        <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-muted">{info.tag}</p>
        <p className="mt-6 flex items-baseline gap-1.5" dir="ltr">
          <span className={`font-heading font-semibold tracking-[-0.035em] ${featured ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl"}`}>
            <AnimatedNumber value={r.total} format={fmt} spoken={spoken} resetKey={quote.currency + lang} />
          </span>
        </p>
        <p className="mt-2 text-sm text-muted">{fmt(r.perWord)} / {c.perWord} · {r.words.toLocaleString("en-US")} {p.wordsUnit} · {days}</p>
        <p className={`mt-1 min-h-[1.25rem] text-sm font-medium ${r.words === 0 ? "text-muted" : "text-emerald-brand"}`} role={r.words === 0 ? "status" : undefined}>
          {r.words === 0 ? c.needWords : [r.volumePct > 0 && `${c.volume} −${Math.round(r.volumePct * 100)}%`, r.promoValid && `${c.promoLine} −${Math.round(r.promoPct * 100)}%`].filter(Boolean).join(" · ")}
        </p>
        <button type="button" disabled={r.words === 0} onClick={() => { setQuote({ tier: id }); openModal("quote"); }}
          className={`mt-6 disabled:opacity-50 ${featured ? "btn-primary sm:w-max sm:px-8" : "btn-ghost w-full"}`}>{t.matrix.cta}</button>
        <button type="button" aria-expanded={open} onClick={() => setOpenF((o) => ({ ...o, [id]: !o[id] }))}
          className="mt-4 self-start text-sm font-medium text-cobalt-fg hover:underline lg:hidden">{open ? p.hideIncluded : p.seeIncluded}</button>
        <div className={open ? "" : "max-lg:hidden"}>
          <hr className="my-6 border-line" />
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">{pf.includes[id]}</p>
          <ul className={`gap-x-8 gap-y-3 text-sm ${featured ? "sm:columns-2" : "space-y-3"}`}>
            {feats.map((f) => (<li key={f} className="mb-3 flex break-inside-avoid items-start gap-2.5"><Tick />{f}</li>))}
          </ul>
        </div>
      </article>
    );
  };

  const strip = [
    { k: "sample", it: p.strip.sample, fn: () => openModal("sample") },
    { k: "writing", it: p.strip.writing, fn: () => document.getElementById("writing")?.scrollIntoView({ behavior: "smooth" }) },
    { k: "inst", it: p.strip.inst, fn: () => openModal("quote") },
  ];

  return (
    <section id="pricing" aria-labelledby="hero-h1" className="bg-page">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Hero: asymmetric split. Message and proof on the leading side, the live price panel on the other. */}
        <div className="grid items-start gap-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 border-b border-line pb-2 text-sm font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden="true" />{t.hero.badge}
            </p>
            <h1 id="hero-h1" className="max-w-[18ch] text-balance font-semibold leading-[1.05] tracking-[-0.035em] text-4xl sm:text-5xl lg:text-[3.4rem]">{t.hero.h1}</h1>
            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">{t.hero.sub}</p>
            <ul className="mt-7 space-y-2.5 text-sm text-muted">
              {t.hero.points.map((x) => (<li key={x} className="flex items-center gap-2.5"><Tick />{x}</li>))}
            </ul>
            <HeroEditPeek />
          </div>

          {/* Live price panel: sticky beside the message on large screens */}
          <div className={`rounded-[2rem] border border-line bg-surface p-6 sm:p-8 lg:sticky lg:top-24 ${SHADOW}`} role="group" aria-label={p.controls}>
            <p className="font-heading text-lg font-semibold tracking-tight">{c.title}</p>
            <div className="mt-6 grid gap-6">
              <div>
                <label htmlFor="words" className="mb-2 block text-sm font-medium">{c.words}</label>
                <input id="words" type="number" inputMode="numeric" min={0} step={100} className="field" value={quote.words || ""}
                  onChange={(e) => setQuote({ words: Math.max(0, Number(e.target.value) || 0) })} aria-describedby="words-hint" />
                <p id="words-hint" className="mt-2 text-sm text-muted">{c.wordsHint}</p>
              </div>
              <fieldset>
                <legend className="mb-2 text-sm font-medium">{c.turn}</legend>
                <div className="relative grid grid-cols-3 rounded-2xl bg-mist p-1">
                  <span aria-hidden="true" className="seg-pill absolute bottom-1 top-1 rounded-xl bg-surface shadow-sm ring-1 ring-line" style={{ width: "calc((100% - 0.5rem) / 3)", insetInlineStart: "0.25rem", ["--i" as string]: Math.max(0, TURNAROUNDS.findIndex((x) => x.id === quote.turn)) }} />
                  {TURNAROUNDS.map((tu) => {
                    const active = quote.turn === tu.id; const sv = saveBadge(tu.id);
                    return (
                      <label key={tu.id} className="relative z-10 cursor-pointer rounded-xl px-1 py-2.5 text-center transition-opacity hover:opacity-80 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cobalt">
                        <input type="radio" name="turn" className="sr-only" checked={active} onChange={() => setQuote({ turn: tu.id as TurnId })} />
                        <span className={`block text-sm font-semibold transition-colors duration-300 ${active ? "text-ink" : "text-muted"}`}>{c.turnLabels[tu.id]}</span>
                        <span className={`mt-0.5 block text-xs font-medium ${sv ? "text-emerald-brand" : "text-transparent"}`}>{sv ? `${c.save} ${sv}%` : "–"}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto]">
                <div>
                  <label htmlFor="promo" className="mb-2 block text-sm font-medium">{c.promo}</label>
                  <input id="promo" className="field uppercase" value={quote.promo} onChange={(e) => setQuote({ promo: e.target.value })} autoComplete="off" />
                </div>
                <div className="relative flex rounded-full bg-mist p-1" role="group" aria-label={c.currency}>
                  <span aria-hidden="true" className="seg-pill absolute bottom-1 top-1 rounded-full bg-cobalt" style={{ width: "calc((100% - 0.5rem) / 2)", insetInlineStart: "0.25rem", ["--i" as string]: quote.currency === "SAR" ? 0 : 1 }} />
                  {(["SAR", "USD"] as Currency[]).map((cu) => (
                    <button key={cu} type="button" aria-pressed={quote.currency === cu} onClick={() => setQuote({ currency: cu })}
                      className={`relative z-10 flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${quote.currency === cu ? "text-white" : "text-muted"}`}>{cu}</button>
                  ))}
                </div>
              </div>
              {promoTyped && (
                <p className={`flex items-center gap-2 text-sm font-medium ${base.promoValid ? "text-emerald-brand" : "text-muted"}`} role="status">
                  {base.promoValid ? <CheckCircle weight="bold" size={18} aria-hidden="true" /> : <Info weight="bold" size={18} aria-hidden="true" />}
                  {base.promoValid ? `${c.promoApply} (−${Math.round(base.promoPct * 100)}%)` : c.promoBad}
                </p>
              )}
            </div>
            <p className="mt-6 flex items-start gap-2 border-t border-line pt-5 text-sm leading-relaxed text-muted"><Info weight="bold" size={18} className="mt-0.5 shrink-0" aria-hidden="true" />{c.note}</p>
          </div>
        </div>

        {/* Plans: one large featured card beside two stacked ones (not three equal tiles) */}
        <div className="grid gap-6 pb-12 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div className="min-w-0 lg:sticky lg:top-24">{plan("premium", true)}</div>
          <div className="flex min-w-0 flex-col gap-6">{plan("standard", false)}{plan("pro", false)}</div>
        </div>

        {/* Other ways in: a plain list, not more cards */}
        <ul className="divide-y divide-line border-y border-line">
          {strip.map(({ k, it, fn }) => (
            <li key={k} className="grid items-center gap-2 py-5 sm:grid-cols-[10rem_1fr_auto] sm:gap-8">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">{it.k}</span>
              <div>
                <p className="font-heading text-lg font-semibold tracking-tight">{it.t}</p>
                <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted">{it.d}</p>
              </div>
              <button type="button" onClick={fn} className="group inline-flex items-center gap-2 text-sm font-semibold text-cobalt-fg">
                <span className="group-hover:underline">{it.cta}</span><ArrowRight weight="bold" size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <p className="py-10"><a href="#compare" className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt-fg hover:underline">{p.compare}<ArrowDown weight="bold" size={16} aria-hidden="true" /></a></p>
      </div>
    </section>
  );
}

"use client";
import { useApp } from "./Providers";
import { PEEK, PEEK_NOTES } from "@/lib/data";

/** A compact tracked-changes snippet: shows what the service produces before the visitor reaches the pricing. */
export default function HeroEditPeek() {
  const { t } = useApp();
  return (
    <figure className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-xl border border-line bg-surface text-start shadow-sm" aria-label={t.show.caption}>
      <div className="flex items-center gap-2 border-b border-line bg-mist px-3 py-2" dir="ltr">
        <span className="h-2 w-2 rounded-full bg-rose-400" /><span className="h-2 w-2 rounded-full bg-amber-400" /><span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span className="ms-2 text-xs font-semibold text-muted">manuscript.docx · Track Changes</span>
      </div>
      <p dir="ltr" lang="en" className="px-4 pb-3 pt-4 font-serif text-base leading-relaxed sm:text-lg">
        {PEEK.map((g, i) => g.k === "same" ? <span key={i}>{g.t}</span>
          : g.k === "del" ? <del key={i} className="text-rose-600 decoration-rose-600 dark:text-rose-400 dark:decoration-rose-400">{g.t}</del>
          : <span key={i} className="rounded bg-emerald-brand/15 px-0.5 text-emerald-700 underline decoration-emerald-brand decoration-2 underline-offset-2 dark:text-emerald-300">{g.t}<sup className="ms-0.5 text-xs font-bold">{(g.c ?? 0) + 1}</sup></span>)}
      </p>
      <ol dir="ltr" lang="en" className="flex flex-wrap gap-2 border-t border-line px-4 py-2.5 text-xs text-muted">
        {PEEK_NOTES.map((n, i) => (<li key={n} className="flex items-center gap-1.5"><span className="grid h-4 w-4 place-items-center rounded-full bg-cobalt text-xs font-bold leading-none text-white">{i + 1}</span>{n}</li>))}
      </ol>
      <figcaption className="sr-only">{t.show.caption}</figcaption>
    </figure>
  );
}

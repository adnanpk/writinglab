"use client";
import { LockKey, FileText, ShieldCheck, UsersThree } from "@phosphor-icons/react";
import { useApp } from "./Providers";

const ICONS = [ShieldCheck, LockKey, FileText, UsersThree];

/** Plain divided row: logic grouping with lines, no boxes. */
export default function TrustBar() {
  const { t } = useApp();
  return (
    <section aria-label="Trust" className="border-y border-line bg-mist">
      <ul className="container-x grid gap-px sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line rtl:lg:divide-x-reverse">
        {t.trust.items.map((it, i) => {
          const Icon = ICONS[i];
          return (
            <li key={it.t} className="flex items-start gap-3 py-6 lg:px-6 lg:first:ps-0 lg:last:pe-0">
              <Icon weight="bold" size={22} className="mt-0.5 shrink-0 text-cobalt-fg" aria-hidden="true" />
              <div><p className="text-sm font-semibold">{it.t}</p><p className="mt-1 text-sm leading-relaxed text-muted">{it.d}</p></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

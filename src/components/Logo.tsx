"use client";
import { useApp } from "./Providers";
import { SEAL_POINTS_100 } from "@/lib/storyGeometry";

/** The Writing Lab seal: a scalloped navy rosette with a "W" made of two crossing V-strokes (cream = the error, gold = the correction). */
export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <polygon points={SEAL_POINTS_100} fill="#0B1B3A" stroke="#C9A24B" strokeWidth="1.2" strokeLinejoin="round" />
      {size >= 28 && <circle cx="50" cy="50" r="38" stroke="#C9A24B" strokeWidth="1.4" />}
      <g strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M29 35L41 65L53 35" stroke="#F6F1E4" />
        <path d="M47 35L59 65L71 35" stroke="#C9A24B" />
      </g>
    </svg>
  );
}
export default function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const { lang } = useApp();
  const ar = lang === "ar";
  return (
    <span className="inline-flex items-center gap-2.5" dir={ar ? "rtl" : "ltr"}>
      <LogoMark />
      {ar ? (
        // Arabic lockup: the Arabic name in DIN Next Arabic Bold, no tracking (it would break the joins)
        <span className={`${compact ? "max-[379px]:hidden " : ""}whitespace-nowrap font-body text-[21px] font-bold leading-none sm:text-[24px] ${light ? "text-white" : "text-ink"}`}>مختبر الكتابة</span>
      ) : (
        <span className={`${compact ? "max-[379px]:hidden " : ""}whitespace-nowrap font-serif text-[15px] font-medium uppercase tracking-[0.2em] sm:text-[17px] ${light ? "text-white" : "text-ink"}`}>
          Writing Lab
        </span>
      )}
    </span>
  );
}

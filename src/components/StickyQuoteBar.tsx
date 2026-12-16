"use client";
import { useEffect, useState } from "react";
import { useApp } from "./Providers";

/** Phones only: keeps the main action within thumb reach once the hero has scrolled away. */
export default function StickyQuoteBar() {
  const { t, openModal, modal } = useApp();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 520);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const visible = show && !modal;
  return (
    <div aria-hidden={!visible} inert={!visible} className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-page/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${visible ? "translate-y-0" : "translate-y-full"}`}>
      <div className="flex gap-2">
        <button type="button" onClick={() => openModal("quote")} className="btn-primary flex-1 !py-3">{t.nav.quote}</button>
        <button type="button" onClick={() => openModal("sample")} className="btn-ghost !px-4 !py-3">{t.nav.freeSample}</button>
      </div>
    </div>
  );
}

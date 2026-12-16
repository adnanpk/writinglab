"use client";
import { useEffect, useRef, useState } from "react";

/** Counts to a new value so a price change is legible, and holds an accent colour before settling back (the colour
 *  cue is kept under reduced motion). Always starts from the value currently on screen, so it never dips.
 *  resetKey: when it changes (e.g. currency) the value jumps instead of tweening between unrelated units. */
export default function AnimatedNumber({ value, format, spoken, resetKey }: { value: number; format: (n: number) => string; spoken?: (n: number) => string; resetKey?: string }) {
  const [shown, setShown] = useState(value);
  const live = useRef(value);          // numeric value currently displayed
  const el = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);
  const prevKey = useRef(resetKey);
  const target = useRef(value);

  useEffect(() => {
    if (value === target.current && prevKey.current === resetKey) return; // nothing changed (first mount, re-render)
    target.current = value;
    cancelAnimationFrame(raf.current);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const jump = prevKey.current !== resetKey; prevKey.current = resetKey;
    const node = el.current;
    if (node && typeof node.animate === "function") {
      node.animate(
        [{ color: "rgb(var(--accent))", offset: 0 }, { color: "rgb(var(--accent))", offset: 0.4 }, { color: getComputedStyle(node).color, offset: 1 }],
        { duration: 1100, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
      );
    }
    if (reduce || jump) { live.current = value; setShown(value); return; }
    const a = live.current, b = value, start = performance.now(), dur = 450;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const v = a + (b - a) * (1 - Math.pow(1 - t, 4)); // exponential ease-out, monotonic from a to b
      live.current = v; setShown(v);
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, resetKey]);

  return (
    <>
      <span ref={el} aria-hidden="true" className="tabular-nums">{format(shown)}</span>
      <span className="sr-only">{(spoken ?? format)(value)}</span>
    </>
  );
}

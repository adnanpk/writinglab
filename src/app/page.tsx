import HeroCalculator from "@/components/HeroCalculator";
import TrustBar from "@/components/TrustBar";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import BeforeAfterShowcase from "@/components/BeforeAfterShowcase";
import LiveEditAnimation from "@/components/LiveEditAnimation";
import WorkflowSteps from "@/components/WorkflowSteps";
import WritingServices from "@/components/WritingServices";
import Testimonials from "@/components/Testimonials";
import FaqAccordion from "@/components/FaqAccordion";
import FinalCta from "@/components/FinalCta";
import JsonLd from "@/components/JsonLd";
import { faqLd, serviceLd } from "@/lib/schema";
import { SHOW_TESTIMONIALS } from "@/lib/site";
import type { ReactNode } from "react";

/** Alternating bands after the hero: dark, light, dark, light ... ending light before the dark footer. */
const Dark = ({ children }: { children: ReactNode }) => <div data-surface="dark" className="bg-page text-ink">{children}</div>;
const Light = ({ children }: { children: ReactNode }) => <div className="bg-page text-ink">{children}</div>;

export default function Home() {
  // Order follows the decision: price -> trust -> proof (the edit) -> detail. Bands alternate, so with the
  // testimonials gated off an even number of bands remain and the last one is light.
  const bands: ReactNode[] = [
    <TrustBar key="trust" />,
    <BeforeAfterShowcase key="show" />,
    <ComparisonMatrix key="compare" />,
    <LiveEditAnimation key="live" />,
    <WorkflowSteps key="flow" />,
    <WritingServices key="writing" />,
    ...(SHOW_TESTIMONIALS ? [<Testimonials key="testi" />] : []),
    <FaqAccordion key="faq" />,
    <FinalCta key="cta" />,
  ];
  const dark = bands.length % 2 === 0; // first band is dark when the count is even, so the last is light
  return (
    <main id="main">
      <JsonLd data={serviceLd()} />
      <JsonLd data={faqLd()} />
      <HeroCalculator />
      {bands.map((b, i) => (i % 2 === (dark ? 0 : 1) ? <Dark key={i}>{b}</Dark> : <Light key={i}>{b}</Light>))}
    </main>
  );
}

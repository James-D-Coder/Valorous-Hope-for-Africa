import type { Metadata } from "next";
import {
  REFERENCE_FRAMEWORK,
  SIGNIFICANCE_GROUPS,
} from "@/data/vhayData";
import { PageHero } from "@/components/sections/PageHero";
import { ImpactStrip } from "@/components/sections/ImpactStrip";
import { AfricanChallengeSection } from "@/components/sections/AfricanChallengeSection";
import { EbonyiNeedsSection } from "@/components/sections/EbonyiNeedsSection";
import { SdgAlignmentSection } from "@/components/sections/SdgAlignmentSection";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Impact & Evidence Framework",
  description:
    "VHAY’s documented impact (500+ Ebonyians empowered, 600+ medical outreach reach, 13 countries), continental SDG statistics, Ebonyi 13-LGA assessment, and evidence framework.",
};

export default function ImpactPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Our Impact"
        title="Documented Impact &"
        highlight="Evidence-Based Development"
        description="Consistent interventions, responsible partnerships, measurable outcomes, and alignment with the UN 2030 Sustainable Development Goals."
      />

      <ImpactStrip showDetailedBullets />

      <AfricanChallengeSection />

      <EbonyiNeedsSection showLink={false} />

      <SdgAlignmentSection id="sdgs" />

      {/* Significance & Reference Framework */}
      <RevealSection
        id="accountability"
        className="bg-[var(--vhay-ivory)] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-[var(--vhay-border)] space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Reference Framework &amp; Evidence
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold">
              Authoritative Citations &amp; Accountability
            </h2>
            <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
              {REFERENCE_FRAMEWORK.intro}
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--vhay-ink)]">
              {REFERENCE_FRAMEWORK.references.map((ref) => (
                <li
                  key={ref}
                  className="p-3 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)]"
                >
                  {ref}
                </li>
              ))}
            </ul>
            <p className="text-xs text-[var(--vhay-muted)] leading-relaxed pt-2 border-t border-[var(--vhay-border)]">
              {REFERENCE_FRAMEWORK.recommendation}
            </p>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-[var(--vhay-border)] space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Significance Across Society
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold">
              Translating Potential Into Progress
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SIGNIFICANCE_GROUPS.map((row) => (
                <div
                  key={row.group}
                  className="p-3.5 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)]"
                >
                  <div className="text-xs font-bold text-[var(--vhay-ink)]">
                    {row.group}
                  </div>
                  <div className="text-[11px] text-[var(--vhay-muted)] mt-0.5 leading-relaxed">
                    {row.benefit}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>
    </main>
  );
}

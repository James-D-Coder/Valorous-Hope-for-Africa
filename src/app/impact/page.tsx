import type { Metadata } from "next";
import { BENEFITS_MATRIX } from "@/data/vhayData";
import { PageHero } from "@/components/sections/PageHero";
import { ImpactStrip } from "@/components/sections/ImpactStrip";
import { EbonyiNeedsSection } from "@/components/sections/EbonyiNeedsSection";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Impact & Needs Assessment",
  description:
    "Verified VHAY reach statistics, October 2025 Ebonyi State 13-LGA / 70+ Communities Needs Assessment, Akaeze case study, and institutional accountability framework.",
};

export default function ImpactPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Our Impact"
        title="Measurable Reach &"
        highlight="Evidence-Based Impact"
        description="VHAY combines grassroots fieldwork across 13 Ebonyi LGAs and 70+ communities with transparent beneficiary documentation and monitoring."
      />

      <ImpactStrip />

      <EbonyiNeedsSection showLink={false} />

      {/* Accountability & Monitoring */}
      <RevealSection
        id="accountability"
        className="bg-[var(--vhay-ivory)] py-14 border-t border-[var(--vhay-border)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-[var(--vhay-border)] space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Transparency &amp; Governance
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold">
              Our Accountability Priorities
            </h2>
            <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
              Public confidence is essential to non-profit stewardship. Every contribution is managed responsibly and directed towards its intended purpose:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--vhay-ink)]">
              <li>• Documenting programme activities and verified beneficiaries.</li>
              <li>• Maintaining clear records of donations and programme expenditure.</li>
              <li>• Reporting openly on completed interventions and outcomes.</li>
              <li>• Documenting field challenges and lessons learned.</li>
              <li>• Monitoring beneficiary progress after skills &amp; equipment handovers.</li>
              <li>• Reconciling historical and current impact figures before external audit.</li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-[var(--vhay-border)] space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Long-Term Societal Value
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold">
              Benefits Extending Beyond Individuals
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BENEFITS_MATRIX.map((row) => (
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

import type { Metadata } from "next";
import { CHALLENGE_RESPONSE_TABLE, DEVELOPMENT_STEPS } from "@/data/vhayData";
import { PageHero } from "@/components/sections/PageHero";
import { SevenPointAgendaSection } from "@/components/sections/SevenPointAgendaSection";
import { SdgAlignmentSection } from "@/components/sections/SdgAlignmentSection";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Seven-Point Development Agenda",
  description:
    "Explore VHAY’s Seven-Point Development Agenda, UN 2030 SDG alignment, systemic solutions, and five-step community development approach.",
};

export default function AgendaPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Our Seven-Point Agenda"
        title="Seven Strategic Pillars,"
        highlight="One Integrated Approach"
        description="Because development challenges are interconnected, VHAY’s seven pillars complement one another — linking skills, education, healthcare, agriculture, environment, enterprise, and leadership."
      />

      <SevenPointAgendaSection showLinkToFullPage={false} />

      <SdgAlignmentSection />

      {/* Problems vs Solutions Matrix */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Systemic Solutions
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold mt-1">
              The Problems We Address &amp; Our Response
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {CHALLENGE_RESPONSE_TABLE.map((row) => (
              <div
                key={row.challenge}
                className="p-4 rounded-2xl bg-white border border-[var(--vhay-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="text-xs sm:text-sm font-semibold text-[var(--vhay-terracotta)]">
                  {row.challenge}
                </span>
                <span className="text-xs text-[var(--vhay-gold)] font-bold hidden sm:inline">
                  →
                </span>
                <span className="text-xs sm:text-sm font-medium text-[var(--vhay-forest)] sm:text-right">
                  {row.response}
                </span>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 5-Step Development Approach */}
      <RevealSection className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Methodology
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold mt-1">
              From Challenges to Lasting Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DEVELOPMENT_STEPS.map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)]"
              >
                <div className="text-xl font-serif-editorial font-bold text-[var(--vhay-gold)]">
                  {s.step}
                </div>
                <h3 className="font-serif-editorial text-base font-bold mt-1">
                  {s.title}
                </h3>
                <p className="text-xs text-[var(--vhay-muted)] mt-1.5 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </main>
  );
}

"use client";

import { SDG_ALIGNMENTS, SDG_DISCLAIMER } from "@/data/vhayData";
import {
  RevealSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function SdgAlignmentSection({ id = "sdgs" }: { id?: string }) {
  return (
    <RevealSection
      id={id}
      className="bg-white border-b border-[var(--vhay-border)] py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
            UN 2030 Agenda • 17 Goals &amp; 169 Targets
          </div>
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[var(--vhay-ink)]">
            The Sustainable Development Goals (SDGs)
          </h2>
          <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
            VHAY aligns its programmes with the United Nations 2030 Agenda for Sustainable Development across all 17 goals.
          </p>
        </div>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {SDG_ALIGNMENTS.map((sdg) => (
            <StaggerItem
              key={sdg.num}
              className="p-4 rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] hover:border-[var(--vhay-gold)] transition flex flex-col justify-between"
            >
              <div>
                <div className="mb-2.5">
                  <span
                    style={{ backgroundColor: sdg.color }}
                    className="inline-flex items-center justify-center px-2.5 py-1 rounded-md text-white text-[11px] font-bold tracking-wide"
                  >
                    SDG {sdg.num}
                  </span>
                </div>
                <h3 className="font-serif-editorial text-base font-bold text-[var(--vhay-ink)]">
                  {sdg.title}
                </h3>
                <p className="text-xs text-[var(--vhay-muted)] mt-1.5 leading-relaxed">
                  {sdg.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="p-4 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-xs text-[var(--vhay-muted)] leading-relaxed">
          {SDG_DISCLAIMER}
        </div>
      </div>
    </RevealSection>
  );
}

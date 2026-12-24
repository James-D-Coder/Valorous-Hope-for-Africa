"use client";

import {
  AFRICAN_CHALLENGE_CLOSING,
  AFRICAN_CHALLENGE_INTRO,
  AFRICAN_CHALLENGE_SOURCES,
  AFRICAN_CHALLENGE_STATS,
} from "@/data/vhayData";
import {
  RevealSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function AfricanChallengeSection() {
  return (
    <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              The African Development Challenge
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[var(--vhay-ink)]">
              Why VHAY Matters
            </h2>
            {AFRICAN_CHALLENGE_INTRO.map((para) => (
              <p
                key={para}
                className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white p-5 border border-[var(--vhay-border)] space-y-2.5">
            {AFRICAN_CHALLENGE_CLOSING.map((para) => (
              <p
                key={para}
                className="text-xs text-[var(--vhay-ink)] leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AFRICAN_CHALLENGE_STATS.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="rounded-2xl bg-white p-5 sm:p-6 border border-[var(--vhay-border)] shadow-xs hover:border-[var(--vhay-gold)] transition flex flex-col justify-between"
            >
              <div>
                <div className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[var(--vhay-gold)]">
                  {stat.value}
                </div>
                <h3 className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--vhay-ink)] mt-2">
                  {stat.label}
                </h3>
              </div>
              <p className="text-xs text-[var(--vhay-muted)] mt-2.5 leading-relaxed">
                {stat.detail}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <p className="text-[11px] text-[var(--vhay-muted)] italic">
          {AFRICAN_CHALLENGE_SOURCES}
        </p>
      </div>
    </RevealSection>
  );
}

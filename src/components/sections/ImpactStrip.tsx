"use client";

import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import {
  IMPACT_BULLETS,
  IMPACT_METRICS,
  IMPACT_STORY,
} from "@/data/vhayData";
import {
  AnimatedCounter,
  RevealSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function ImpactStrip({ showDetailedBullets = false }: { showDetailedBullets?: boolean }) {
  return (
    <RevealSection className="bg-white border-b border-[var(--vhay-border)] py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Documented Impact &amp; Organisational Footprint
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--vhay-ink)] mt-1">
              Tangible Outcomes Across Nigeria &amp; Africa
            </h2>
          </div>
          <p className="text-xs text-[var(--vhay-muted)] max-w-md">
            VHAY’s work is rooted in practical community engagement and the belief that development should be demonstrated through measurable, verifiable outcomes.
          </p>
        </div>

        <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {IMPACT_METRICS.map((item) => (
            <StaggerItem
              key={item.label}
              className="p-4 sm:p-5 rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-center hover:border-[var(--vhay-gold)] transition"
            >
              <div className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--vhay-ink)]">
                <AnimatedCounter target={item.target} suffix={item.suffix} />
              </div>
              <div className="text-xs font-semibold text-[var(--vhay-ink)] mt-1.5">
                {item.label}
              </div>
              <div className="text-[11px] text-[var(--vhay-muted)] mt-0.5 leading-snug">
                {item.detail}
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {showDetailedBullets && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
            <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
                Documented Activities &amp; Records
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--vhay-ink)]">
                {IMPACT_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-[var(--vhay-gold)] font-bold">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#171411] text-[#FAF7F2] border border-[#2E2923] space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F3D191]">
                  How VHAY Started
                </div>
                <p className="text-xs sm:text-sm text-[#E5DDD0] leading-relaxed">
                  {IMPACT_STORY.fundingNote}
                </p>
                <p className="text-xs text-[#CEC5B9] italic leading-relaxed">
                  {IMPACT_STORY.philosophyNote}
                </p>
              </div>
              <p className="text-[11px] text-[#B8AFA3] pt-3 border-t border-[#2E2923] leading-relaxed">
                {IMPACT_STORY.verificationNote}
              </p>
            </div>
          </div>
        )}

        {!showDetailedBullets && (
          <div className="px-4 py-3 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-xs text-[var(--vhay-muted)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[var(--vhay-gold)] shrink-0 mt-0.5" />
              <span>{IMPACT_STORY.philosophyNote}</span>
            </div>
            <Link
              href="/impact"
              className="inline-flex items-center gap-1 font-semibold text-[var(--vhay-gold)] hover:underline shrink-0"
            >
              Impact &amp; Continental Data <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </RevealSection>
  );
}

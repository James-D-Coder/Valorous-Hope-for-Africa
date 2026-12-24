"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import {
  AGENDA_INTEGRATION_NOTE,
  AGENDA_PILLARS,
  FIVE_AIMS,
} from "@/data/vhayData";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export function SevenPointAgendaSection({
  showLinkToFullPage = true,
}: {
  showLinkToFullPage?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activePillar = AGENDA_PILLARS[activeIdx];

  return (
    <RevealSection id="agenda" className="bg-white border-b border-[var(--vhay-border)] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
              Strategic Framework
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[var(--vhay-ink)]">
              The Seven-Point Agenda of VHAY
            </h2>
            <p className="text-xs sm:text-sm text-[var(--vhay-muted)] mt-2 leading-relaxed">
              Each pillar addresses a specific development barrier while contributing to the transformation of individuals and communities across Africa.
            </p>
          </div>
          {showLinkToFullPage && (
            <Link
              href="/agenda"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--vhay-gold)] hover:underline"
            >
              Full Agenda &amp; Approach <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* MOBILE & TABLET: Vertical Expandable Accordion Stack */}
        <div className="lg:hidden space-y-2.5">
          {AGENDA_PILLARS.map((pillar, idx) => {
            const isOpen = idx === activeIdx;
            return (
              <div
                key={pillar.slug}
                className={`rounded-2xl border transition ${
                  isOpen
                    ? "border-[var(--vhay-gold)] bg-[var(--vhay-ivory)] shadow-sm"
                    : "border-[var(--vhay-border)] bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(isOpen ? -1 : idx)}
                  className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-serif-editorial font-bold text-xs shrink-0 transition ${
                        isOpen
                          ? "bg-[#171411] text-[#F3D191]"
                          : "bg-[var(--vhay-gold-soft)] text-[var(--vhay-gold)]"
                      }`}
                    >
                      {pillar.num}
                    </span>
                    <span className="text-sm font-semibold text-[var(--vhay-ink)] leading-snug">
                      {pillar.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--vhay-gold)] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-2 space-y-3 border-t border-[var(--vhay-border)]">
                        <p className="text-xs text-[var(--vhay-muted)] leading-relaxed">
                          {pillar.summary}
                        </p>
                        <p className="text-xs text-[var(--vhay-ink)] leading-relaxed">
                          {pillar.detail}
                        </p>
                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[var(--vhay-border)] bg-[#171411]">
                          <Image
                            src={pillar.image}
                            alt={pillar.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            style={{ objectPosition: pillar.imagePosition }}
                            className="object-cover scale-[1.01]"
                          />
                        </div>
                        <div className="p-3.5 rounded-xl bg-white border border-[var(--vhay-border)]">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--vhay-gold)] mb-1.5">
                            Key Interventions
                          </div>
                          <ul className="space-y-1 text-xs text-[var(--vhay-ink)]">
                            {pillar.interventions.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="text-[var(--vhay-gold)]">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="grid grid-cols-1 gap-2 text-xs">
                          <div className="p-3 rounded-xl bg-white border border-[var(--vhay-border)]">
                            <strong className="text-[var(--vhay-terracotta)]">Solutions we provide:</strong>{" "}
                            {pillar.solves}
                          </div>
                          <div className="p-3 rounded-xl bg-white border border-[var(--vhay-border)]">
                            <strong className="text-[var(--vhay-forest)]">Expected benefits:</strong>{" "}
                            {pillar.benefits}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* DESKTOP: Vertical Selector Rail + Animated Detail Panel */}
        <div className="hidden lg:grid grid-cols-12 gap-7 items-start">
          <div className="col-span-5 flex flex-col gap-2.5">
            {AGENDA_PILLARS.map((pillar, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={pillar.slug}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative text-left px-4 py-3.5 rounded-xl border transition flex items-center gap-3.5 ${
                    active
                      ? "bg-[#171411] text-white border-[#171411] shadow-md"
                      : "bg-[var(--vhay-ivory)] text-[var(--vhay-ink)] border-[var(--vhay-border)] hover:border-[var(--vhay-gold)]"
                  }`}
                >
                  <span
                    className={`font-serif-editorial font-bold text-sm ${
                      active ? "text-[#F3D191]" : "text-[var(--vhay-gold)]"
                    }`}
                  >
                    {pillar.num}
                  </span>
                  <span className="text-sm font-semibold leading-snug">{pillar.title}</span>
                </button>
              );
            })}
          </div>

          <div className="col-span-7">
            <AnimatePresence mode="wait">
              {activePillar && (
                <motion.div
                  key={activePillar.slug}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] p-7 space-y-5 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
                      Pillar {activePillar.num} of 07
                    </span>
                    <span className="text-xs font-medium text-[var(--vhay-muted)]">
                      VHAY Development Framework
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif-editorial text-2xl font-bold text-[var(--vhay-ink)]">
                      {activePillar.title}
                    </h3>
                    <p className="text-sm text-[var(--vhay-muted)] mt-1.5 leading-relaxed">
                      {activePillar.summary}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--vhay-ink)] mt-2 leading-relaxed">
                      {activePillar.detail}
                    </p>
                  </div>

                  <div className="relative h-80 rounded-xl overflow-hidden border border-[var(--vhay-border)] bg-[#171411]">
                    <Image
                      src={activePillar.image}
                      alt={activePillar.imageAlt}
                      fill
                      sizes="600px"
                      style={{ objectPosition: activePillar.imagePosition }}
                      className="object-cover scale-[1.01]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="p-4 rounded-xl bg-white border border-[var(--vhay-border)]">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--vhay-gold)] mb-2">
                        Our Interventions
                      </div>
                      <ul className="space-y-1.5 text-xs text-[var(--vhay-ink)]">
                        {activePillar.interventions.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[var(--vhay-gold)]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-white border border-[var(--vhay-border)]">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--vhay-terracotta)] mb-1">
                          Solutions We Provide
                        </div>
                        <p className="text-xs text-[var(--vhay-muted)] leading-relaxed">
                          {activePillar.solves}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-white border border-[var(--vhay-border)]">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--vhay-forest)] mb-1">
                          Expected Benefits
                        </div>
                        <p className="text-xs text-[var(--vhay-muted)] leading-relaxed">
                          {activePillar.benefits}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Integrated Approach Note */}
        <div className="mt-8 rounded-2xl bg-[#171411] text-[#FAF7F2] p-5 sm:p-6 border border-[#2E2923] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#E5DDD0] leading-relaxed max-w-4xl">
            {AGENDA_INTEGRATION_NOTE.body}
          </p>
          <span className="text-xs font-bold text-[#F3D191] shrink-0 sm:text-right">
            {AGENDA_INTEGRATION_NOTE.conclusion}
          </span>
        </div>

        {/* Five Aims of VHAY Banner */}
        <div className="mt-10 rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
                Project Goals &amp; Objectives • Starting from Ebonyi State
              </span>
              <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--vhay-ink)]">
                The Five Aims of VHAY
              </h3>
            </div>
            <span className="text-xs text-[var(--vhay-muted)]">
              Skill Empowerment • Free Medical Care • Verifiable Data • Inclusion • GDP Growth
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {FIVE_AIMS.map((aim) => (
              <div
                key={aim.num}
                className="p-4 rounded-xl bg-white border border-[var(--vhay-border)] hover:border-[var(--vhay-gold)] transition"
              >
                <div className="text-lg font-serif-editorial font-bold text-[var(--vhay-gold)]">
                  {aim.num}.
                </div>
                <p className="text-xs text-[var(--vhay-ink)] font-medium mt-1.5 leading-relaxed">
                  {aim.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

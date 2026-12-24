"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SDG_ALIGNMENTS, SDG_DISCLAIMER } from "@/data/vhayData";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export function SdgAlignmentSection({ id = "sdgs" }: { id?: string }) {
  const [filter, setFilter] = useState<"core" | "all">("core");

  const visible =
    filter === "core"
      ? SDG_ALIGNMENTS.filter((s) => s.isCorePriority)
      : SDG_ALIGNMENTS;

  return (
    <RevealSection
      id={id}
      className="bg-white border-b border-[var(--vhay-border)] py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              UN 2030 Agenda • 17 Goals &amp; 169 Targets
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[var(--vhay-ink)]">
              The Sustainable Development Goals (SDGs)
            </h2>
            <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
              VHAY aligns its programmes with the United Nations 2030 Agenda for Sustainable Development. Our seven-point agenda contributes to all 17 goals at different levels, with core programme priorities alongside broader enabling contributions.
            </p>
          </div>

          <div className="inline-flex rounded-xl bg-[var(--vhay-ivory)] p-1 border border-[var(--vhay-border)] text-xs shrink-0">
            <button
              type="button"
              onClick={() => setFilter("core")}
              className={`px-3.5 py-2 rounded-lg font-semibold transition ${
                filter === "core"
                  ? "bg-[#171411] text-white"
                  : "text-[var(--vhay-muted)] hover:text-[var(--vhay-ink)]"
              }`}
            >
              Core Priorities (13)
            </button>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-3.5 py-2 rounded-lg font-semibold transition ${
                filter === "all"
                  ? "bg-[#171411] text-white"
                  : "text-[var(--vhay-muted)] hover:text-[var(--vhay-ink)]"
              }`}
            >
              All 17 SDGs
            </button>
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5"
        >
          {visible.map((sdg) => (
            <motion.div
              layout
              key={sdg.num}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="p-4 rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] hover:border-[var(--vhay-gold)] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    style={{ backgroundColor: sdg.color }}
                    className="inline-flex items-center justify-center px-2.5 py-1 rounded-md text-white text-[11px] font-bold tracking-wide"
                  >
                    SDG {sdg.num}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--vhay-muted)]">
                    {sdg.isCorePriority ? "Established Link" : "Enabling Link"}
                  </span>
                </div>
                <h3 className="font-serif-editorial text-base font-bold text-[var(--vhay-ink)]">
                  {sdg.title}
                </h3>
                <p className="text-xs text-[var(--vhay-muted)] mt-1.5 leading-relaxed">
                  {sdg.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="p-4 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-xs text-[var(--vhay-muted)] leading-relaxed">
          {SDG_DISCLAIMER}
        </div>
      </div>
    </RevealSection>
  );
}

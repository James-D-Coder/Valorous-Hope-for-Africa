"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { STATS_SETS } from "@/data/vhayData";
import { AnimatedCounter, RevealSection } from "@/components/motion/MotionPrimitives";

export function ImpactStrip() {
  const [mode, setMode] = useState<"verified" | "web">("verified");
  const current = STATS_SETS[mode];

  return (
    <RevealSection className="bg-white border-b border-[var(--vhay-border)] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Measured Reach &amp; Accountability
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--vhay-ink)] mt-1">
              Our Footprint Across Nigeria &amp; Africa
            </h2>
          </div>

          <div className="inline-flex rounded-xl bg-[var(--vhay-ivory)] p-1 border border-[var(--vhay-border)] text-xs">
            <button
              type="button"
              onClick={() => setMode("verified")}
              className={`px-3.5 py-2 rounded-lg transition font-semibold ${
                mode === "verified"
                  ? "bg-[#171411] text-white shadow-xs"
                  : "text-[var(--vhay-muted)] hover:text-[var(--vhay-ink)]"
              }`}
            >
              Feb 2026 Verified Profile
            </button>
            <button
              type="button"
              onClick={() => setMode("web")}
              className={`px-3.5 py-2 rounded-lg transition font-semibold ${
                mode === "web"
                  ? "bg-[#171411] text-white shadow-xs"
                  : "text-[var(--vhay-muted)] hover:text-[var(--vhay-ink)]"
              }`}
            >
              Indexed Site Figures
            </button>
          </div>
        </div>

        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4"
        >
          {current.items.map((item) => (
            <div
              key={item.label}
              className="p-4 sm:p-5 rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-center hover:border-[var(--vhay-gold)] transition"
            >
              <div className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--vhay-ink)]">
                <AnimatedCounter target={item.target} suffix={item.suffix} />
              </div>
              <div className="text-xs font-semibold text-[var(--vhay-ink)] mt-1.5">
                {item.label}
              </div>
              <div className="text-[11px] text-[var(--vhay-muted)] mt-0.5">
                {item.detail}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-5 px-4 py-3 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-xs text-[var(--vhay-muted)] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[var(--vhay-gold)] shrink-0 mt-0.5" />
          <span>{current.note}</span>
        </div>
      </div>
    </RevealSection>
  );
}

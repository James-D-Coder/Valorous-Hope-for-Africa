"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EBONYI_CHALLENGES } from "@/data/vhayData";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export function EbonyiNeedsSection({ showLink = true }: { showLink?: boolean }) {
  const [selectedId, setSelectedId] = useState(EBONYI_CHALLENGES[0].id);
  const current = EBONYI_CHALLENGES.find((c) => c.id === selectedId) ?? EBONYI_CHALLENGES[0];

  return (
    <RevealSection id="ebonyi" className="bg-[#171411] text-[#FAF7F2] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B6812E]/20 border border-[#B6812E]/40 text-xs font-semibold text-[#F3D191]">
              Evidence-Based Development • October 2025 Fieldwork
            </div>

            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold leading-tight">
              13 LGAs. 70+ Communities. Real Needs Before Assumptions.
            </h2>

            <p className="text-xs sm:text-sm text-[#CEC5B9] leading-relaxed">
              In October 2025, VHAY undertook a comprehensive community needs assessment across all 13 Local Government Areas of Ebonyi State, physically engaging more than 70 communities to understand social, educational, environmental, and infrastructural challenges.
            </p>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {EBONYI_CHALLENGES.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      active
                        ? "bg-[#B6812E] text-[#171411] border-[#B6812E]"
                        : "bg-[#221E19] text-[#D4CBC0] border-[#383128] hover:border-[#B6812E]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Finding Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl bg-[#221E19] border border-[#383128] p-5 space-y-3"
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#F3D191]">
                    {current.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#FAF7F2] mt-1.5 leading-relaxed">
                    {current.finding}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#383128]">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#8FC5A9]">
                    VHAY Structured Response
                  </div>
                  <p className="text-xs text-[#CEC5B9] mt-1 leading-relaxed">
                    {current.response}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {showLink && (
              <Link
                href="/impact"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F3D191] hover:underline pt-1"
              >
                Read Full Ebonyi Needs Report &amp; Impact <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.image}
                initial={{ opacity: 0.4, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#383128] bg-[#24201A]"
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  style={{ objectPosition: current.imagePosition }}
                  className="object-cover scale-[1.01]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                  <div className="text-xs font-semibold text-[#F3D191]">
                    Ebonyi State Field Documentation — {current.label}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="rounded-xl bg-[#2A231B] border-l-4 border-[#D4A14D] p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#F3D191]">
                Documented Example — Akaeze, Ivo LGA
              </div>
              <p className="text-xs sm:text-sm text-[#E5DDD0] mt-1 leading-relaxed">
                The February 2026 organisational profile documented electricity infrastructure in Akaeze that had remained without a functioning electricity supply for more than a decade — reinforcing why development must be rooted in real community evidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

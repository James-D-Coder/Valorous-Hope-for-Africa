"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_ITEMS, VIDEO_CATEGORIES } from "@/data/vhayData";

const CATEGORIES = [
  "All",
  "Vocational & Tools",
  "Education",
  "Healthcare",
  "Agriculture",
  "Needs Assessment",
  "Entrepreneurship",
  "Leadership",
];

export function MediaGalleryInteractive() {
  const [selectedCat, setSelectedCat] = useState("All");

  const filtered =
    selectedCat === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCat);

  return (
    <div className="space-y-14">
      {/* Documented Videos Section */}
      <div className="space-y-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
            Documentaries &amp; Field Reels
          </div>
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold mt-1">
            Seven Documentary &amp; Video Categories
          </h2>
          <p className="text-xs sm:text-sm text-[var(--vhay-muted)] mt-1.5 max-w-2xl">
            Original VHAY footage documenting real beneficiaries, school interventions, and community milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VIDEO_CATEGORIES.filter((v) => v.status === "available").map((vid) => (
            <div
              key={vid.id}
              className="rounded-2xl bg-white border border-[var(--vhay-border)] overflow-hidden shadow-xs"
            >
              <div className="aspect-video bg-[#171411]">
                <video
                  src={vid.src}
                  controls
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--vhay-gold)]">
                  Documented Video
                </span>
                <h3 className="font-serif-editorial text-lg font-bold mt-0.5">
                  {vid.title}
                </h3>
                <p className="text-xs text-[var(--vhay-muted)] mt-1.5 leading-relaxed">
                  {vid.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {VIDEO_CATEGORIES.filter((v) => v.status === "upcoming").map((vid) => (
            <div
              key={vid.id}
              className="p-4 rounded-xl bg-white border border-[var(--vhay-border)]"
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--vhay-muted)]">
                Documentary Series Slot
              </div>
              <h4 className="font-serif-editorial font-bold text-sm mt-1">
                {vid.title}
              </h4>
              <p className="text-xs text-[var(--vhay-muted)] mt-1 leading-relaxed">
                {vid.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Filterable Original Photo Archive */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Original Field Photography
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold mt-1">
              Curated VHAY Programme Gallery
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  selectedCat === cat
                    ? "bg-[#171411] text-[#F3D191] border-[#171411]"
                    : "bg-white text-[var(--vhay-muted)] border-[var(--vhay-border)] hover:border-[var(--vhay-gold)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map((item) => (
            <motion.div
              layout
              key={item.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl bg-white border border-[var(--vhay-border)] overflow-hidden shadow-xs group"
            >
              <div className="relative aspect-[4/3] bg-[#171411] overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  style={{ objectPosition: item.pos }}
                  className="object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#171411]/85 text-[#F3D191] text-[10px] font-bold">
                  {item.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-serif-editorial text-base font-bold">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--vhay-muted)] mt-1 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

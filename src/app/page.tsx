"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  ABOUT_PARAGRAPHS,
  AGENDA_PILLARS,
  CORE_VALUES,
  SDG_ALIGNMENTS,
  SITE_META,
  VHAY_PROMISE,
  VIDEO_CATEGORIES,
} from "@/data/vhayData";
import {
  RevealSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ImpactStrip } from "@/components/sections/ImpactStrip";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  return (
    <main>
      {/* 1. KINETIC HERO WITH REAL VIDEO */}
      <section className="relative bg-gradient-to-b from-[#FAF7F2] via-[#F7F1E6] to-[#FAF7F2] border-b border-[var(--vhay-border)] py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--vhay-border)] shadow-xs text-[11px] sm:text-xs font-medium text-[var(--vhay-muted)]"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--vhay-gold)]" />
                {SITE_META.name} ({SITE_META.shortName}) • Est. {SITE_META.founded}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
                className="font-serif-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[var(--vhay-ink)] leading-[1.12]"
              >
                Restoring Hope, Raising Leaders,{" "}
                <span className="text-[var(--vhay-gold)]">Rebuilding Africa.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
                className="text-sm sm:text-base text-[var(--vhay-muted)] leading-relaxed max-w-xl"
              >
                {ABOUT_PARAGRAPHS[0]}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.34, ease: EASE }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  href="/agenda"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[var(--vhay-gold)] text-[#171411] hover:bg-[#C79138] shadow-sm transition"
                >
                  Explore 7-Point Agenda <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/get-involved"
                  className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-white border border-[var(--vhay-border)] text-[var(--vhay-ink)] hover:border-[var(--vhay-gold)] transition"
                >
                  Get Involved / Partner
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.44 }}
                className="pt-1 text-xs text-[var(--vhay-muted)]"
              >
                <strong className="text-[var(--vhay-ink)]">Building Hope.</strong>{" "}
                Inspiring Generations. Preserving Legacies.
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
              className="lg:col-span-6 relative"
            >
              <div className="gold-corner-frame rounded-2xl bg-white p-2.5 sm:p-3 border border-[var(--vhay-border)] shadow-lg">
                <div className="relative aspect-video rounded-xl bg-[#171411] overflow-hidden">
                  <video
                    src="/media/videos/v_hero_video.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="-mt-5 ml-3 sm:ml-6 relative z-10 inline-flex items-center gap-3 bg-white border border-[var(--vhay-border)] rounded-xl px-3.5 py-2 shadow-md"
              >
                <div className="w-8 h-8 rounded-lg bg-[var(--vhay-gold-soft)] text-[var(--vhay-gold)] flex items-center justify-center font-bold text-xs">
                  13
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--vhay-ink)]">
                    13 African Countries • 28 Nigerian States
                  </div>
                  <div className="text-[11px] text-[var(--vhay-muted)]">
                    All 13 Ebonyi LGAs Assessed (Oct 2025)
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT FOOTPRINT STRIP */}
      <ImpactStrip />

      {/* 3. CONCISE VISION, MISSION & ABOUT TEASER */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="gold-corner-frame bg-white rounded-2xl p-6 sm:p-7 border border-[var(--vhay-border)] shadow-xs">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                Our Vision
              </div>
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--vhay-ink)] mb-2">
                Empowered, Responsible &amp; Productive Youths
              </h2>
              <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
                {SITE_META.vision}
              </p>
            </div>

            <div className="gold-corner-frame bg-white rounded-2xl p-6 sm:p-7 border border-[var(--vhay-border)] shadow-xs">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                Our Mission
              </div>
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--vhay-ink)] mb-2">
                Inclusive, Transparent &amp; People-Centred Action
              </h2>
              <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
                {SITE_META.mission}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white px-5 py-4 border border-[var(--vhay-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-[var(--vhay-muted)]">
              <strong className="text-[var(--vhay-ink)]">Beyond Temporary Assistance:</strong>{" "}
              {ABOUT_PARAGRAPHS[5]}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--vhay-gold)] hover:underline shrink-0"
            >
              About VHAY &amp; Philosophy <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* 4. COMPACT 7-POINT AGENDA PREVIEW GRID */}
      <RevealSection className="bg-white border-b border-[var(--vhay-border)] py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                Strategic Framework
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--vhay-ink)]">
                Our Seven-Point Development Agenda
              </h2>
            </div>
            <Link
              href="/agenda"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-xs font-semibold text-[var(--vhay-ink)] hover:border-[var(--vhay-gold)] transition"
            >
              Explore Full 7-Point Agenda <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {AGENDA_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.slug}>
                <Link
                  href="/agenda"
                  className="h-full p-4 rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] hover:border-[var(--vhay-gold)] transition flex flex-col justify-between block"
                >
                  <div>
                    <div className="text-base font-serif-editorial font-bold text-[var(--vhay-gold)]">
                      {pillar.num}
                    </div>
                    <h3 className="font-serif-editorial text-sm sm:text-base font-bold text-[var(--vhay-ink)] mt-1">
                      {pillar.shortTitle}
                    </h3>
                    <p className="text-xs text-[var(--vhay-muted)] mt-1.5 leading-relaxed line-clamp-3">
                      {pillar.summary}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}

            <StaggerItem>
              <Link
                href="/agenda"
                className="h-full p-4 rounded-2xl bg-[#171411] text-[#FAF7F2] border border-[#2E2923] hover:border-[#D4A14D] transition flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-[#F3D191]">
                    Integrated Approach
                  </div>
                  <h3 className="font-serif-editorial text-base font-bold mt-1.5">
                    See Interventions, Five Aims &amp; Impact Matrix
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#F3D191] mt-4 inline-flex items-center gap-1">
                  Open Agenda Page <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* 5. COMPACT EBONYI 13-LGA NEEDS SPOTLIGHT */}
      <RevealSection className="bg-[#171411] text-[#FAF7F2] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B6812E]/20 border border-[#B6812E]/40 text-xs font-semibold text-[#F3D191]">
              Evidence-Based Fieldwork • October 2025
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold leading-tight">
              13 Ebonyi LGAs. 70+ Communities. Real Needs Before Assumptions.
            </h2>
            <p className="text-xs sm:text-sm text-[#CEC5B9] leading-relaxed">
              From clean water and rural school facilities to healthcare access and the decade-long electricity gap documented in Akaeze (Ivo LGA), VHAY grounds every intervention in verified community needs and ILO/UN development data.
            </p>
            <div className="pt-1">
              <Link
                href="/impact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B6812E] text-[#171411] text-xs font-bold hover:bg-[#D4A14D] transition"
              >
                Read Needs Report &amp; Continental Data <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#383128] bg-[#24201A]">
              <Image
                src="/media/programmes/ebonyi-elders-dialogue.jpg"
                alt="VHAY field team engaging rural elders during Ebonyi needs assessment"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                style={{ objectPosition: "50% 62%" }}
                className="object-cover scale-[1.01]"
              />
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 6. MAJOR PROGRAMMES & REAL EQUIPMENT PHOTOS */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                Practical Interventions
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--vhay-ink)]">
                Skills Paired With Productive Tools
              </h2>
            </div>
            <Link
              href="/programmes"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--vhay-gold)] hover:underline"
            >
              View All Programmes <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                img: "/media/programmes/skills-baking-mixer.jpg",
                pos: "50% 30%",
                alt: "VHAY baking mixer and gas cylinder handover",
                title: "Vocational & Digital Tools",
                desc: "Training across ~15 skill areas paired with laptops, sewing machines, and working tools.",
                tag: "Training + Tools",
                color: "text-[var(--vhay-gold)]",
              },
              {
                img: "/media/programmes/edu-uniform-support.jpg",
                pos: "50% 32%",
                alt: "VHAY educational uniform and notebook support",
                title: "Scholarships & School Aid",
                desc: "Reducing educational barriers for disadvantaged students and at-risk learners.",
                tag: "Education for All",
                color: "text-[var(--vhay-gold)]",
              },
              {
                img: "/media/programmes/med-outreach-field.jpg",
                pos: "50% 58%",
                alt: "Volunteer medical outreach team serving community members",
                title: "Free Medical Outreaches",
                desc: "600+ people reached through preventive health education, screenings, and care.",
                tag: "Health & Wellness",
                color: "text-[var(--vhay-terracotta)]",
              },
              {
                img: "/media/programmes/agric-livestock-1.jpg",
                pos: "50% 75%",
                alt: "VHAY team engaging rural livestock farmers",
                title: "Agriculture & Environment",
                desc: "Supporting smallholder farmers, agribusiness, waste management, and climate awareness.",
                tag: "Sustainable Growth",
                color: "text-[var(--vhay-forest)]",
              },
            ].map((card) => (
              <StaggerItem
                key={card.title}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-[var(--vhay-border)] shadow-xs flex flex-col justify-between hover:border-[var(--vhay-gold)] transition"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[var(--vhay-border)] mb-4 bg-[#171411]">
                    <Image
                      src={card.img}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      style={{ objectPosition: card.pos }}
                      className="object-cover scale-[1.01]"
                    />
                  </div>
                  <h3 className="font-serif-editorial text-lg font-bold">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[var(--vhay-muted)] mt-1.5 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <Link
                  href="/programmes"
                  className={`mt-4 pt-3 border-t border-[var(--vhay-border)] text-xs font-semibold inline-block ${card.color} hover:underline`}
                >
                  {card.tag} →
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* 7. COMPACT FOUNDER SPOTLIGHT & 8 CORE VALUE PILLS */}
      <RevealSection className="bg-white border-b border-[var(--vhay-border)] py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <div className="gold-corner-frame rounded-2xl bg-[var(--vhay-ivory)] p-2.5 border border-[var(--vhay-border)] shadow-xs">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#171411]">
                <Image
                  src="/media/programmes/founder-speaking.jpg"
                  alt="Akuma Shedrack Chukwuebuka, Founder of VHAY"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  style={{ objectPosition: "50% 24%" }}
                  className="object-cover scale-[1.01]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                  Founder &amp; Core Values
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--vhay-ink)]">
                  {SITE_META.founder}
                </h2>
              </div>
              <Link
                href="/about"
                className="text-xs font-semibold text-[var(--vhay-gold)] hover:underline"
              >
                Full Bio, Values &amp; 10 Future Goals →
              </Link>
            </div>

            <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
              Founded in July 2022 through personal contributions of the founder, volunteers, and supporters, VHAY is built on ethical, people-centred leadership.
            </p>

            <div className="flex flex-wrap gap-2">
              {CORE_VALUES.map((val) => (
                <span
                  key={val.name}
                  className="px-3 py-1.5 rounded-lg bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-xs font-semibold text-[var(--vhay-ink)]"
                >
                  {val.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 8. UN 2030 SDGs ALIGNMENT STRIP */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-11">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Global Framework • UN 2030 Agenda
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--vhay-ink)]">
              Aligned With All 17 Sustainable Development Goals
            </h2>
            <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
              Our seven-point agenda connects most directly with SDGs 1–6, 8, 10, 12, 13, 15, 16, and 17 while supporting broader contributions across all 17 goals.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 lg:max-w-md justify-start lg:justify-end">
            {SDG_ALIGNMENTS.map((sdg) => (
              <span
                key={sdg.num}
                style={{ backgroundColor: sdg.color }}
                title={`SDG ${sdg.num}: ${sdg.title}`}
                className="w-8 h-8 rounded-md text-white text-xs font-bold inline-flex items-center justify-center shadow-xs"
              >
                {sdg.num}
              </span>
            ))}
          </div>
          <Link
            href="/impact#sdgs"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[var(--vhay-border)] text-xs font-semibold text-[var(--vhay-ink)] hover:border-[var(--vhay-gold)] transition shrink-0"
          >
            Explore 17 SDGs <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </RevealSection>

      {/* 9. ORIGINAL FIELD VIDEOS */}
      <RevealSection className="bg-white border-b border-[var(--vhay-border)] py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                Documented Proof &amp; Stories
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--vhay-ink)]">
                Original Field Videos &amp; Documentary Archive
              </h2>
            </div>
            <Link
              href="/media"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--vhay-gold)] hover:underline"
            >
              Browse Full Photo &amp; Video Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VIDEO_CATEGORIES.filter((v) => v.status === "available").map((vid) => (
              <div
                key={vid.id}
                className="rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] overflow-hidden shadow-xs"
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
                <div className="p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--vhay-gold)]">
                    Original VHAY Footage
                  </div>
                  <h3 className="font-serif-editorial text-base font-bold mt-0.5">
                    {vid.title}
                  </h3>
                  <p className="text-xs text-[var(--vhay-muted)] mt-1 leading-relaxed">
                    {vid.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 10. COMPACT VHAY PROMISE QUOTE + JOIN CTA */}
      <RevealSection className="bg-[var(--vhay-ivory)] py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="rounded-2xl bg-white border border-[var(--vhay-border)] p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-3xl space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
                The VHAY Promise
              </div>
              <p className="font-serif-editorial text-base sm:text-lg font-semibold text-[var(--vhay-ink)] leading-snug text-justify">
                “{VHAY_PROMISE[0]} {VHAY_PROMISE[1]}”
              </p>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--vhay-gold)] hover:underline shrink-0"
            >
              Read Full Promise <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#171411] via-[#241E17] to-[#171411] text-[#FAF7F2] p-6 sm:p-10 border border-[#383128]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F3D191] mb-2">
                  Join the Movement
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
                  Together, We Can Build a Better Africa.
                </h2>
                <p className="text-xs sm:text-sm text-[#CEC5B9] mt-2 leading-relaxed">
                  Partner with VHAY to expand skills training, scholarships, healthcare outreaches, and sustainable community transformation.
                </p>
              </div>
              <Link
                href="/get-involved"
                className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[#B6812E] text-[#171411] hover:bg-[#D4A14D] transition shrink-0"
              >
                Get Involved Now →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-7">
              {[
                { tab: "volunteer", title: "Become a Volunteer", desc: "Medical professionals, mentors, trainers & field coordinators." },
                { tab: "scholar", title: "Sponsor a Scholar", desc: "Keep disadvantaged children in school with tuition & books." },
                { tab: "equipment", title: "Donate Equipment", desc: "Laptops, sewing machines, baking & shoemaking starter kits." },
                { tab: "partner", title: "Institutional Partner", desc: "NGOs, corporates, agencies & foundations co-funding programmes." },
              ].map((item) => (
                <Link
                  key={item.tab}
                  href={`/get-involved?tab=${item.tab}`}
                  className="p-4 rounded-xl bg-[#27221C] border border-[#3D352B] hover:border-[#D4A14D] transition block"
                >
                  <div className="text-sm font-bold text-[#F3D191]">
                    {item.title}
                  </div>
                  <p className="text-xs text-[#CEC5B9] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>
    </main>
  );
}

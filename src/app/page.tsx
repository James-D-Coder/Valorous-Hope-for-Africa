"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  CORE_VALUES,
  PHILOSOPHY_PAIRS,
  SITE_META,
  VIDEO_CATEGORIES,
} from "@/data/vhayData";
import {
  RevealSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ImpactStrip } from "@/components/sections/ImpactStrip";
import { SevenPointAgendaSection } from "@/components/sections/SevenPointAgendaSection";
import { EbonyiNeedsSection } from "@/components/sections/EbonyiNeedsSection";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  return (
    <main>
      {/* SECTION 1: KINETIC HERO WITH REAL VIDEO */}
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
                A Pan-African non-profit empowering young Africans with practical vocational &amp; digital skills, productive startup equipment, educational scholarships, medical outreach, and leadership development.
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
                    All 13 Ebonyi LGAs Assessed
                  </div>
                  <div className="text-[11px] text-[var(--vhay-muted)]">
                    70+ Communities Engaged (Oct 2025)
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: IMPACT & TRANSPARENCY STRIP */}
      <ImpactStrip />

      {/* SECTION 3: VISION, MISSION & EMPOWERMENT MODEL */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="gold-corner-frame bg-white rounded-2xl p-6 sm:p-7 border border-[var(--vhay-border)] shadow-xs">
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                  Our Vision
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--vhay-ink)] mb-2.5">
                  A Prosperous, Peaceful &amp; Self-Reliant Africa
                </h2>
                <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
                  {SITE_META.vision}
                </p>
              </div>

              <div className="gold-corner-frame bg-white rounded-2xl p-6 sm:p-7 border border-[var(--vhay-border)] shadow-xs">
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                  Our Mission
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--vhay-ink)] mb-2.5">
                  Empower, Educate &amp; Engage
                </h2>
                <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
                  {SITE_META.mission}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-7 border border-[var(--vhay-border)] shadow-xs">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                Organisational Philosophy
              </div>
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--vhay-ink)] mb-2">
                Beyond Temporary Assistance
              </h2>
              <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed mb-5">
                Giving someone a skill without the means to practise it limits its benefit. VHAY connects every intervention to productive capacity:
              </p>

              <div className="space-y-2.5">
                {PHILOSOPHY_PAIRS.map((pair) => (
                  <div
                    key={pair.left}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] hover:border-[var(--vhay-gold)] transition"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[var(--vhay-ink)]">
                      {pair.left}
                    </span>
                    <span className="text-xs text-[var(--vhay-gold)] font-bold">⇄</span>
                    <span className="text-xs sm:text-sm font-medium text-[var(--vhay-muted)] text-right">
                      {pair.right}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--vhay-border)] flex justify-between items-center text-xs">
                <span className="text-[var(--vhay-muted)] italic">
                  “Acquire the capacity to improve lives and help others.”
                </span>
                <Link
                  href="/about"
                  className="font-semibold text-[var(--vhay-gold)] hover:underline shrink-0 ml-2"
                >
                  About VHAY →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 4: SEVEN-POINT AGENDA */}
      <SevenPointAgendaSection />

      {/* SECTION 5: EBONYI 13-LGA NEEDS ASSESSMENT */}
      <EbonyiNeedsSection />

      {/* SECTION 6: MAJOR PROGRAMMES & REAL EQUIPMENT PHOTOS */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                Practical Interventions
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[var(--vhay-ink)]">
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
                desc: "Free training paired with laptops, sewing machines, shoemaking tools, baking mixers, and beauty kits.",
                tag: "Training + Tools",
                color: "text-[var(--vhay-gold)]",
              },
              {
                img: "/media/programmes/edu-uniform-support.jpg",
                pos: "50% 32%",
                alt: "VHAY educational uniform and notebook support",
                title: "Scholarships & School Aid",
                desc: "Tuition relief, school uniforms, and learning resources keeping disadvantaged students in class.",
                tag: "Education for All",
                color: "text-[var(--vhay-gold)]",
              },
              {
                img: "/media/programmes/med-outreach-field.jpg",
                pos: "50% 58%",
                alt: "Volunteer medical outreach team serving community members",
                title: "Free Medical Outreaches",
                desc: "Free community health screenings, consultations & medicine — including Ifite Ogwari, Anambra.",
                tag: "Health & Wellness",
                color: "text-[var(--vhay-terracotta)]",
              },
              {
                img: "/media/programmes/agric-livestock-1.jpg",
                pos: "50% 75%",
                alt: "VHAY team engaging rural livestock farmers",
                title: "Agriculture & Environment",
                desc: "Smart-farming sensitisation, livestock outreach, community sanitation, and eco-stewardship.",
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

      {/* SECTION 7: FOUNDER SPOTLIGHT & 8 CORE VALUES */}
      <RevealSection className="bg-white border-b border-[var(--vhay-border)] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="gold-corner-frame rounded-2xl bg-[var(--vhay-ivory)] p-3 border border-[var(--vhay-border)] shadow-sm">
                <div className="relative aspect-[4/3] lg:aspect-[4/4.4] rounded-xl overflow-hidden bg-[#171411]">
                  <Image
                    src="/media/programmes/founder-speaking.jpg"
                    alt="Akuma Shedrack Chukwuebuka, Founder of VHAY"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    style={{ objectPosition: "50% 24%" }}
                    className="object-cover scale-[1.01]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                  Founder &amp; Leadership
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[var(--vhay-ink)]">
                  {SITE_META.founder}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--vhay-muted)] mt-2.5 leading-relaxed">
                  Youth development advocate, environmental advocate, and community-focused leader who founded VHAY in July 2022 to combine humanitarian service with measurable, practical development across Africa.
                </p>
                <blockquote className="mt-4 pl-4 border-l-2 border-[var(--vhay-gold)] italic text-xs sm:text-sm text-[var(--vhay-ink)]">
                  “People should not only receive help; they should also acquire the capacity to improve their lives and help others.”
                </blockquote>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-muted)] mb-3">
                  Our Eight Core Values
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {CORE_VALUES.map((val) => (
                    <div
                      key={val.name}
                      className="p-3 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] hover:border-[var(--vhay-gold)] transition"
                    >
                      <div className="text-xs font-bold text-[var(--vhay-ink)]">
                        {val.name}
                      </div>
                      <div className="text-[11px] text-[var(--vhay-muted)] mt-0.5 leading-snug">
                        {val.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 8: ORIGINAL DOCUMENTARIES & REELS */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                Documented Proof &amp; Stories
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[var(--vhay-ink)]">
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
                <div className="p-4 sm:p-5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--vhay-gold)]">
                    Original VHAY Footage
                  </div>
                  <h3 className="font-serif-editorial text-base sm:text-lg font-bold mt-0.5">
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

      {/* SECTION 9: JOIN THE MOVEMENT CTA */}
      <RevealSection className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#171411] via-[#241E17] to-[#171411] text-[#FAF7F2] p-6 sm:p-10 lg:p-12 border border-[#383128]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F3D191] mb-2">
                  Join the Movement
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold">
                  Together, We Can Build a Better Africa.
                </h2>
                <p className="text-xs sm:text-sm text-[#CEC5B9] mt-2.5 leading-relaxed">
                  One opportunity can change a life. One empowered person can transform a family. One developed community can inspire a generation.
                </p>
              </div>
              <Link
                href="/get-involved"
                className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[#B6812E] text-[#171411] hover:bg-[#D4A14D] transition shrink-0"
              >
                Get Involved Now →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-8">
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

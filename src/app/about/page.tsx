import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ABOUT_PARAGRAPHS,
  CORE_VALUES,
  FUTURE_AMBITION,
  FUTURE_COMMITMENTS,
  PHILOSOPHY_PAIRS,
  SIGNIFICANCE_CLOSING,
  SIGNIFICANCE_GROUPS,
  SIGNIFICANCE_INTRO,
  SITE_META,
  VHAY_PROMISE,
} from "@/data/vhayData";
import { PageHero } from "@/components/sections/PageHero";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Organisational overview of Valorous Hope for African Youths (VHAY): our mission, vision, core values, significance to Africa, and future strategic goals.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        breadcrumb="About Us"
        title="About"
        highlight="Valorous Hope for African Youths"
        description="A youth-focused, Pan-African nonprofit organisation bridging the gap between potential and opportunity across African communities."
      />

      {/* Section 1: About the Organisation */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Organisational Profile • Founded {SITE_META.founded}
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
              Empowering Potential Into Sustainable Impact
            </h2>
            {ABOUT_PARAGRAPHS.map((para) => (
              <p
                key={para}
                className="text-sm text-[var(--vhay-muted)] leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[var(--vhay-border)] space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-2">
              Integrated Empowerment Model
            </div>
            {PHILOSOPHY_PAIRS.map((p) => (
              <div
                key={p.left}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-xs"
              >
                <span className="font-semibold">{p.left}</span>
                <span className="text-[var(--vhay-gold)] font-bold">⇄</span>
                <span className="text-[var(--vhay-muted)] text-right">{p.right}</span>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Section 10: Vision & Mission */}
      <RevealSection
        id="vision-mission"
        className="bg-white border-b border-[var(--vhay-border)] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="gold-corner-frame rounded-2xl bg-[var(--vhay-ivory)] p-7 border border-[var(--vhay-border)]">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
              Our Vision
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold mb-3">
              Vision Statement
            </h2>
            <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
              {SITE_META.vision}
            </p>
          </div>

          <div className="gold-corner-frame rounded-2xl bg-[var(--vhay-ivory)] p-7 border border-[var(--vhay-border)]">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
              Our Mission
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold mb-3">
              Mission Statement
            </h2>
            <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
              {SITE_META.mission}
            </p>
          </div>
        </div>
      </RevealSection>

      {/* Founder Profile */}
      <RevealSection
        id="founder"
        className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="gold-corner-frame rounded-2xl bg-white p-3 border border-[var(--vhay-border)]">
              <div className="relative aspect-[4/4.2] rounded-xl overflow-hidden bg-[#171411]">
                <Image
                  src="/media/programmes/entre-founder-podium.jpg"
                  alt="Akuma Shedrack Chukwuebuka speaking at a VHAY event"
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  style={{ objectPosition: "50% 28%" }}
                  className="object-cover scale-[1.01]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Founder &amp; Leadership
            </div>
            <h2 className="font-serif-editorial text-3xl font-bold">
              {SITE_META.founder}
            </h2>
            <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
              A youth development advocate, environmental advocate, and community-focused leader committed to creating opportunities for disadvantaged people and promoting sustainable development across Africa.
            </p>
            <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
              Founded in July 2022 and built initially through the personal contributions of the founder, volunteers, and individual supporters, VHAY embodies the principle that leadership is an opportunity to serve with integrity, transparency, and measurable impact.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* Section 6: Core Values */}
      <RevealSection
        id="values"
        className="bg-white border-b border-[var(--vhay-border)] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              How We Work
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold mt-1">
              Our Core Values
            </h2>
            <p className="text-xs sm:text-sm text-[var(--vhay-muted)] mt-1.5">
              The foundation of VHAY is not simply what we do, but the principles that guide how we do it.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_VALUES.map((v) => (
              <div
                key={v.name}
                className="p-5 rounded-2xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)]"
              >
                <h3 className="font-serif-editorial text-lg font-bold text-[var(--vhay-ink)]">
                  {v.name}
                </h3>
                <p className="text-xs text-[var(--vhay-muted)] mt-1.5 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Section 7 & 8: Significance to Africa & Future Goals */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-7 border border-[var(--vhay-border)] space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
                Our Significance to Africa
              </div>
              <h3 className="font-serif-editorial text-xl font-bold">
                Translating Potential Into Progress
              </h3>
              <p className="text-xs text-[var(--vhay-muted)] mt-2 leading-relaxed">
                {SIGNIFICANCE_INTRO}
              </p>
            </div>
            <div className="space-y-2.5">
              {SIGNIFICANCE_GROUPS.map((row) => (
                <div
                  key={row.group}
                  className="p-3.5 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)]"
                >
                  <div className="text-xs font-bold text-[var(--vhay-ink)]">
                    {row.group}
                  </div>
                  <div className="text-xs text-[var(--vhay-muted)] mt-0.5 leading-relaxed">
                    {row.benefit}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-[var(--vhay-muted)] pt-2 border-t border-[var(--vhay-border)] leading-relaxed">
              {SIGNIFICANCE_CLOSING}
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#171411] text-[#FAF7F2] rounded-2xl p-6 sm:p-8 border border-[#2E2923] flex flex-col justify-between space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F3D191] mb-1">
                Strategic Direction
              </div>
              <h3 className="font-serif-editorial text-2xl font-bold mb-4">
                Our Future Goals &amp; Long-Term Priorities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FUTURE_COMMITMENTS.map((item) => (
                  <div
                    key={item.num}
                    className="p-3.5 rounded-xl bg-[#221E19] border border-[#383128]"
                  >
                    <div className="text-xs font-bold text-[#F3D191]">
                      {item.num}. {item.title}
                    </div>
                    <p className="text-[11px] text-[#CEC5B9] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#E5DDD0] mt-4 leading-relaxed italic">
                {FUTURE_AMBITION}
              </p>
            </div>
            <div className="pt-4 border-t border-[#2E2923]">
              <Link
                href="/get-involved"
                className="inline-block px-5 py-2.5 rounded-xl bg-[#B6812E] text-[#171411] text-xs font-bold hover:bg-[#D4A14D] transition"
              >
                Join the Movement →
              </Link>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Section 11: The VHAY Promise */}
      <RevealSection className="bg-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
            The VHAY Promise
          </div>
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
            Measured by Lives Improved &amp; Communities Strengthened
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed text-justify">
            {VHAY_PROMISE.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="text-xs font-bold text-[var(--vhay-ink)] pt-2">
            {SITE_META.tagline} •{" "}
            <span className="text-[var(--vhay-gold)]">{SITE_META.motto}</span>
          </p>
        </div>
      </RevealSection>
    </main>
  );
}

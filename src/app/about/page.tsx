import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BENEFITS_MATRIX,
  CORE_VALUES,
  FUTURE_COMMITMENTS,
  PHILOSOPHY_PAIRS,
  SITE_META,
  TARGET_BENEFICIARIES,
} from "@/data/vhayData";
import { PageHero } from "@/components/sections/PageHero";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Valorous Hope for African Youths (VHAY), founded in July 2022 by Akuma Shedrack Chukwuebuka, our vision, mission, philosophy, and core values.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        breadcrumb="About Us"
        title="Who We Are &"
        highlight="Why VHAY Exists"
        description="Established in July 2022, Valorous Hope for African Youths (VHAY) is a Pan-African non-profit building a generation of young Africans who are active architects of Africa’s transformation."
      />

      {/* Story & Philosophy */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Our Story • Founded {SITE_META.founded}
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
              Empowering People Beyond Temporary Assistance
            </h2>
            <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
              We believe Africa’s greatest resource is its people, particularly its young population. Yet millions of young Africans face barriers to education, employment, entrepreneurship, healthcare, leadership opportunities, and essential community services.
            </p>
            <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
              VHAY goes beyond providing temporary relief. Through community engagement, needs assessments, partnerships, volunteer participation, and targeted interventions, we equip individuals with the knowledge, practical skills, and productive equipment required to become economically independent and responsible citizens.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[var(--vhay-border)] space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-2">
              Practical Empowerment Model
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

      {/* Vision & Mission */}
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
              His leadership philosophy rests on service, integrity, transparency, accountability, and the conviction that meaningful development must produce measurable benefits — building people who uplift their families, communities, and continent.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* Core Values */}
      <RevealSection
        id="values"
        className="bg-white border-b border-[var(--vhay-border)] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Institutional Compass
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold mt-1">
              Our Eight Core Values
            </h2>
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

      {/* Beneficiaries & Future Commitment */}
      <RevealSection className="bg-[var(--vhay-ivory)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[var(--vhay-border)]">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)] mb-1">
              Who We Serve
            </div>
            <h3 className="font-serif-editorial text-xl font-bold mb-4">
              Target Beneficiaries &amp; Impact Matrix
            </h3>
            <ul className="space-y-2 text-xs text-[var(--vhay-ink)] mb-5">
              {TARGET_BENEFICIARIES.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="text-[var(--vhay-gold)]">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-[var(--vhay-border)]">
              {BENEFITS_MATRIX.map((row) => (
                <div
                  key={row.group}
                  className="p-3 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)]"
                >
                  <div className="text-xs font-bold">{row.group}</div>
                  <div className="text-[11px] text-[var(--vhay-muted)] mt-0.5">
                    {row.benefit}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#171411] text-[#FAF7F2] rounded-2xl p-6 sm:p-7 border border-[#2E2923] flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F3D191] mb-1">
                Looking Ahead
              </div>
              <h3 className="font-serif-editorial text-xl font-bold mb-4">
                Our Commitment to the Future
              </h3>
              <ul className="space-y-2.5 text-xs text-[#CEC5B9]">
                {FUTURE_COMMITMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#D4A14D] font-bold">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-5 border-t border-[#2E2923]">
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
    </main>
  );
}

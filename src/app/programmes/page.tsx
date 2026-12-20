import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { EQUIPMENT_LIST } from "@/data/vhayData";
import { PageHero } from "@/components/sections/PageHero";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Programmes",
  description:
    "Explore VHAY’s practical programmes: Vocational & Digital Skills Empowerment, Equipment Distribution, Educational Scholarships, Free Medical Outreach, and Agriculture.",
};

export default function ProgrammesPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Our Programmes"
        title="Practical Interventions That"
        highlight="Bridge Skill to Livelihood"
        description="Beyond classroom instruction, VHAY equips beneficiaries with productive startup tools, scholarships, free medical care, and sustainable community programmes."
      />

      {/* A. Vocational & Digital Skills + Equipment */}
      <RevealSection className="bg-[var(--vhay-ivory)] border-b border-[var(--vhay-border)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Programme A
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
              Vocational &amp; Digital Skills Empowerment
            </h2>
            <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
              VHAY organises free vocational and digital skills training and distributes production equipment to selected beneficiaries so they can start earning immediately.
            </p>
            <div className="bg-white rounded-2xl p-5 border border-[var(--vhay-border)]">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--vhay-gold)] mb-2.5">
                Productive Equipment Distributed
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[var(--vhay-ink)]">
                {EQUIPMENT_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[var(--vhay-gold)] font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/get-involved?tab=equipment"
              className="inline-block px-5 py-2.5 rounded-xl bg-[var(--vhay-gold)] text-[#171411] text-xs font-bold hover:bg-[#C79138] transition"
            >
              Donate Productive Equipment →
            </Link>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            {[
              { src: "/media/programmes/skills-tech-training.jpg", pos: "50% 45%", alt: "Tech skills digital training classroom" },
              { src: "/media/programmes/skills-laptop-handover.jpg", pos: "50% 25%", alt: "Laptop handover" },
              { src: "/media/programmes/skills-baking-mixer.jpg", pos: "50% 30%", alt: "Baking mixer handover" },
              { src: "/media/programmes/skills-beauty-kit.jpg", pos: "50% 25%", alt: "Beauty kit handover" },
            ].map((img) => (
              <div
                key={img.src}
                className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[var(--vhay-border)] bg-[#171411]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="320px"
                  style={{ objectPosition: img.pos }}
                  className="object-cover scale-[1.01]"
                />
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* B. Education & Scholarships */}
      <RevealSection
        id="scholarships"
        className="bg-white border-b border-[var(--vhay-border)] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5 order-2 lg:order-1">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[var(--vhay-border)]">
              <Image
                src="/media/programmes/edu-school-group.jpg"
                alt="School outreach"
                fill
                sizes="320px"
                style={{ objectPosition: "50% 68%" }}
                className="object-cover scale-[1.01]"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[var(--vhay-border)]">
              <Image
                src="/media/programmes/edu-supplies-drop.jpg"
                alt="Supplies distributed to students"
                fill
                sizes="320px"
                style={{ objectPosition: "50% 52%" }}
                className="object-cover scale-[1.01]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4 order-1 lg:order-2">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Programme B
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
              Educational Assistance &amp; Scholarships
            </h2>
            <p className="text-sm text-[var(--vhay-muted)] leading-relaxed">
              We support disadvantaged children and students through tuition assistance, uniform &amp; textbook drops, and scholarship initiatives — reducing financial barriers so capable children stay in school.
            </p>
            <Link
              href="/get-involved?tab=scholar"
              className="inline-block px-5 py-2.5 rounded-xl bg-[#171411] text-white text-xs font-bold hover:bg-[var(--vhay-gold)] hover:text-[#171411] transition"
            >
              Sponsor a Scholar →
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* C & D. Free Medical Outreach + Agriculture & Environment */}
      <RevealSection className="bg-[var(--vhay-ivory)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[var(--vhay-border)] space-y-4">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[var(--vhay-border)]">
              <Image
                src="/media/programmes/med-outreach-field.jpg"
                alt="Free medical outreach consultation"
                fill
                sizes="550px"
                style={{ objectPosition: "50% 58%" }}
                className="object-cover scale-[1.01]"
              />
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-terracotta)]">
              Programme C • Free Medical Outreach
            </div>
            <h3 className="font-serif-editorial text-xl font-bold">
              Community Health Screenings &amp; Consultations
            </h3>
            <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
              Through volunteer medical professionals and community engagement — including outreach in Ifite Ogwari, Anambra State — VHAY improves access to basic healthcare, preventive screenings, and early medical care.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[var(--vhay-border)] space-y-4">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[var(--vhay-border)]">
              <Image
                src="/media/programmes/agric-livestock-2.jpg"
                alt="Agricultural sensitisation field engagement"
                fill
                sizes="550px"
                style={{ objectPosition: "50% 68%" }}
                className="object-cover scale-[1.01]"
              />
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-forest)]">
              Programmes D &amp; E • Agriculture &amp; Community Advocacy
            </div>
            <h3 className="font-serif-editorial text-xl font-bold">
              Food Security &amp; Environmental Stewardship
            </h3>
            <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
              Sensitising youths on crop production, livestock opportunities, smart agriculture, sanitation, and collective environmental responsibility alongside traditional and community leaders.
            </p>
          </div>
        </div>
      </RevealSection>
    </main>
  );
}

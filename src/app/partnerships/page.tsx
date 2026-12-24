import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PARTNER_CATEGORIES, PARTNERSHIP_COPY } from "@/data/vhayData";
import { PageHero } from "@/components/sections/PageHero";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with Valorous Hope for African Youths (VHAY) — welcoming grants, technical expertise, research, equipment, mentorship, and programme expansion.",
};

export default function PartnershipsPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Partnerships"
        title="Our Commitment to"
        highlight="Partnerships & Support"
        description={PARTNERSHIP_COPY.intro}
      />

      <RevealSection className="bg-[var(--vhay-ivory)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-[var(--vhay-border)] space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Who We Welcome
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold">
              VHAY Welcomes Partnerships With:
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--vhay-ink)]">
              {PARTNER_CATEGORIES.map((cat) => (
                <li
                  key={cat}
                  className="p-3 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)]"
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[var(--vhay-border)] space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
                Beyond Financial Contributions
              </div>
              <h2 className="font-serif-editorial text-2xl font-bold">
                Responsible Stewardship &amp; Capacity Building
              </h2>
              <p className="text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
                {PARTNERSHIP_COPY.beyondFinance}
              </p>
              <p className="text-xs sm:text-sm text-[var(--vhay-ink)] leading-relaxed pt-2 border-t border-[var(--vhay-border)]">
                {PARTNERSHIP_COPY.stewardship}
              </p>
            </div>

            <div className="rounded-2xl bg-[#171411] text-[#FAF7F2] p-6 sm:p-8 border border-[#2E2923] space-y-4">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#2E2923]">
                <Image
                  src="/media/programmes/entre-team-mentorship.jpg"
                  alt="VHAY founder and facilitator coordinating with trainees during a skills cohort"
                  fill
                  sizes="550px"
                  style={{ objectPosition: "50% 52%" }}
                  className="object-cover scale-[1.01]"
                />
              </div>
              <h3 className="font-serif-editorial text-xl font-bold text-[#F3D191]">
                Collaborate With VHAY
              </h3>
              <p className="text-xs sm:text-sm text-[#CEC5B9] leading-relaxed">
                Grants, technical expertise, research, equipment donations, clinical volunteers, mentorship, and programme sponsorship.
              </p>
              <Link
                href="/get-involved?tab=partner"
                className="inline-block px-5 py-3 rounded-xl bg-[#B6812E] text-[#171411] text-xs sm:text-sm font-bold hover:bg-[#D4A14D] transition"
              >
                Start a Partnership Conversation →
              </Link>
            </div>
          </div>
        </div>
      </RevealSection>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PARTNER_CATEGORIES } from "@/data/vhayData";
import { PageHero } from "@/components/sections/PageHero";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with Valorous Hope for African Youths (VHAY) to sponsor vocational cohorts, scholarships, free medical outreaches, and community infrastructure.",
};

export default function PartnershipsPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Partnerships"
        title="Collaborate With VHAY for"
        highlight="Measurable Social Impact"
        description="Sustainable development cannot be achieved by one organisation alone. We welcome institutions, agencies, corporates, and philanthropists who share our commitment to African youths."
      />

      <RevealSection className="bg-[var(--vhay-ivory)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-[var(--vhay-border)] space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Who We Collaborate With
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold">
              Institutional &amp; Sector Partners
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
                Why Partner With VHAY?
              </div>
              <h2 className="font-serif-editorial text-2xl font-bold">
                Documented Needs, Identifiable Beneficiaries
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--vhay-muted)] leading-relaxed">
                <li>• Support practical development interventions rooted in field research.</li>
                <li>• Reach underserved individuals and rural communities directly.</li>
                <li>• Contribute to measurable social and economic impact.</li>
                <li>• Sponsor youth entrepreneurship, equipment, and medical outreaches.</li>
                <li>• Participate in programmes with verified needs and traceable outcomes.</li>
              </ul>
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
                Forms of Partnership We Welcome
              </h3>
              <p className="text-xs sm:text-sm text-[#CEC5B9] leading-relaxed">
                Financial grants, vocational equipment donations, technical expertise, clinical volunteers, mentorship, and institutional programme sponsorship.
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

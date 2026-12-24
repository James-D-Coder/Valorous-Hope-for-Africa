import type { Metadata } from "next";
import { SITE_META, SOCIAL_LINKS } from "@/data/vhayData";
import { PageHero } from "@/components/sections/PageHero";
import { ContactFormClient } from "@/components/sections/ContactFormClient";
import { ProtectedEmailAction } from "@/components/ui/ProtectedEmailAction";
import { SocialIcons } from "@/components/ui/SocialIcons";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Valorous Hope for African Youths (VHAY) for partnerships, volunteering, scholarships, media enquiries, and verification records.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Contact Us"
        title="Connect With"
        highlight="VHAY"
        description="Reach our coordination desk regarding partnerships, programme sponsorship, volunteering, media verification, or beneficiary enquiries."
      />

      <section className="py-12 sm:py-16 bg-[var(--vhay-ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[var(--vhay-border)] space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
                Organisational Details
              </div>
              <h2 className="font-serif-editorial text-xl font-bold">
                {SITE_META.name} ({SITE_META.shortName})
              </h2>
              <div className="space-y-2 text-xs text-[var(--vhay-muted)]">
                <div>
                  <strong className="text-[var(--vhay-ink)]">Founder:</strong>{" "}
                  {SITE_META.founder}
                </div>
                <div>
                  <strong className="text-[var(--vhay-ink)]">Established:</strong>{" "}
                  {SITE_META.founded}
                </div>
                <div>
                  <strong className="text-[var(--vhay-ink)]">Website:</strong>{" "}
                  {SITE_META.domain}
                </div>
                <div>
                  <strong className="text-[var(--vhay-ink)]">WhatsApp:</strong>{" "}
                  <a
                    href={SOCIAL_LINKS.find((s) => s.id === "whatsapp")?.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--vhay-gold)] hover:underline font-medium"
                  >
                    {SITE_META.whatsappNumber}
                  </a>
                </div>
                <div>
                  <strong className="text-[var(--vhay-ink)]">Operational Focus:</strong>{" "}
                  Ebonyi State &amp; Nigeria-wide, 13 African Countries
                </div>
              </div>
              <div className="pt-3 border-t border-[var(--vhay-border)] space-y-3">
                <ProtectedEmailAction variant="button" />
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--vhay-muted)] mb-2">
                    Official Channels
                  </div>
                  <SocialIcons variant="light" />
                </div>
              </div>
            </div>

            <div className="bg-[#171411] text-[#FAF7F2] rounded-2xl p-6 border border-[#2E2923] space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#F3D191]">
                Grant &amp; Institutional Verification
              </div>
              <p className="text-xs text-[#CEC5B9] leading-relaxed">
                VHAY maintains beneficiary registers, programme reports, equipment distribution logs, and geographical activity records to support transparent institutional partnerships.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </section>
    </main>
  );
}

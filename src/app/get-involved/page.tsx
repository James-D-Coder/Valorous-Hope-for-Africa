import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { GetInvolvedInteractive } from "@/components/sections/GetInvolvedInteractive";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Become a VHAY volunteer, sponsor a disadvantaged scholar, donate productive equipment, or partner to fund medical and community outreach.",
};

export default function GetInvolvedPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Get Involved"
        title="Turn Compassion Into"
        highlight="Lasting Capacity"
        description="Africa’s transformation requires the participation of individuals, professionals, donors, and partner institutions. Choose how you want to stand with young Africans."
      />

      <section className="py-12 sm:py-16 bg-[var(--vhay-ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="p-8 rounded-2xl bg-white border border-[var(--vhay-border)] text-xs text-[var(--vhay-muted)]">
                Loading participation pathways...
              </div>
            }
          >
            <GetInvolvedInteractive />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

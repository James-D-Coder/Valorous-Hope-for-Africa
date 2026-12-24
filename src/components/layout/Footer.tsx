"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_META, SOCIAL_LINKS } from "@/data/vhayData";
import { ProtectedEmailAction } from "@/components/ui/ProtectedEmailAction";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { submitVhayForm } from "@/lib/formSubmission";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribeMsg, setSubscribeMsg] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    const res = await submitVhayForm({
      subject: `[VHAY Newsletter] New Subscriber: ${email.trim()}`,
      formName: "Newsletter Subscription",
      fields: {
        SubscriberEmail: email.trim(),
      },
    });
    setSubmitting(false);
    setSubscribeMsg(
      res.mode === "web3forms"
        ? "✓ Thank you for subscribing to VHAY field dispatches."
        : "✓ Email app opened to register your subscription with info@valoroushope.africa."
    );
    if (res.mode === "web3forms") setEmail("");
  };

  return (
    <footer className="bg-[#12100E] text-[#CEC5B9] border-t border-[#2E2923]">
      {/* Zone 1: Newsletter & Field Dispatches */}
      <div className="border-b border-[#26211B] bg-[#171411]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F3D191]">
                Field Dispatches &amp; Impact Reports
              </div>
              <p className="text-xs sm:text-sm text-[#E5DDD0] mt-1">
                Receive verified updates on VHAY skills cohorts, free medical outreaches, and Ebonyi community reports.
              </p>
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-2 w-full md:w-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for field updates"
                className="px-3.5 py-2.5 rounded-lg bg-[#24201B] border border-[#383128] text-xs text-white placeholder-[#8D8478] focus:outline-none focus:border-[#B6812E] sm:w-64"
              />
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2.5 rounded-lg bg-[#B6812E] text-[#171411] text-xs font-bold hover:bg-[#D4A14D] disabled:opacity-60 transition whitespace-nowrap"
              >
                {submitting ? "Sending..." : "Subscribe"}
              </button>
            </form>
          </div>
          {subscribeMsg && (
            <p className="mt-2.5 text-xs text-[#8FC5A9]">{subscribeMsg}</p>
          )}
        </div>
      </div>

      {/* Zone 2: 4-Column Institutional Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-black border border-[#2E2923] p-0.5 shrink-0">
                <Image
                  src="/media/brand/vhay-logo-dark.jpg"
                  alt="VHAY Dark Emblem"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <div className="font-serif-editorial text-sm font-bold text-[#FAF7F2]">
                  {SITE_META.name}
                </div>
                <div className="text-[11px] text-[#F3D191]">
                  {SITE_META.nature} • Est. {SITE_META.founded}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#B8AFA3] leading-relaxed">
              {SITE_META.tagline}
              <br />
              <span className="italic text-[#D4A14D]">Motto: {SITE_META.motto}</span>
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <ProtectedEmailAction variant="icon" />
              <SocialIcons variant="dark" />
            </div>
          </div>

          {/* Col 2: Who We Are */}
          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#FAF7F2]">Who We Are</div>
            <ul className="space-y-2 text-[#B8AFA3]">
              <li><Link href="/about" className="hover:text-[#F3D191] transition">About VHAY</Link></li>
              <li><Link href="/about#vision-mission" className="hover:text-[#F3D191] transition">Vision &amp; Mission</Link></li>
              <li><Link href="/about#founder" className="hover:text-[#F3D191] transition">Founder &amp; Leadership</Link></li>
              <li><Link href="/about#values" className="hover:text-[#F3D191] transition">Eight Core Values</Link></li>
              <li><Link href="/impact#accountability" className="hover:text-[#F3D191] transition">Accountability &amp; Audit</Link></li>
            </ul>
          </div>

          {/* Col 3: Our Work & Research */}
          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#FAF7F2]">Our Work &amp; Research</div>
            <ul className="space-y-2 text-[#B8AFA3]">
              <li><Link href="/agenda" className="hover:text-[#F3D191] transition">Seven-Point Agenda</Link></li>
              <li><Link href="/programmes" className="hover:text-[#F3D191] transition">Skills &amp; Equipment Support</Link></li>
              <li><Link href="/programmes#scholarships" className="hover:text-[#F3D191] transition">Scholarships &amp; Medical Outreach</Link></li>
              <li><Link href="/impact" className="hover:text-[#F3D191] transition">Ebonyi 13-LGA Needs Assessment</Link></li>
              <li><Link href="/media" className="hover:text-[#F3D191] transition">Media &amp; Documentary Archive</Link></li>
            </ul>
          </div>

          {/* Col 4: Take Action & Contact */}
          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#FAF7F2]">Take Action &amp; Contact</div>
            <ul className="space-y-2 text-[#B8AFA3]">
              <li><Link href="/get-involved?tab=volunteer" className="hover:text-[#F3D191] transition">Become a Volunteer</Link></li>
              <li><Link href="/get-involved?tab=scholar" className="hover:text-[#F3D191] transition">Sponsor a Scholar</Link></li>
              <li><Link href="/get-involved?tab=equipment" className="hover:text-[#F3D191] transition">Donate Productive Equipment</Link></li>
              <li><Link href="/partnerships" className="hover:text-[#F3D191] transition">Institutional Partnerships</Link></li>
              <li><Link href="/contact" className="hover:text-[#F3D191] transition">Contact Official Desk</Link></li>
            </ul>
            <div className="pt-2.5 border-t border-[#26211B] text-[11px] text-[#9E9589] space-y-1.5">
              <div><strong className="text-[#E5DDD0]">Web:</strong> {SITE_META.domain}</div>
              <div><ProtectedEmailAction variant="footer-link" /></div>
              <div>
                <strong className="text-[#E5DDD0]">WhatsApp:</strong>{" "}
                <a
                  href={SOCIAL_LINKS.find((s) => s.id === "whatsapp")?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F3D191] transition"
                >
                  {SITE_META.whatsappNumber}
                </a>
              </div>
              <div><strong className="text-[#E5DDD0]">Field Focus:</strong> Ebonyi State, Nigeria &amp; Pan-Africa</div>
              <div><strong className="text-[#E5DDD0]">Governance:</strong> Non-Profit Accountability Framework</div>
            </div>
          </div>
        </div>
      </div>

      {/* Zone 3: Legal, Safeguarding & Compliance Bottom Bar */}
      <div className="bg-[#0D0B0A] border-t border-[#241F1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-[11px] text-[#8D8478] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>© {new Date().getFullYear()} {SITE_META.name} ({SITE_META.shortName}). All rights reserved.</div>
          <div className="flex flex-wrap gap-4">
            <Link href="/impact#accountability" className="hover:text-[#E5DDD0] transition">Financial Transparency</Link>
            <Link href="/about#values" className="hover:text-[#E5DDD0] transition">Youth Safeguarding</Link>
            <Link href="/contact" className="hover:text-[#E5DDD0] transition">Enquiries &amp; Verification</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

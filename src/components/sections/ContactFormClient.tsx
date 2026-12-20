"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactFormClient() {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="bg-white rounded-2xl p-6 sm:p-8 border border-[var(--vhay-border)] shadow-xs space-y-4"
    >
      <div>
        <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
          Send a Message
        </div>
        <h2 className="font-serif-editorial text-2xl font-bold mt-1">
          Official Enquiry Form
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          required
          placeholder="Your Full Name"
          className="px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
        />
        <input
          type="email"
          required
          placeholder="Email Address"
          className="px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="tel"
          placeholder="Telephone / WhatsApp"
          className="px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
        />
        <select
          defaultValue="General Enquiry"
          className="px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
        >
          <option>General Enquiry</option>
          <option>Institutional Partnership / Grant</option>
          <option>Volunteering &amp; Mentorship</option>
          <option>Equipment Donation</option>
          <option>Scholarship / Beneficiary Nomination</option>
          <option>Media &amp; Press</option>
        </select>
      </div>

      <textarea
        rows={4}
        required
        placeholder="Write your message or enquiry..."
        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
      />

      <button
        type="submit"
        className="px-6 py-3 rounded-xl bg-[var(--vhay-gold)] text-[#171411] text-xs sm:text-sm font-bold hover:bg-[#C79138] transition"
      >
        Send Message →
      </button>

      {sent && (
        <div className="p-3.5 rounded-xl bg-[#EEF7F1] border border-[#B4DEC2] text-xs text-[#1E4D3B] flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Your enquiry has been captured. Connect your preferred mail/CRM webhook to route submissions directly to VHAY’s official inbox.
          </span>
        </div>
      )}
    </form>
  );
}

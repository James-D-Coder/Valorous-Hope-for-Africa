"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitVhayForm } from "@/lib/formSubmission";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await submitVhayForm({
      subject: `[VHAY Contact] ${topic} — ${name}`,
      formName: "Contact Form",
      fields: {
        Name: name,
        Email: email,
        "Phone / WhatsApp": phone,
        Topic: topic,
        Message: message,
      },
    });
    setSubmitting(false);
    setFeedback(res.message);
    if (res.mode === "web3forms") {
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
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
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Full Name"
          className="px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          className="px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Telephone / WhatsApp"
          className="px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
        />
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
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
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Write your message or enquiry..."
        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
      />

      <button
        type="submit"
        disabled={submitting}
        className="px-6 py-3 rounded-xl bg-[var(--vhay-gold)] text-[#171411] text-xs sm:text-sm font-bold hover:bg-[#C79138] disabled:opacity-60 transition"
      >
        {submitting ? "Sending..." : "Send Message →"}
      </button>

      {feedback && (
        <div className="p-3.5 rounded-xl bg-[#EEF7F1] border border-[#B4DEC2] text-xs text-[#1E4D3B] flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}
    </form>
  );
}

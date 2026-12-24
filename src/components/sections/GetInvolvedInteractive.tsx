"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { submitVhayForm } from "@/lib/formSubmission";

type PathwayId = "volunteer" | "scholar" | "equipment" | "partner";

const PATHWAYS: {
  id: PathwayId;
  label: string;
  title: string;
  desc: string;
  options: string[];
  cta: string;
}[] = [
  {
    id: "volunteer",
    label: "Become a Volunteer",
    title: "Volunteer Your Skills & Time",
    desc: "Join VHAY’s field teams across Nigeria and Africa as a vocational instructor, medical professional, needs-assessment researcher, or youth mentor.",
    options: [
      "Vocational / Digital Skills Trainer",
      "Free Medical Outreach Volunteer",
      "Community Needs Assessment Researcher",
      "Youth & Entrepreneurship Mentor",
    ],
    cta: "Submit Volunteer Interest",
  },
  {
    id: "scholar",
    label: "Sponsor a Scholar",
    title: "Keep a Disadvantaged Child in School",
    desc: "Fund tuition, school uniforms, and learning resources so children from financially challenged homes never drop out of school.",
    options: [
      "Learning Materials & Uniform Kit",
      "Single-Term School Fees Support",
      "Full Academic Year Scholarship",
      "Vocational Training Cohort Seat",
    ],
    cta: "Pledge Scholarship Support",
  },
  {
    id: "equipment",
    label: "Donate Equipment",
    title: "Provide Productive Startup Tools",
    desc: "Bridge the gap between learning a trade and earning a livelihood by donating or sponsoring production equipment for selected graduates.",
    options: [
      "Laptop for Digital Skills",
      "Sewing Machine (Tailoring & Fashion)",
      "Shoemaking & Leather Production Kit",
      "Baking Oven / Mixer / Beauty Salon Kit",
    ],
    cta: "Pledge Equipment Support",
  },
  {
    id: "partner",
    label: "Partner / Fund Outreach",
    title: "Institutional Partnership & Project Funding",
    desc: "Collaborate with VHAY as a corporate sponsor, foundation, NGO, or public institution to fund documented community interventions.",
    options: [
      "Sponsor a Free Medical Outreach",
      "Co-Fund Ebonyi Water / School Facility",
      "Corporate CSR Skills Empowerment Cohort",
      "Technical / Advisory Collaboration",
    ],
    cta: "Request Partnership Brief",
  },
];

export function GetInvolvedInteractive() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") as PathwayId | null;

  const [activeTab, setActiveTab] = useState<PathwayId>("volunteer");
  const [selectedOption, setSelectedOption] = useState(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (
      initialTab &&
      ["volunteer", "scholar", "equipment", "partner"].includes(initialTab)
    ) {
      setActiveTab(initialTab);
      setSelectedOption(0);
      setFeedback(null);
    }
  }, [initialTab]);

  const current = PATHWAYS.find((p) => p.id === activeTab) ?? PATHWAYS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const pathwayChoice = current.options[selectedOption];
    const res = await submitVhayForm({
      subject: `[VHAY Get Involved] ${current.label}: ${pathwayChoice}`,
      formName: "Get Involved",
      fields: {
        Pathway: current.label,
        Focus: pathwayChoice,
        "Full Name / Organisation": fullName,
        Email: email,
        "Phone / WhatsApp": phone,
        "State / Country": location,
        Notes: notes,
      },
    });
    setSubmitting(false);
    setFeedback(res.message);
    if (res.mode === "web3forms") {
      setFullName("");
      setEmail("");
      setPhone("");
      setLocation("");
      setNotes("");
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {PATHWAYS.map((p) => {
          const active = p.id === activeTab;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActiveTab(p.id);
                setSelectedOption(0);
                setFeedback(null);
              }}
              className={`px-4 py-3.5 rounded-xl text-xs sm:text-sm font-bold border text-left transition ${
                active
                  ? "bg-[#171411] text-[#F3D191] border-[#171411] shadow-sm"
                  : "bg-white text-[var(--vhay-ink)] border-[var(--vhay-border)] hover:border-[var(--vhay-gold)]"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[var(--vhay-border)] shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
                  {current.label}
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold mt-1">
                  {current.title}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--vhay-muted)] mt-2 leading-relaxed">
                  {current.desc}
                </p>
              </div>

              <div>
                <div className="text-xs font-bold text-[var(--vhay-ink)] mb-2">
                  1. Select Pathway / Focus Area
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {current.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setSelectedOption(idx);
                        setFeedback(null);
                      }}
                      className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-medium border transition ${
                        idx === selectedOption
                          ? "bg-[var(--vhay-gold-soft)] border-[var(--vhay-gold)] text-[var(--vhay-ink)] font-semibold"
                          : "bg-[var(--vhay-ivory)] border-[var(--vhay-border)] text-[var(--vhay-muted)] hover:border-[var(--vhay-gold)]"
                      }`}
                    >
                      {idx === selectedOption ? "✓ " : ""}
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name or Organisation"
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
                    placeholder="Phone / WhatsApp Number"
                    className="px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
                  />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="State / Country"
                    className="px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
                  />
                </div>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={`Share details about your pledge or availability for: ${current.options[selectedOption]}...`}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--vhay-border)] bg-[var(--vhay-ivory)] text-xs focus:outline-none focus:border-[var(--vhay-gold)]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[var(--vhay-gold)] text-[#171411] text-xs sm:text-sm font-bold hover:bg-[#C79138] disabled:opacity-60 transition"
                >
                  {submitting ? "Sending..." : `${current.cta} →`}
                </button>
              </form>

              {feedback && (
                <div className="p-4 rounded-xl bg-[#EEF7F1] border border-[#B4DEC2] text-xs text-[#1E4D3B] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white p-5 border border-[var(--vhay-border)] shadow-xs space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--vhay-gold)]">
              Documented Education Relief
            </div>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-[#171411]">
              <video
                src="/media/videos/school_fees_paid.mp4"
                controls
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-[var(--vhay-muted)] leading-relaxed">
              Every contribution directly fuels real interventions like school fee settlements, equipment handovers, and rural medical screenings.
            </p>
          </div>

          <div className="rounded-2xl bg-[#171411] text-[#FAF7F2] p-6 border border-[#2E2923] space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#F3D191]">
              Accountability &amp; Stewardship
            </div>
            <ul className="space-y-2 text-xs text-[#CEC5B9] leading-relaxed">
              <li>• Donations and equipment batches are logged in VHAY’s beneficiary register.</li>
              <li>• Completed interventions include photographic/video records and follow-up.</li>
              <li>• Partners receive structured programme reports and expenditure accountability.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

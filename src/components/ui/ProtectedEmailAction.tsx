"use client";

import { useState } from "react";
import { Mail, Check, Copy } from "lucide-react";

const USER = "info";
const DOMAIN = "valoroushope.africa";

function buildEmail(): string {
  return `${USER}@${DOMAIN}`;
}

export function ProtectedEmailAction({
  variant = "button",
  className = "",
}: {
  variant?: "icon" | "button" | "footer-link";
  className?: string;
}) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAction = async () => {
    const addr = buildEmail();
    setRevealed(true);
    try {
      await navigator.clipboard.writeText(addr);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard may be blocked in restricted frames; mailto still triggers
    }
    window.location.href = `mailto:${addr}`;
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleAction}
        title={copied ? "Email copied & opening mail app" : "Email VHAY"}
        aria-label="Email VHAY"
        className={`w-8 h-8 rounded-lg bg-[#1E1A16] border border-[#2E2923] flex items-center justify-center text-xs hover:border-[#B6812E] hover:text-[#F3D191] transition ${className}`}
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-[#8FC5A9]" />
        ) : (
          <Mail className="w-3.5 h-3.5" />
        )}
      </button>
    );
  }

  if (variant === "footer-link") {
    return (
      <button
        type="button"
        onClick={handleAction}
        className={`inline-flex items-center gap-1.5 hover:text-[#F3D191] transition text-left ${className}`}
      >
        <Mail className="w-3.5 h-3.5 text-[#F3D191] shrink-0" />
        <span>
          {copied
            ? "Copied & opening mail..."
            : revealed
              ? buildEmail()
              : "Email Our Desk"}
        </span>
      </button>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <button
        type="button"
        onClick={handleAction}
        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[var(--vhay-ink)] text-white text-xs font-semibold hover:bg-[var(--vhay-gold)] hover:text-[#171411] transition shadow-xs"
      >
        <Mail className="w-4 h-4 shrink-0" />
        <span>{revealed ? buildEmail() : "Email VHAY Official Desk"}</span>
        {copied ? (
          <Check className="w-3.5 h-3.5 text-[#8FC5A9]" />
        ) : (
          <Copy className="w-3.5 h-3.5 opacity-75" />
        )}
      </button>
      {copied && (
        <p className="text-[11px] text-[var(--vhay-forest)] font-medium">
          ✓ Copied to clipboard &amp; opening your email app.
        </p>
      )}
    </div>
  );
}

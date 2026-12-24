"use client";

import { useState } from "react";
import { Mail, Check, Copy } from "lucide-react";

const EMAIL_ADDRESS = "info@valoroushope.africa";

export function ProtectedEmailAction({
  variant = "button",
  className = "",
}: {
  variant?: "icon" | "button" | "footer-link";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyAndMail = async (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard may be restricted in some contexts
    }
    window.location.href = `mailto:${EMAIL_ADDRESS}`;
  };

  if (variant === "icon") {
    return (
      <a
        href={`mailto:${EMAIL_ADDRESS}`}
        onClick={handleCopyAndMail}
        title={copied ? "Copied & opening mail app" : `Email ${EMAIL_ADDRESS}`}
        aria-label={`Email ${EMAIL_ADDRESS}`}
        className={`w-8 h-8 rounded-lg bg-[#1E1A16] border border-[#2E2923] flex items-center justify-center text-xs hover:border-[#B6812E] hover:text-[#F3D191] transition ${className}`}
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-[#8FC5A9]" />
        ) : (
          <Mail className="w-3.5 h-3.5" />
        )}
      </a>
    );
  }

  if (variant === "footer-link") {
    return (
      <a
        href={`mailto:${EMAIL_ADDRESS}`}
        onClick={handleCopyAndMail}
        className={`inline-flex items-center gap-1.5 text-[#E5DDD0] hover:text-[#F3D191] transition text-left ${className}`}
      >
        <Mail className="w-3.5 h-3.5 text-[#F3D191] shrink-0" />
        <span>{EMAIL_ADDRESS}</span>
        {copied && <span className="text-[10px] text-[#8FC5A9]">(Copied)</span>}
      </a>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <a
        href={`mailto:${EMAIL_ADDRESS}`}
        onClick={handleCopyAndMail}
        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[var(--vhay-ink)] text-white text-xs font-semibold hover:bg-[var(--vhay-gold)] hover:text-[#171411] transition shadow-xs"
      >
        <Mail className="w-4 h-4 shrink-0" />
        <span>{EMAIL_ADDRESS}</span>
        {copied ? (
          <Check className="w-3.5 h-3.5 text-[#8FC5A9]" />
        ) : (
          <Copy className="w-3.5 h-3.5 opacity-75" />
        )}
      </a>
      {copied && (
        <p className="text-[11px] text-[var(--vhay-forest)] font-medium">
          ✓ Copied {EMAIL_ADDRESS} to clipboard &amp; opening your email app.
        </p>
      )}
    </div>
  );
}

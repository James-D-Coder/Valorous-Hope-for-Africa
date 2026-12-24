import { SOCIAL_LINKS } from "@/data/vhayData";

function SocialSvg({ id }: { id: (typeof SOCIAL_LINKS)[number]["id"] }) {
  switch (id) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 00-.86-.06A6.34 6.34 0 003 15.68 6.34 6.34 0 0015.82 15.8V8.87a8.18 8.18 0 004.77 1.52V6.94c-.34 0-.67-.08-1-.25z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12.03 2a9.97 9.97 0 00-8.46 15.27L2 22l4.86-1.53A9.97 9.97 0 1012.03 2zm5.81 14.11c-.25.7-1.43 1.34-1.99 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.75-.18 1.45z" />
        </svg>
      );
  }
}

export function SocialIcons({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const itemClass =
    variant === "dark"
      ? "w-8 h-8 rounded-lg bg-[#1E1A16] border border-[#2E2923] text-[#CEC5B9] flex items-center justify-center hover:border-[#B6812E] hover:text-[#F3D191] transition"
      : "w-9 h-9 rounded-xl bg-[var(--vhay-ivory)] border border-[var(--vhay-border)] text-[var(--vhay-ink)] flex items-center justify-center hover:border-[var(--vhay-gold)] hover:text-[var(--vhay-gold)] transition";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {SOCIAL_LINKS.map((soc) => (
        <a
          key={soc.id}
          href={soc.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`VHAY on ${soc.label}`}
          title={soc.label}
          className={itemClass}
        >
          <SocialSvg id={soc.id} />
        </a>
      ))}
    </div>
  );
}

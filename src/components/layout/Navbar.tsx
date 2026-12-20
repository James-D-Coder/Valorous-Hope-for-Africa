"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/agenda", label: "7-Point Agenda" },
  { href: "/programmes", label: "Programmes" },
  { href: "/impact", label: "Our Impact" },
  { href: "/media", label: "Media" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[var(--vhay-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Lockup: Full Organisation Name ALWAYS visible on mobile & desktop */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden bg-white border border-[var(--vhay-border)] p-0.5 shadow-xs shrink-0">
              <Image
                src="/media/brand/vhay-logo-light.jpg"
                alt="Valorous Hope for African Youths Logo"
                fill
                sizes="44px"
                className="object-contain"
                priority
              />
            </div>
            <div className="min-w-0">
              <div className="font-serif-editorial font-bold text-[13px] sm:text-base text-[var(--vhay-ink)] leading-snug">
                Valorous Hope for African Youths
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-[var(--vhay-gold)]">
                VHAY • One Africa, Reborn
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5 text-xs font-medium text-[var(--vhay-muted)]"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition whitespace-nowrap ${
                    active
                      ? "text-[var(--vhay-gold)] font-semibold"
                      : "hover:text-[var(--vhay-gold)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <Link
              href="/partnerships"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-[var(--vhay-gold)] text-[var(--vhay-gold)] hover:bg-[var(--vhay-gold-soft)] transition whitespace-nowrap"
            >
              Partner With Us
            </Link>
            <Link
              href="/get-involved"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--vhay-ink)] text-white hover:bg-[var(--vhay-gold)] hover:text-[#171411] transition whitespace-nowrap"
            >
              Get Involved
            </Link>
          </div>

          {/* Mobile / Tablet Hamburger Button (keeps full header width for Org Name!) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--vhay-border)] bg-white text-[var(--vhay-ink)] hover:border-[var(--vhay-gold)] transition shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Animated Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="xl:hidden overflow-hidden"
            >
              <div className="pt-3 pb-2 mt-3 border-t border-[var(--vhay-border)] space-y-2.5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-medium">
                  {NAV_LINKS.map((link) => {
                    const active = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`px-3 py-2.5 rounded-lg border transition ${
                          active
                            ? "bg-[var(--vhay-gold-soft)] border-[var(--vhay-gold)] text-[var(--vhay-ink)] font-semibold"
                            : "bg-white border-[var(--vhay-border)] text-[var(--vhay-ink)] hover:border-[var(--vhay-gold)]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    href="/partnerships"
                    onClick={() => setMobileOpen(false)}
                    className="text-center px-3 py-2.5 rounded-lg text-xs font-semibold border border-[var(--vhay-gold)] text-[var(--vhay-gold)] bg-white"
                  >
                    Partner With Us
                  </Link>
                  <Link
                    href="/get-involved"
                    onClick={() => setMobileOpen(false)}
                    className="text-center px-3 py-2.5 rounded-lg text-xs font-semibold bg-[var(--vhay-ink)] text-white"
                  >
                    Get Involved
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

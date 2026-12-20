"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function PageHero({
  breadcrumb,
  title,
  highlight,
  description,
}: {
  breadcrumb: string;
  title: string;
  highlight?: string;
  description: string;
}) {
  return (
    <section className="bg-gradient-to-b from-[#171411] to-[#231D16] text-[#FAF7F2] py-12 sm:py-16 border-b border-[#2E2923]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-3"
        >
          <div className="text-xs font-medium text-[#B8AFA3]">
            <Link href="/" className="hover:text-[#F3D191] underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F3D191]">{breadcrumb}</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold leading-tight">
            {title}{" "}
            {highlight && <span className="text-[#D4A14D]">{highlight}</span>}
          </h1>
          <p className="text-xs sm:text-base text-[#CEC5B9] leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

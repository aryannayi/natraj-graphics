"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, Star } from "lucide-react";
import { BRAND_INFO, type HeroShowcaseCard } from "@/app/data/natraj";
import HeroCarousel3D from "./HeroCarousel3D";
import { useQuoteModal } from "./SiteShell";

const FLIPPING_WORDS = [
  "Offset Printing",
  "Corporate Gifting",
  "Wedding Invites",
  "Textile Folders",
  "Brand Identity",
];

export default function HeroSection() {
  const { openQuote } = useQuoteModal();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % FLIPPING_WORDS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleCardSelect = (card: HeroShowcaseCard) => {
    openQuote(card.title);
  };

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Subtle Radial Warm-Gold & Sky-Blue Ambient Light Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#FDE68A]/35 blur-3xl" />
        <div className="absolute -right-24 top-8 h-[460px] w-[460px] rounded-full bg-[#BAE6FD]/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-3/4 -translate-x-1/2 rounded-full bg-[#FEF3C7]/30 blur-3xl" />
      </div>

      {/* Hero Copy & CTAs */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 pt-12 pb-4 text-center sm:px-8 sm:pt-16 lg:px-12">
        {/* Minimalist Editorial Eyebrow (No Sparkles / No Pill Border) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 inline-flex items-center justify-center gap-3"
        >
          <span className="h-[1px] w-6 bg-[#D97706]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            {BRAND_INFO.tagline} — Surat, India
          </span>
          <span className="h-[1px] w-6 bg-[#D97706]" />
        </motion.div>

        {/* Apple-Style Headline with 3D Vertical Word-Flip Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#1E1B4B] sm:text-5xl md:text-6xl lg:text-[66px]"
        >
          <span>You dream it, we craft</span>
          <span
            className="mt-2 block h-[1.22em] overflow-hidden"
            style={{ perspective: "900px" }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={FLIPPING_WORDS[wordIndex]}
                initial={{ opacity: 0, y: 36, rotateX: -65 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -36, rotateX: 65 }}
                transition={{
                  duration: 0.48,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block font-bold text-[#B91C1C]"
              >
                {FLIPPING_WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed tracking-[-0.01em] text-slate-600 sm:text-lg"
        >
          Complete Designing, Offset Printing, Multimedia &amp; Corporate
          Gifting solutions in Surat—crafting impactful brand identities and
          custom merchandise since 2006.
        </motion.p>

        {/* Dual CTA Pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={() => openQuote()}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1B4B] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(30,27,75,0.2)] transition-all duration-300 hover:bg-[#B91C1C] hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Start Order</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <Link
            href="/printing"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#1E1B4B] transition-all duration-300 hover:border-[#1E1B4B] hover:bg-slate-50"
          >
            <span>Explore Catalog</span>
          </Link>

          <a
            href={BRAND_INFO.links.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F9FAFB] px-5 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-slate-300 hover:text-[#1E1B4B]"
          >
            <span>Behance</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
          </a>
        </motion.div>
      </div>

      {/* Centerpiece: 7-Card 3D Curved Photo Showcase Arc */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] pt-4">
        <HeroCarousel3D onSelectCard={handleCardSelect} />
      </div>

      {/* Rating Strip Underneath */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="relative z-10 flex flex-wrap items-center justify-center gap-2 px-4 pb-10 pt-3 text-center"
      >
        <span className="text-sm font-semibold tracking-[-0.01em] text-[#1E1B4B] sm:text-base">
          Trusted by 4,900+ businesses &amp; clients
        </span>
        <span
          className="inline-flex items-center gap-0.5 text-[#D97706]"
          aria-label="5 out of 5 stars"
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star key={idx} className="h-4 w-4 fill-[#D97706] text-[#D97706]" />
          ))}
        </span>
      </motion.div>
    </section>
  );
}

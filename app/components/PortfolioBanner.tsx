"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { BRAND_INFO } from "@/app/data/natraj";

export default function PortfolioBanner() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-8 sm:py-12 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-3xl bg-[#1E1B4B] px-6 py-12 text-white shadow-[0_24px_60px_rgba(30,27,75,0.2)] sm:px-12 sm:py-16"
      >
        <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#B91C1C]/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-[#C59B27]/20 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#FDE68A]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE68A]">
                Portfolio &amp; Social Showcase
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl">
              Explore our latest print runs, packaging &amp;{" "}
              <span className="font-bold text-[#FDE68A]">brand stories.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed tracking-[-0.01em] text-slate-300 sm:text-base">
              Browse real client case studies on Behance, daily studio reels on
              Instagram, and curated design inspiration boards on Pinterest.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href={BRAND_INFO.links.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B91C1C] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#991B1B] hover:scale-[1.02]"
            >
              <span className="font-black tracking-tight">Bē</span>
              <span>Behance Portfolio</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={BRAND_INFO.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:scale-[1.02]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-[#FDE68A]"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>Instagram</span>
              <ExternalLink className="h-3.5 w-3.5 text-white/70" />
            </a>

            <a
              href={BRAND_INFO.links.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:scale-[1.02]"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#B91C1C] text-[10px] font-black text-white">
                P
              </span>
              <span>Pinterest</span>
              <ExternalLink className="h-3.5 w-3.5 text-white/70" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

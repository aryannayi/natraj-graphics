"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Gift,
  Layers,
  Printer,
  Quote,
  Truck,
} from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const AVATARS = [
  { initials: "RK", bg: "bg-[#1E1B4B]", text: "text-white" },
  { initials: "MP", bg: "bg-[#B91C1C]", text: "text-white" },
  { initials: "AS", bg: "bg-[#C59B27]", text: "text-white" },
  { initials: "VD", bg: "bg-slate-700", text: "text-white" },
];

export default function AboutBentoSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
      {/* Minimalist Editorial Eyebrow & Section Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl"
      >
        <div className="inline-flex items-center gap-3">
          <span className="h-[1px] w-6 bg-[#D97706]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            About Natraj Graphics
          </span>
        </div>

        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#1E1B4B] sm:text-4xl md:text-5xl md:leading-[1.12]">
          A creative studio dedicated to printing{" "}
          <span className="mx-1 inline-flex h-10 w-10 translate-y-1.5 items-center justify-center rounded-full bg-[#B91C1C] text-white shadow-sm sm:h-12 sm:w-12">
            <Printer className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>{" "}
          smarter and{" "}
          <span className="mx-1 inline-flex h-10 w-10 translate-y-1.5 items-center justify-center rounded-full bg-[#1E1B4B] text-white shadow-sm sm:h-12 sm:w-12">
            <Gift className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>{" "}
          more impactful.
        </h2>
      </motion.div>

      {/* 3-Column Asymmetric Bento Grid */}
      <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Deep Navy Card */}
        <motion.div
          custom={0.05}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={cardVariants}
          whileHover={{ y: -6 }}
          className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#272463] to-[#111827] p-7 text-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-shadow duration-300 hover:shadow-[0_28px_60px_rgba(30,27,75,0.22)] lg:col-span-4"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#C59B27]/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#FDE68A]">
              Since 2006 • Surat
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">
              <Layers className="h-4 w-4" />
            </span>
          </div>

          <div className="relative z-10 mt-10">
            <div className="text-5xl font-bold tracking-[-0.03em] sm:text-6xl">
              20+ <span className="text-[#FDE68A]">Yrs</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Serving businesses, textile houses, and events in Surat with
              end-to-end design &amp; print excellence.
            </p>
          </div>
        </motion.div>

        {/* Middle Alabaster Card */}
        <motion.div
          custom={0.14}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={cardVariants}
          whileHover={{ y: -6 }}
          className="flex min-h-[320px] flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F9FAFB] p-7 text-[#1E1B4B] shadow-[0_20px_50px_rgba(15,23,42,0.06)] transition-shadow duration-300 hover:shadow-[0_25px_55px_rgba(15,23,42,0.1)] lg:col-span-4"
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2.5">
                {AVATARS.map((av) => (
                  <div
                    key={av.initials}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F9FAFB] text-xs font-bold ${av.bg} ${av.text}`}
                  >
                    {av.initials}
                  </div>
                ))}
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                4,900+ Clients
              </span>
            </div>

            <div className="mt-6">
              <div className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                100%
              </div>
              <p className="mt-1 text-base font-semibold text-[#1E1B4B]">
                Commitment to print precision
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-xs">
            <Quote className="h-4 w-4 text-[#D97706]" />
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              &ldquo;Unmatched offset print sharpness on our catalogs, durable
              textile sample folders, and curated corporate hampers delivered
              right on schedule.&rdquo;
            </p>
            <p className="mt-2 text-xs font-bold text-[#1E1B4B]">
              — Surat Textile &amp; Corporate Partners
            </p>
          </div>
        </motion.div>

        {/* Right Stacked Split Card */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <motion.div
            custom={0.22}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardVariants}
            whileHover={{ y: -5 }}
            className="flex flex-1 flex-col justify-between rounded-3xl bg-[#B91C1C] p-6 text-white shadow-[0_20px_50px_rgba(185,28,28,0.18)] transition-shadow duration-300 hover:shadow-[0_25px_55px_rgba(185,28,28,0.26)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
                Full-Suite Studio
              </span>
              <Link
                href="/printing"
                aria-label="Explore 50+ product categories"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#B91C1C] transition-transform hover:rotate-45"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-4">
              <div className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                50+ Product Categories
              </div>
              <p className="mt-2 text-sm font-medium text-white/90">
                Across offset print, wedding cards, corporate gifts, and
                trophies.
              </p>
            </div>
          </motion.div>

          <motion.div
            custom={0.3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardVariants}
            whileHover={{ y: -5 }}
            className="flex flex-1 flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 text-[#1E1B4B] shadow-[0_20px_50px_rgba(15,23,42,0.06)] transition-shadow duration-300 hover:border-[#C59B27]/60 hover:shadow-[0_24px_50px_rgba(197,155,39,0.14)]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#D97706]">
                <Truck className="h-3.5 w-3.5" />
                <span>Turnaround &amp; Delivery</span>
              </span>
            </div>

            <div className="mt-4">
              <div className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                Fast <span className="text-[#D97706]">—</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-600">
                Bulk &amp; Custom • Pan-India Dispatch
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

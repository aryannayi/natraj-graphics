"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Users } from "lucide-react";
import AboutBentoSection from "../components/AboutBentoSection";
import { useQuoteModal } from "../components/SiteShell";
import { BRAND_INFO } from "../data/natraj";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation & Concept Design",
    description:
      "Share your vision with Jagdish & Rakesh Limbachiya. Our studio crafts custom layouts, dielines, and typography tailored to your brand.",
  },
  {
    step: "02",
    title: "Pre-Press & Color Proofing",
    description:
      "Calibrated CMYK & Pantone color matching, paper GSM selection, and digital proofs before a single sheet goes on press.",
  },
  {
    step: "03",
    title: "Precision Offset & Foil Finishing",
    description:
      "High-speed offset printing paired with gold foiling, spot UV, velvet lamination, laser cutting, or precision laser engraving.",
  },
  {
    step: "04",
    title: "Quality Check & Pan-India Dispatch",
    description:
      "Strict piece-by-piece inspection at our Bhatar char Rasta, Surat studio with secure packaging and timely delivery across India.",
  },
];

export default function AboutPage() {
  const { openQuote } = useQuoteModal();

  return (
    <div className="w-full bg-white">
      {/* Editorial Page Header */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-12 pb-6 sm:px-8 sm:pt-16 lg:px-12">
        <div className="inline-flex items-center gap-3">
          <span className="h-[1px] w-6 bg-[#D97706]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Our Story • Est. 2006
          </span>
        </div>

        <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.03em] text-[#1E1B4B] sm:text-5xl md:text-6xl">
          Two decades of craft in{" "}
          <span className="font-bold text-[#B91C1C]">
            Designing, Printing &amp; Multimedia.
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Founded in 2006 at Silver Point on Bhatar char Rasta, Surat,{" "}
          <strong className="font-semibold text-[#1E1B4B]">
            Natraj Graphics
          </strong>{" "}
          was built by{" "}
          <strong className="font-semibold text-[#1E1B4B]">
            {BRAND_INFO.founders.join(" & ")}
          </strong>{" "}
          with a simple promise: <em>&ldquo;{BRAND_INFO.motto}&rdquo;</em>
        </p>
      </section>

      {/* Asymmetric Bento Metrics Grid */}
      <AboutBentoSection />

      {/* Founders & Studio Ethos */}
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-slate-200/80 bg-[#F9FAFB] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B91C1C]">
              <Users className="h-4 w-4" />
              <span>Leadership</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[#1E1B4B] sm:text-3xl">
              Jagdish Limbachiya &amp; Rakesh Limbachiya
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              From Surat&apos;s fast-moving textile houses needing rugged sample
              folders to corporate enterprises ordering bespoke festive hampers
              and crystal awards, every project receives hands-on supervision
              from design concept through final binding and dispatch.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-5">
            <ul className="space-y-3 text-sm font-medium text-[#1E1B4B]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                <span>In-house Graphic Design &amp; Multimedia Studio</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                <span>High-Definition Offset &amp; Specialty Foil Press</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                <span>Bulk Corporate &amp; Wedding Gifting Fulfillment</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => openQuote()}
              className="mt-4 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1E1B4B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
            >
              <span>Consult Our Studio</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4-Step Studio Process */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="inline-flex items-center gap-3">
          <span className="h-[1px] w-6 bg-[#D97706]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Studio Process
          </span>
        </div>
        <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#1E1B4B] sm:text-4xl">
          How your order moves from{" "}
          <span className="font-bold text-[#B91C1C]">concept to print.</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.05)]"
            >
              <span className="text-xs font-bold tracking-[0.2em] text-[#D97706]">
                STEP {item.step}
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-[-0.01em] text-[#1E1B4B]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

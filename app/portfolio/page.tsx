"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PORTFOLIO_ITEMS } from "../data/natraj";
import { useQuoteModal } from "../components/SiteShell";
import PortfolioBanner from "../components/PortfolioBanner";

const CATEGORIES = [
  "All",
  "Offset Printing",
  "Corporate Gifting",
  "Wedding & Events",
] as const;

export default function PortfolioPage() {
  const { openQuote } = useQuoteModal();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="w-full bg-white">
      <section className="mx-auto w-full max-w-7xl px-4 pt-12 pb-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#D97706]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Selected Client Work
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#1E1B4B] sm:text-5xl md:text-6xl">
            Crafted for{" "}
            <span className="font-bold text-[#B91C1C]">
              4,900+ brands &amp; celebrations.
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Explore our showcase across offset print production, textile swatch
            books, luxury packaging, and corporate gifting.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200/80 pb-5">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "text-white"
                    : "border border-slate-200 bg-[#F9FAFB] text-slate-600 hover:border-slate-300 hover:text-[#1E1B4B]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#1E1B4B]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Visual Gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-[#C59B27]/60 hover:shadow-[0_26px_60px_rgba(30,27,75,0.12)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-black/10" />
                  <div className="absolute left-4 top-4">
                    <span className="rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1E1B4B] shadow-xs">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute inset-x-4 bottom-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FDE68A]">
                      {item.clientType}
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold tracking-tight text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => openQuote(item.title)}
                    className="mt-4 inline-flex cursor-pointer items-center justify-between rounded-full border border-slate-200 bg-[#F9FAFB] py-2 pl-4 pr-2 text-xs font-semibold text-[#1E1B4B] transition-all hover:border-[#1E1B4B] hover:bg-[#1E1B4B] hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-3.5 w-3.5 text-[#15803D]" />
                      <span>Order Similar Style</span>
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1E1B4B]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      <PortfolioBanner />
    </div>
  );
}

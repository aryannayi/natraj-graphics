"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { type ServiceItem } from "@/app/data/natraj";
import { useQuoteModal } from "./SiteShell";

interface ServiceProductGridProps {
  items: ServiceItem[];
  accentVariant?: "navy" | "crimson";
}

export default function ServiceProductGrid({
  items,
  accentVariant = "navy",
}: ServiceProductGridProps) {
  const { openQuote } = useQuoteModal();
  const filterGroups = ["All", ...Array.from(new Set(items.map((i) => i.filterGroup)))];
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? items
      : items.filter((item) => item.filterGroup === activeFilter);

  return (
    <div className="w-full">
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 pb-5">
        {filterGroups.map((group) => {
          const isActive = activeFilter === group;
          return (
            <button
              key={group}
              type="button"
              onClick={() => setActiveFilter(group)}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isActive
                  ? "text-white"
                  : "border border-slate-200 bg-[#F9FAFB] text-slate-600 hover:border-slate-300 hover:text-[#1E1B4B]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={`filterPill-${accentVariant}`}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className={`absolute inset-0 rounded-full shadow-sm ${
                    accentVariant === "crimson" ? "bg-[#B91C1C]" : "bg-[#1E1B4B]"
                  }`}
                />
              )}
              <span className="relative z-10">{group}</span>
            </button>
          );
        })}
      </div>

      {/* Product Photography Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24 }}
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filtered.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.3) }}
              whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-[#C59B27]/60 hover:shadow-[0_26px_60px_rgba(30,27,75,0.12)]"
            >
              {/* Real Product Photography Preview with Explicit Fixed Aspect Ratio */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/20 to-black/10" />

                <div className="absolute left-3.5 top-3.5 z-10">
                  <span className="inline-flex items-center rounded-md bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1E1B4B] shadow-xs backdrop-blur-md">
                    {service.tag}
                  </span>
                </div>

                <div className="absolute inset-x-3.5 bottom-3 z-10">
                  <h3 className="text-base font-bold tracking-[-0.01em] text-white drop-shadow-sm sm:text-lg">
                    {service.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs leading-relaxed tracking-[-0.01em] text-slate-600 sm:text-[13px]">
                    {service.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {service.specs.map((spec) => (
                      <span
                        key={spec}
                        className="inline-flex items-center rounded-md border border-slate-200/80 bg-[#F9FAFB] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#1E1B4B]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3.5">
                  <button
                    type="button"
                    onClick={() => openQuote(service.name)}
                    className="group/btn flex w-full cursor-pointer items-center justify-between rounded-full border border-slate-200 bg-[#F9FAFB] py-2 pl-4 pr-2 text-xs font-semibold text-[#1E1B4B] transition-all duration-300 group-hover:border-[#1E1B4B] group-hover:bg-[#1E1B4B] group-hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-3.5 w-3.5 text-[#15803D] transition-colors group-hover:text-[#FDE68A]" />
                      <span>Inquire on WhatsApp</span>
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1E1B4B] shadow-xs transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover:bg-[#B91C1C] group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

"use client";

import React from "react";
import { MARQUEE_ITEMS } from "@/app/data/natraj";

export default function SpecialtiesMarquee() {
  const track = [
    ...MARQUEE_ITEMS,
    ...MARQUEE_ITEMS,
    ...MARQUEE_ITEMS,
    ...MARQUEE_ITEMS,
  ];

  return (
    <section
      aria-label="Core printing and gifting specialties"
      className="relative w-full overflow-hidden border-y border-slate-200/80 bg-[#F9FAFB] py-4 sm:py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F9FAFB] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F9FAFB] to-transparent sm:w-28" />

      <div className="animate-marquee flex items-center gap-8 sm:gap-12">
        {track.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-8 sm:gap-12"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E1B4B] sm:text-sm">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#D97706]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

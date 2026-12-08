"use client";

import React from "react";
import ServiceProductGrid from "../components/ServiceProductGrid";
import { OFFSET_PRINTING_SERVICES } from "../data/natraj";

export default function PrintingPage() {
  return (
    <div className="w-full bg-white">
      <section className="mx-auto w-full max-w-7xl px-4 pt-12 pb-16 sm:px-8 sm:pt-16 lg:px-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#D97706]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              All Types of Offset Printing
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#1E1B4B] sm:text-5xl md:text-6xl">
            Precision Offset{" "}
            <span className="font-bold text-[#B91C1C]">Printing Catalog</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            From Surat&apos;s signature textile sample folders and royal gold-foil
            wedding cards to 400+ GSM visiting cards, rigid boxes, brochures,
            and corporate stationery.
          </p>
        </div>

        <div className="mt-10">
          <ServiceProductGrid
            items={OFFSET_PRINTING_SERVICES}
            accentVariant="navy"
          />
        </div>
      </section>
    </div>
  );
}

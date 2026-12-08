"use client";

import React from "react";
import Link from "next/link";
import HeroSection from "./components/HeroSection";
import SpecialtiesMarquee from "./components/SpecialtiesMarquee";
import AboutBentoSection from "./components/AboutBentoSection";
import ServiceProductGrid from "./components/ServiceProductGrid";
import PortfolioBanner from "./components/PortfolioBanner";
import { GIFTING_SERVICES, OFFSET_PRINTING_SERVICES } from "./data/natraj";
import { ArrowUpRight } from "lucide-react";

export default function HomePage() {
  const featuredOffset = OFFSET_PRINTING_SERVICES.slice(0, 4);
  const featuredGifting = GIFTING_SERVICES.slice(0, 4);

  return (
    <div className="w-full">
      {/* 1. Clean White Hero with Flipping Words + 3D Curved Showcase Arc */}
      <HeroSection />

      {/* 2. Scrolling Specialties Marquee */}
      <SpecialtiesMarquee />

      {/* 3. About & Asymmetric Bento Highlights */}
      <AboutBentoSection />

      {/* 4. Featured Offset Printing & Corporate Gifting Previews */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-16 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#D97706]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Featured Solutions
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#1E1B4B] sm:text-4xl">
              Signature Printing &amp;{" "}
              <span className="font-bold text-[#B91C1C]">Gifting</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/printing"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#1E1B4B] transition-colors hover:border-[#1E1B4B]"
            >
              <span>All Offset Printing</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/gifting"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E1B4B]"
            >
              <span>All Corporate Gifting</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <ServiceProductGrid
            items={[...featuredOffset, ...featuredGifting]}
            accentVariant="navy"
          />
        </div>
      </section>

      {/* 5. Portfolio & Social Showcase Banner */}
      <PortfolioBanner />
    </div>
  );
}

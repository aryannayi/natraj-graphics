"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HERO_CARDS, type HeroShowcaseCard } from "@/app/data/natraj";

interface HeroCarousel3DProps {
  onSelectCard: (card: HeroShowcaseCard) => void;
}

// Arc geometry for 7 cards (index 0..6, center = 3)
const ARC_TRANSFORMS = [
  { rotateY: 28, rotateZ: -7, translateY: 36, scale: 0.86, zIndex: 1 },
  { rotateY: 18, rotateZ: -4.5, translateY: 18, scale: 0.92, zIndex: 2 },
  { rotateY: 9, rotateZ: -2, translateY: 6, scale: 0.96, zIndex: 3 },
  { rotateY: 0, rotateZ: 0, translateY: 0, scale: 1.03, zIndex: 4 },
  { rotateY: -9, rotateZ: 2, translateY: 6, scale: 0.96, zIndex: 3 },
  { rotateY: -18, rotateZ: 4.5, translateY: 18, scale: 0.92, zIndex: 2 },
  { rotateY: -28, rotateZ: 7, translateY: 36, scale: 0.86, zIndex: 1 },
];

export default function HeroCarousel3D({ onSelectCard }: HeroCarousel3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const containerRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const containerRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredIdx(null);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full pt-4 pb-6"
      style={{ perspective: "1400px" }}
    >
      {/* Desktop 3D Curved Arc */}
      <motion.div
        style={{
          rotateX: containerRotateX,
          rotateY: containerRotateY,
          transformStyle: "preserve-3d",
        }}
        className="hidden lg:flex items-center justify-center -space-x-4 xl:-space-x-2 px-4 py-4"
      >
        {HERO_CARDS.map((card, idx) => {
          const arc = ARC_TRANSFORMS[idx];
          const isHovered = hoveredIdx === idx;

          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => onSelectCard(card)}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{
                opacity: 1,
                y: isHovered ? arc.translateY - 18 : arc.translateY,
                scale: isHovered ? arc.scale + 0.06 : arc.scale,
                rotateY: isHovered ? 0 : arc.rotateY,
                rotateZ: isHovered ? 0 : arc.rotateZ,
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.12 + idx * 0.06 },
                y: { type: "spring", stiffness: 260, damping: 22 },
                scale: { type: "spring", stiffness: 260, damping: 22 },
                rotateY: { type: "spring", stiffness: 220, damping: 22 },
                rotateZ: { type: "spring", stiffness: 220, damping: 22 },
              }}
              style={{
                zIndex: isHovered ? 30 : arc.zIndex,
                transformStyle: "preserve-3d",
              }}
              className="group relative flex h-[272px] w-[184px] xl:h-[290px] xl:w-[200px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border-2 border-white bg-slate-900 p-3.5 text-left shadow-[0_20px_50px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80 transition-all duration-300 hover:ring-2 hover:ring-[#C59B27] hover:shadow-[0_28px_60px_rgba(185,28,28,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]"
            >
              {/* Standard HTML img for guaranteed loading */}
              <img
                src={card.image}
                alt={card.title}
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />

              {/* Dark bottom gradient overlay for crisp legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#0F172A]/95" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/75 to-transparent" />

              {/* Top minimal label & arrow */}
              <div className="relative z-10 flex items-center justify-between gap-1">
                <span className="inline-flex items-center rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#1E1B4B] shadow-xs backdrop-blur-md">
                  {card.badge}
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#1E1B4B] shadow-xs transition-all duration-300 group-hover:rotate-12 group-hover:bg-[#B91C1C] group-hover:text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Bottom text */}
              <div className="relative z-10 mt-auto">
                <h3 className="text-sm font-bold leading-snug tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-tight text-white/85">
                  {card.tagline}
                </p>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Tablet & Mobile Horizontal Swipeable Photo Snap-Carousel */}
      <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory gap-4 px-4 py-4 no-scrollbar">
        {HERO_CARDS.map((card, idx) => (
          <motion.button
            key={card.id}
            type="button"
            onClick={() => onSelectCard(card)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            whileTap={{ scale: 0.97 }}
            className="group snap-center relative flex h-[256px] w-[192px] sm:w-[208px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border-2 border-white bg-slate-900 p-3.5 text-left shadow-[0_16px_40px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80"
          >
            <img
              src={card.image}
              alt={card.title}
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#0F172A]/95" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/75 to-transparent" />

            <div className="relative z-10 flex items-center justify-between gap-1">
              <span className="inline-flex items-center rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#1E1B4B]">
                {card.badge}
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#1E1B4B]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="relative z-10 mt-auto">
              <h3 className="text-sm font-bold leading-snug text-white">
                {card.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-[11px] leading-tight text-white/85">
                {card.tagline}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

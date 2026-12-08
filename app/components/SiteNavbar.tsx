"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface SiteNavbarProps {
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Offset Printing", href: "/printing" },
  { label: "Corporate Gifting", href: "/gifting" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export default function SiteNavbar({ onOpenQuote }: SiteNavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-8 lg:px-12">
        {/* Left: Official Logo cleanly on white (no enclosing box) */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center transition-opacity duration-200 hover:opacity-90"
        >
          <Image
            src="/natraj-logo.jpg"
            alt="Natraj Graphics — Designing, Printing, Multimedia"
            width={832}
            height={316}
            priority
            className="h-9 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Center: Multi-Page Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium tracking-[-0.01em] transition-colors ${
                  isActive
                    ? "text-[#B91C1C] font-semibold"
                    : "text-[#1E1B4B] hover:bg-slate-100 hover:text-[#B91C1C]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-[#B91C1C]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Crimson Red / Deep Navy Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenQuote}
            className="group hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1E1B4B] hover:shadow-md active:scale-[0.98]"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#1E1B4B] transition-colors hover:bg-slate-50"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-slate-200/70 bg-white px-4 pb-5 pt-2 lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#B91C1C]/10 text-[#B91C1C]"
                        : "text-[#1E1B4B] hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B91C1C] px-5 py-3 text-sm font-semibold text-white"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

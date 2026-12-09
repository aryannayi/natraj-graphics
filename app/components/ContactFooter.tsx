"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { BRAND_INFO } from "@/app/data/natraj";

interface ContactFooterProps {
  onOpenQuote: () => void;
}

export default function ContactFooter({ onOpenQuote }: ContactFooterProps) {
  return (
    <footer className="mx-auto w-full max-w-7xl px-4 pt-12 pb-10 sm:px-8 lg:px-12">
      <div className="rounded-3xl border border-slate-200/80 bg-[#F9FAFB] p-6 shadow-[0_20px_50px_rgba(15,23,42,0.05)] sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Brand & Contact Details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Official Logo cleanly on footer */}
              <div className="flex flex-wrap items-center gap-5">
                <Link href="/" className="inline-flex items-center">
                  <Image
                    src="/natraj-logo.jpg"
                    alt="Natraj Graphics — Designing, Printing, Multimedia"
                    width={832}
                    height={316}
                    className="h-11 w-auto object-contain sm:h-12"
                  />
                </Link>
                <div className="border-l border-slate-300 pl-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D97706]">
                    Official Studio
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    &ldquo;{BRAND_INFO.motto}&rdquo;
                  </p>
                </div>
              </div>

              {/* Founders, Mobile & GSTIN */}
              <div className="mt-7 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
                    <Users className="h-4 w-4" />
                    <span>Founders &amp; Creative Leads</span>
                  </div>
                  <span className="rounded-md bg-[#F9FAFB] px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#1E1B4B] ring-1 ring-slate-200/80">
                    GSTIN: {BRAND_INFO.gstin}
                  </span>
                </div>
                <p className="mt-1.5 text-base font-bold tracking-[-0.01em] text-[#1E1B4B]">
                  {BRAND_INFO.founders.join(" & ")}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {BRAND_INFO.phones.map((p) => (
                    <a
                      key={p.display}
                      href={p.href}
                      className="group rounded-xl border border-slate-200/80 bg-[#F9FAFB] p-3 transition-colors hover:border-[#C59B27]/60 hover:bg-white"
                    >
                      <span className="block text-[11px] font-medium text-slate-500">
                        {p.label}
                      </span>
                      <span className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1E1B4B] group-hover:text-[#B91C1C]">
                        <Phone className="h-3.5 w-3.5" />
                        {p.display}
                      </span>
                    </a>
                  ))}

                  <div className="rounded-xl border border-slate-200/80 bg-[#F9FAFB] p-3">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <Building2 className="h-3 w-3 text-[#B91C1C]" />
                      Bank Details ({BRAND_INFO.bankDetails.bankName})
                    </span>
                    <span className="mt-0.5 block text-xs font-bold text-[#1E1B4B]">
                      Ac. {BRAND_INFO.bankDetails.accountNo} • IFSC:{" "}
                      {BRAND_INFO.bankDetails.ifsc}
                    </span>
                  </div>
                </div>
              </div>

              {/* Address & Email */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                    <MapPin className="h-4 w-4 text-[#B91C1C]" />
                    <span>Studio Address</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed font-medium text-[#1E1B4B]">
                    {BRAND_INFO.address}
                  </p>
                  <a
                    href={BRAND_INFO.links.mapsDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] hover:underline"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                      <Mail className="h-4 w-4 text-[#B91C1C]" />
                      <span>Email Us</span>
                    </div>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="mt-2 block break-all text-xs font-bold text-[#1E1B4B] hover:text-[#B91C1C]"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={BRAND_INFO.links.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1E1B4B] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#B91C1C]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#FDE68A]" />
                      <span>WhatsApp Direct</span>
                    </a>
                    <button
                      type="button"
                      onClick={onOpenQuote}
                      className="inline-flex cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#1E1B4B] transition-colors hover:border-[#1E1B4B]"
                    >
                      Quick Quote
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Embedded Google Map for Silver Point, Bhatar char Rasta, Surat */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
              <iframe
                title="Natraj Graphics — Silver Point, Bhatar char Rasta, Surat"
                src={BRAND_INFO.links.mapsEmbed}
                className="h-full min-h-[340px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Multi-page Links */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2006–2026 {BRAND_INFO.name} • Surat, Gujarat. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 font-semibold">
            <Link href="/about" className="hover:text-[#1E1B4B]">
              About
            </Link>
            <Link href="/printing" className="hover:text-[#1E1B4B]">
              Printing
            </Link>
            <Link href="/gifting" className="hover:text-[#1E1B4B]">
              Gifting
            </Link>
            <Link href="/portfolio" className="hover:text-[#1E1B4B]">
              Portfolio
            </Link>
            <Link href="/contact" className="hover:text-[#1E1B4B]">
              Contact
            </Link>
            <a
              href={BRAND_INFO.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B91C1C] hover:underline"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

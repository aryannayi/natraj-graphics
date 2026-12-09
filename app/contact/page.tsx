"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  BRAND_INFO,
  GIFTING_SERVICES,
  OFFSET_PRINTING_SERVICES,
} from "../data/natraj";

const ALL_CATEGORIES = [
  "General Printing Inquiry",
  ...OFFSET_PRINTING_SERVICES.map((s) => s.name),
  ...GIFTING_SERVICES.map((s) => s.name),
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("General Printing Inquiry");
  const [quantity, setQuantity] = useState("");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const messageText = [
    `Hello Natraj Graphics!`,
    `Inquiry for: *${category}*`,
    name ? `Name / Company: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    quantity ? `Quantity: ${quantity}` : null,
    details ? `Notes: ${details}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard error
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleCopy();
    window.open(BRAND_INFO.links.whatsapp, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full bg-white">
      <section className="mx-auto w-full max-w-7xl px-4 pt-12 pb-16 sm:px-8 sm:pt-16 lg:px-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#D97706]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Contact Surat Studio
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#1E1B4B] sm:text-5xl md:text-6xl">
            Let&apos;s bring your{" "}
            <span className="font-bold text-[#B91C1C]">
              next print or gift order
            </span>{" "}
            to life.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Reach out directly to{" "}
            <strong className="font-semibold text-[#1E1B4B]">
              {BRAND_INFO.founders.join(" & ")}
            </strong>{" "}
            or visit our Bhatar char Rasta studio in Surat for paper samples,
            finish proofs, and bulk pricing.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Quote Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200/80 bg-[#F9FAFB] p-6 shadow-[0_20px_50px_rgba(15,23,42,0.05)] sm:p-8 lg:col-span-7"
          >
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[#1E1B4B]">
              Request a Custom Quote
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Submitting copies your inquiry brief and opens our official
              WhatsApp chat directly.
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Your Name / Brand
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Meera Sarees"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E1B4B] outline-none focus:border-[#1E1B4B]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98xxx xxxxx"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E1B4B] outline-none focus:border-[#1E1B4B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#1E1B4B] outline-none focus:border-[#1E1B4B]"
                  >
                    {ALL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Estimated Quantity
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 500 pcs / 1,000 cards"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E1B4B] outline-none focus:border-[#1E1B4B]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Specifications &amp; Notes
                </label>
                <textarea
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share size, paper GSM, gold foil / spot UV, custom logo engraving, or delivery date..."
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E1B4B] outline-none focus:border-[#1E1B4B]"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1E1B4B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FDE68A]" />
                  <span>Send via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-xs font-semibold text-[#1E1B4B] hover:border-[#1E1B4B]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#16A34A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Direct Studio Details */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
                <Phone className="h-4 w-4" />
                <span>Call or WhatsApp</span>
              </div>
              <div className="mt-4 space-y-3">
                {BRAND_INFO.phones.map((p) => (
                  <a
                    key={p.display}
                    href={p.href}
                    className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-[#F9FAFB] px-4 py-3 transition-colors hover:border-[#C59B27]"
                  >
                    <span className="text-xs font-medium text-slate-500">
                      {p.label}
                    </span>
                    <span className="text-sm font-bold text-[#1E1B4B]">
                      {p.display}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
                <MapPin className="h-4 w-4" />
                <span>Studio Address</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#1E1B4B]">
                {BRAND_INFO.address}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#1E1B4B]">
                <Mail className="h-4 w-4 text-[#B91C1C]" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-[#B91C1C]"
                >
                  {BRAND_INFO.email}
                </a>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200/70 bg-[#F9FAFB] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B91C1C]">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>GSTIN &amp; Bank Details</span>
                  </span>
                </div>
                <p className="mt-2 text-xs font-bold text-[#1E1B4B]">
                  GSTIN: {BRAND_INFO.gstin}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Ac. {BRAND_INFO.bankDetails.accountNo} •{" "}
                  {BRAND_INFO.bankDetails.bankName} • IFSC:{" "}
                  {BRAND_INFO.bankDetails.ifsc}
                </p>
              </div>

              <a
                href={BRAND_INFO.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1B4B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
              >
                <MessageCircle className="h-4 w-4 text-[#FDE68A]" />
                <span>Open Direct WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

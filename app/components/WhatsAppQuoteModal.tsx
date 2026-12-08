"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import {
  BRAND_INFO,
  GIFTING_SERVICES,
  OFFSET_PRINTING_SERVICES,
} from "@/app/data/natraj";

interface WhatsAppQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

const ALL_SERVICE_NAMES = [
  ...OFFSET_PRINTING_SERVICES.map((s) => s.name),
  ...GIFTING_SERVICES.map((s) => s.name),
];

export default function WhatsAppQuoteModal({
  isOpen,
  onClose,
  initialService,
}: WhatsAppQuoteModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService || "Offset Printing");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const formattedMessage = [
    `Hello Natraj Graphics!`,
    `I would like a quote for: *${service}*`,
    name ? `Name / Company: ${name}` : null,
    phone ? `Contact: ${phone}` : null,
    quantity ? `Estimated Qty: ${quantity}` : null,
    notes ? `Details: ${notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleOpenWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleCopyBrief();
    window.open(BRAND_INFO.links.whatsapp, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quote modal"
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F9FAFB] text-slate-600 transition-colors hover:bg-slate-200 hover:text-[#1E1B4B]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-5 bg-[#D97706]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
                Quick WhatsApp Quote
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[#1E1B4B]">
              Start your print or gifting order
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Share your requirement below—we&apos;ll copy your brief and open
              our official WhatsApp chat with Jagdish &amp; Rakesh Limbachiya.
            </p>

            <form onSubmit={handleOpenWhatsApp} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Product / Service
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-[#F9FAFB] px-4 py-3 text-sm font-semibold text-[#1E1B4B] outline-none transition-colors focus:border-[#1E1B4B] focus:bg-white"
                >
                  {initialService &&
                    !ALL_SERVICE_NAMES.includes(initialService) && (
                      <option value={initialService}>{initialService}</option>
                    )}
                  <option value="Offset Printing">Offset Printing (General)</option>
                  {ALL_SERVICE_NAMES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Your Name / Brand
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Textiles"
                    className="w-full rounded-2xl border border-slate-200 bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#1E1B4B] outline-none transition-colors focus:border-[#1E1B4B] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Quantity (Approx.)
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 500 pcs"
                    className="w-full rounded-2xl border border-slate-200 bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#1E1B4B] outline-none transition-colors focus:border-[#1E1B4B] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Phone / City
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 98xxx xxxxx • Surat"
                  className="w-full rounded-2xl border border-slate-200 bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#1E1B4B] outline-none transition-colors focus:border-[#1E1B4B] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Size, Paper / Gifting Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about paper GSM, foiling, logo engraving, or delivery timeline..."
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#1E1B4B] outline-none transition-colors focus:border-[#1E1B4B] focus:bg-white"
                />
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1E1B4B] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#B91C1C]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FDE68A]" />
                  <span>Open WhatsApp Chat</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 bg-[#F9FAFB] px-4 py-3 text-xs font-semibold text-[#1E1B4B] transition-colors hover:bg-slate-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#16A34A]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Phone className="h-3.5 w-3.5 text-[#B91C1C]" />
                Direct: +91 92778 55592 / +91 99792 13462
              </span>
              <a
                href={BRAND_INFO.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#B91C1C] hover:underline"
              >
                Skip form &amp; chat directly →
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

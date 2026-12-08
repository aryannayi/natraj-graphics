"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

interface FloatingWhatsAppProps {
  onClick: () => void;
}

export default function FloatingWhatsApp({ onClick }: FloatingWhatsAppProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Inquire on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1E1B4B] p-3.5 text-white shadow-[0_14px_35px_rgba(30,27,75,0.28)] ring-1 ring-[#C59B27]/60 transition-colors hover:bg-[#B91C1C] sm:bottom-5 sm:right-5 sm:py-3 sm:pl-4 sm:pr-5"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1E1B4B]">
        <MessageCircle className="h-4 w-4" />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#22C55E] ring-2 ring-[#1E1B4B]" />
      </span>
      <span className="hidden text-sm font-semibold tracking-wide sm:inline">
        WhatsApp Quote
      </span>
    </motion.button>
  );
}

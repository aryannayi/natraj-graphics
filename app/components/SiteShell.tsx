"use client";

import React, { createContext, useContext, useState } from "react";
import SiteNavbar from "./SiteNavbar";
import ContactFooter from "./ContactFooter";
import FloatingWhatsApp from "./FloatingWhatsApp";
import WhatsAppQuoteModal from "./WhatsAppQuoteModal";

interface QuoteContextValue {
  openQuote: (serviceName?: string) => void;
}

const QuoteContext = createContext<QuoteContextValue>({
  openQuote: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteContext);
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  const openQuote = (serviceName?: string) => {
    setSelectedService(serviceName);
    setQuoteModalOpen(true);
  };

  return (
    <QuoteContext.Provider value={{ openQuote }}>
      <div className="flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-hidden bg-white pb-24 text-[#1E1B4B] sm:pb-0">
        <SiteNavbar onOpenQuote={() => openQuote()} />
        <main className="w-full flex-1">{children}</main>
        <ContactFooter onOpenQuote={() => openQuote()} />
        <FloatingWhatsApp onClick={() => openQuote()} />
        <WhatsAppQuoteModal
          key={selectedService ?? "default"}
          isOpen={quoteModalOpen}
          onClose={() => setQuoteModalOpen(false)}
          initialService={selectedService}
        />
      </div>
    </QuoteContext.Provider>
  );
}

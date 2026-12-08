import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "./components/SiteShell";

export const metadata: Metadata = {
  title: "Natraj Graphics | Designing • Printing • Multimedia — Surat",
  description:
    "You dream it, we design it! Complete Designing, Offset Printing, Multimedia, Textile Sample Folders, Wedding Cards & Corporate Gifting solutions in Surat by Jagdish & Rakesh Limbachiya.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  keywords: [
    "Natraj Graphics",
    "Offset Printing Surat",
    "Corporate Gifting Surat",
    "Textile Sample Folders",
    "Wedding Cards Surat",
    "Trophies and Awards",
    "Packaging Boxes Surat",
    "Bhatar Road Printing",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className="min-h-screen w-full overflow-x-hidden bg-white text-[#1E1B4B] font-sans selection:bg-[#B91C1C]/15 selection:text-[#B91C1C]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

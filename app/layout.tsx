import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ContentProvider } from "@/context/ContentContext";
import { getSiteContent } from "@/lib/content";

// Always read fresh data, so the owner's edits show up immediately
export const dynamic = "force-dynamic";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "J Curry House — Curry That Feels Like Home",
  description:
    "Authentic homestyle curries, Signature Crab Masala & Prawns Thokku in Trichy. Order takeaway or delivery directly.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getSiteContent();

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${notoTamil.variable} scroll-smooth`}
    >
      <body className="bg-[#FFFDF7] text-[#1C1917] font-sans antialiased selection:bg-[#FFDF00] selection:text-[#B91C1C]">
        <LanguageProvider>
          <ContentProvider value={content}>{children}</ContentProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
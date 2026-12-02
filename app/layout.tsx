import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "J Curry House | ஜெ குழம்பு கடை — Curry That Feels Like Home",
  description:
    "Authentic homestyle Tamil curries, Signature Nandu (Crab) Masala & Eral (Prawns) Thokku in Trichy. Order takeaway directly at counter prices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${notoTamil.variable} scroll-smooth`}
    >
      <body className="bg-[#120907] text-[#FFF8F0] font-sans antialiased selection:bg-[#F5B800] selection:text-[#120907]">
        {children}
      </body>
    </html>
  );
}

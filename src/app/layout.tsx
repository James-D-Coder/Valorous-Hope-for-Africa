import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Valorous Hope for African Youths (VHAY) | Restoring Hope, Raising Leaders",
    template: "%s | Valorous Hope for African Youths (VHAY)",
  },
  description:
    "Valorous Hope for African Youths (VHAY) is a Pan-African non-profit founded in July 2022 by Akuma Shedrack Chukwuebuka, empowering youths through skills acquisition, scholarships, healthcare, agriculture, and leadership.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-[var(--vhay-ivory)] text-[var(--vhay-ink)]">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

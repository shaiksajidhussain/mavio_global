import type { Metadata } from "next";
import { Red_Hat_Text } from "next/font/google";
import SmoothScroll from "@/app/components/SmoothScroll";
import ThemeProvider from "@/app/components/ThemeProvider";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import "./globals.css";

const redHatText = Red_Hat_Text({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mavio Global | International Agricultural Trading House",
  description:
    "Mavio Global, headquartered in Hyderabad, is an international trading house specializing in the import and export of agricultural commodities and value-added derivatives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${redHatText.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-navy text-ivory"
      >
        <ThemeProvider>
          <SmoothScroll />
          <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-70" />
          <div className="flex flex-1 flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

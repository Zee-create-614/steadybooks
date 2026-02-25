import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Steadybooks — AI-Powered Bookkeeping for Trades & Home Services",
  description: "Professional bookkeeping built for contractors, plumbers, electricians, and HVAC businesses. $199/mo flat rate. AI-powered with human oversight. Cancel anytime.",
  openGraph: {
    title: "Steadybooks — Bookkeeping Built for the Trades",
    description: "Professional AI-powered bookkeeping for $199/mo. Everything Bench offered, but better.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import { AppProviders } from "@/components/providers/app-providers";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  title: {
    default: "MindRecover AI",
    template: "%s | MindRecover AI"
  },
  description:
    "AI-powered recovery and mental wellness platform for addiction support, adaptive recovery plans, emotional coaching, and privacy-first progress tracking.",
  keywords: [
    "AI recovery app",
    "mental wellness platform",
    "addiction recovery",
    "habit recovery dashboard",
    "AI therapy support"
  ],
  metadataBase: new URL("https://mindrecover-ai.example.com"),
  openGraph: {
    title: "MindRecover AI",
    description:
      "Adaptive AI-powered recovery planning, mental wellness support, and privacy-first progress tracking.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  },
  applicationName: "MindRecover AI"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${manrope.variable} font-sans`}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

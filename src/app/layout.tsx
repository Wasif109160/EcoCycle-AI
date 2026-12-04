import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { DemoModeProvider } from "@/components/providers/DemoModeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";

export const metadata: Metadata = {
  title: "EcoCycle AI — Bangladesh's Smart Recycling & Circular Economy OS",
  description:
    "AI Camera waste recognition, Uber-style OpenStreetMap & OpenRouteService recycler tracking, simulated bKash/Nagad payouts, and Dhaka Waste Heat Map across 64 districts.",
  keywords: [
    "EcoCycle AI",
    "Bangladesh recycling",
    "Dhaka smart waste",
    "AI waste scanner",
  ],
  openGraph: {
    title: "EcoCycle AI — Turn Waste Into Instant Rewards & Green Impact",
    description:
      "AI-powered waste recognition and Uber-style recycling logistics built for Dhaka & Bangladesh.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ECFDF5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full text-slate-900 selection:bg-emerald-500/20 selection:text-emerald-950 overflow-x-hidden">
        <LanguageProvider>
          <DemoModeProvider>
            <MotionProvider>{children}</MotionProvider>
          </DemoModeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

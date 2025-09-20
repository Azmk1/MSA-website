// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ResponsiveBackground from "@/components/ResponsiveBackground";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Queens College MSA",
  description: "Events, posts, and community for the QC Muslim Students Association.",
};

// ✅ themeColor belongs here (viewport), not in metadata
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1020" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative min-h-screen text-slate-100`}
      >
        <ResponsiveBackground />
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 pb-12 min-h-[70vh]">
          {children}
        </main>
        {/* Floating background (radial + linear) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="h-[46vh] w-full bg-[radial-gradient(80%_60%_at_50%_0%,rgba(99,92,182,0.35),transparent_60%)]" />
          <div className="h-[54vh] w-full bg-gradient-to-b from-slate-900/30 via-slate-950 to-black" />
          {/* subtle grain */}
          <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:6px_6px]" />
        </div>

        <Navbar />

        {/* Main content area with consistent gutters */}
        <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 pb-12 min-h-[70vh]">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

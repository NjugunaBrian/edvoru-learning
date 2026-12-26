import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { BRAND } from "@/lib/site";
import "./globals.css";

// Inter Tight applied globally through the --font-inter-tight CSS variable
// (wired into Tailwind's font-sans in tailwind.config.ts).
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND} — Learn a skill. Get certified. Grow your career.`,
  description:
    "Expert-led online courses with a certificate you can show employers. Learn on your phone or laptop, pay with M-Pesa, and grow your career in Kenya.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={interTight.variable}>
      <body className="min-h-screen">
        {/* Keyboard users can jump straight past the hero */}
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

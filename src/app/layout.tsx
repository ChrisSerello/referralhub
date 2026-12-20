import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ReferralHub — 3-tier referral & affiliate platform",
  description:
    "ReferralHub tracks 3 levels of referrals with hierarchical codes, automatic commissions and volume reward tiers. Built with Next.js, TypeScript and Supabase.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-slate-50 font-sans text-slate-900">
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
          ReferralHub — portfolio demo with fictional data. Built with Next.js, TypeScript,
          Tailwind CSS and Supabase.
        </footer>
      </body>
    </html>
  );
}

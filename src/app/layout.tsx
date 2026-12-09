import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Interactions from "@/components/layout/Interactions";
import PageBackdrop from "@/components/scene/PageBackdrop";
import Navbar from "@/components/layout/Navbar";
import CommandPalette from "@/components/ui/CommandPalette";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

const inter = Inter({ subsets: ["latin"] });

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://stillaxis.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `${siteConfig.description} Offering AI Chatbot Development Pune, Business Automation Services Pune, Website Development Pune, Power BI Dashboard Services Pune, and CRM & Lead Management Services.`,
  keywords: [
    "AI Chatbot Development Pune",
    "Business Automation Services Pune",
    "Website Development Pune",
    "Power BI Dashboard Services Pune",
    "CRM & Lead Management Services",
    "StillAxis",
  ],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: SITE_URL,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#05070D] text-slate-100 antialiased`}>
        <Interactions />
        <PageBackdrop />
        <Navbar />
        <CommandPalette />
        <main className="relative z-10 min-h-screen">{children}</main>
        <div className="relative z-10">
          <Footer />
        </div>
      </body>
    </html>
  );
}
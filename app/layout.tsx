import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Webbigan | A Digital Home Beyond Social Media",
  description:
    "Affordable landing pages and company profiles for businesses and creators who need a proper digital home beyond social media.",
  openGraph: {
    title: "Webbigan",
    description: "A digital home beyond social media.",
    url: "https://webbigan.com",
    siteName: "Webbigan",
    type: "website",
  },
  icons: {
    icon: "/webbigan-logo.png",
    apple: "/webbigan-logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

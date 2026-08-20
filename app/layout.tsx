import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import { SmoothScroll } from "@/components/animations";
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
  title: "Webbigan | Identitas Digital di Luar Sosmed",
  description:
    "Landing Page & Company Profile affordable untuk bisnis dan kreator. Punya website proper, bukan cuma link di bio.",
  openGraph: {
    title: "Webbigan",
    description: "Identitas digital di luar sosmed.",
    url: "https://webbigan.com",
    siteName: "Webbigan",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${syne.variable}`}>
      <SmoothScroll>
        <body className="font-sans antialiased">{children}</body>
      </SmoothScroll>
    </html>
  );
}

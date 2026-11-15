import type { Metadata } from "next";
import { Bricolage_Grotesque, Playwrite_US_Modern } from "next/font/google";
import "./globals.css";
import "../styles/hero-section.css";

// Next.js downloads and self-hosts the variable font with the built website.
const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage-grotesque",
});

// Handwritten accent used for the rider's greeting.
const playwriteUSModern = Playwrite_US_Modern({
  display: "swap",
  variable: "--font-playwrite-us-modern",
});

export const metadata: Metadata = {
  title: "Bilal Khan — Visual Designer",
  description:
    "Visual design, motion, and a little creative adventure. The portfolio of Bilal Khan.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolageGrotesque.variable} ${playwriteUSModern.variable}`}>
      <body>{children}</body>
    </html>
  );
}

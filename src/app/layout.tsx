import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "@/styles/hero-section.css";

const description = "The visual design portfolio of Bilal Khan, featuring video editing, motion design, graphics, and UI.";

export const metadata: Metadata = {
  title: "Bilal Khan | Visual Designer",
  description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/designer-icon.svg", sizes: "any", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: { title: "Bilal Khan | Visual Designer", description, type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteIdentity } from "@/config/site";
import "./globals.css";

const geistSans = localFont({
  src: "../../public/fonts/Geist-latin-variable.woff2",
  variable: "--font-geist-sans",
  weight: "400 700",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

const inter = localFont({
  src: "../../public/fonts/Inter-latin-variable.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const metadata: Metadata = {
  title: siteIdentity.name,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}

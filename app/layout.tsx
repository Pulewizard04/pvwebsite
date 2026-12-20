import type { Metadata } from "next";
import "./globals.css";
import { brand } from "@/constants/brand";
import { Bricolage_Grotesque } from "next/font/google";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  title: brand.name,
  description: "Pule Visuals is an independent creative studio led by Precious Joshua.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${bricolage.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

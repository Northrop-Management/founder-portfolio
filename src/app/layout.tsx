
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { LayoutGroup } from "motion/react";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Northrop Management | Founder Portfolio",
  description:
    "Leadership, financial intelligence, and institutional vision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={geist.className}>
        <LayoutGroup id="portfolio-navigation">
          <Navbar />
          {children}
        </LayoutGroup>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Sarabun, Orbitron } from "next/font/google";
import "./globals.css";

const sarabun = Sarabun({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["thai", "latin"],
  variable: "--font-sarabun",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Drone Show Randomizer & Scoring Systems",
  description: "ระบบสุ่มโจทย์และคำนวณคะแนนการแข่งขันออกแบบแผนการบินโดรนแปรอักษร",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${sarabun.variable} ${orbitron.variable}`}>
      <body style={{ fontFamily: "var(--font-sarabun), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

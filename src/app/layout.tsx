import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aryan Dive | ECE & Full-Stack Systems Engineer",
  description:
    "Electronics & Computer Engineering undergrad and Full-Stack & Agentic AI Engineer. Bridging embedded firmware, Next.js, PostgreSQL, and WebGL systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-clip bg-black`}
    >
      <body className="min-h-full flex flex-col bg-black text-white overflow-x-clip">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

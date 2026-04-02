import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NEXORA | The Global Services Nexus — Anything You Need. We Make It Happen.",
  description:
    "From loans, property, vehicles, gold, agriculture, business, and digital services — everything legal, one platform. NEXORA — The Global Services Nexus.",
  keywords: [
    "NEXORA",
    "Services Nexus",
    "Agriculture",
    "Loans",
    "Property",
    "Insurance",
    "Business Services",
    "Digital Services",
  ],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "NEXORA — The Global Services Nexus",
    description: "Anything You Need. We Make It Happen.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
        style={{ background: "#07070d", color: "#e8e8f0" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

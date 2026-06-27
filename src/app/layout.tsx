import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { company } from "@/data/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${company.fullName} | IT Staff Augmentation, AI & Development`,
    template: `%s | ${company.name}`,
  },
  description:
    "Scale your engineering team, build production AI & LLM solutions, and ship custom software. Wxit delivers IT staff augmentation, AI integration, and development services.",
  keywords: [
    "IT staff augmentation",
    "AI solutions",
    "LLM integration",
    "software development",
    "hire developers",
    "RAG",
    "AI agents",
    "Wxit",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full scroll-smooth`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

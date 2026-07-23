import type { Metadata } from "next";
import { company, siteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${company.fullName}. Phone: ${company.phone}, Email: ${company.email}. Free consultation for web, mobile, AI & staff augmentation.`,
  alternates: { canonical: `${siteUrl}/contact` },
  openGraph: {
    title: `Contact ${company.name}`,
    description: "Book a free consultation — we respond within 24 hours.",
    url: `${siteUrl}/contact`,
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";
import { company } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${company.fullName}. Phone: ${company.phone}, Email: ${company.email}. Free consultancy for IT staff augmentation, AI & development services.`,
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

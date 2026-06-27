import type { Metadata } from "next";
import { company } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${company.fullName} for a free consultancy on your next project.`,
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

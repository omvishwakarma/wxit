import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { company, siteUrl } from "@/data/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} | Web, Mobile & AI Development Company`,
    template: `%s | ${company.name}`,
  },
  description:
    "Build scalable web, mobile & AI solutions with WXIT. 11+ years experience, 200+ projects. Book a free consultation — response within 24 hours.",
  keywords: [
    "software development company",
    "web development company",
    "mobile app development",
    "Next.js development",
    "React development",
    "IT staff augmentation",
    "AI solutions",
    "hire developers",
    "WXIT",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: company.fullName,
    title: `${company.name} | Web, Mobile & AI Development Company`,
    description:
      "Trusted development partner for startups & enterprises. React, Next.js, Node.js, Python, Flutter.",
    images: [
      {
        url: company.logo,
        width: 1024,
        height: 212,
        alt: `${company.name} Consultant Services`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} | Web, Mobile & AI Development Company`,
    description:
      "Build scalable web, mobile & AI solutions. Book a free consultation.",
    images: [company.logo],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: company.logo,
    apple: company.logo,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: company.fullName,
      alternateName: company.name,
      url: siteUrl,
      logo: `${siteUrl}/images/wxit-logo.jpg`,
      image: `${siteUrl}/images/wxit-logo.jpg`,
      email: company.email,
      telephone: "+918527707674",
      address: {
        "@type": "PostalAddress",
        streetAddress: "3A-35 NIT Faridabad",
        addressLocality: "Faridabad",
        addressRegion: "Haryana",
        postalCode: "121001",
        addressCountry: "IN",
      },
      sameAs: [company.whatsapp],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#localbusiness`,
      name: company.fullName,
      image: `${siteUrl}/images/wxit-logo.jpg`,
      url: siteUrl,
      telephone: "+918527707674",
      email: company.email,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "3A-35 NIT Faridabad",
        addressLocality: "Faridabad",
        addressRegion: "Haryana",
        postalCode: "121001",
        addressCountry: "IN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#service`,
      serviceType: "Software Development",
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: ["US", "GB", "CA", "AE", "IN"],
      description:
        "Web development, mobile app development, AI solutions, and IT staff augmentation.",
    },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

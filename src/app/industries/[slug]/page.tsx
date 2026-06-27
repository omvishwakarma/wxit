import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const industries: Record<string, { title: string; emoji: string; description: string }> = {
  "cyber-security": {
    title: "Cyber Security",
    emoji: "🛡️",
    description: "Secure applications and infrastructure to protect your business from evolving threats.",
  },
  healthcare: {
    title: "Healthcare",
    emoji: "⚕️",
    description: "HIPAA-compliant health tech solutions including telemedicine, patient portals, and EHR integrations.",
  },
  education: {
    title: "Education",
    emoji: "🏫",
    description: "Learning management systems, e-learning platforms, and educational mobile apps.",
  },
  "real-estate": {
    title: "Real Estate",
    emoji: "🏠",
    description: "Property listing platforms, CRM systems, and virtual tour solutions for real estate businesses.",
  },
  gaming: {
    title: "Gaming",
    emoji: "🎮",
    description: "Engaging mobile and web games with multiplayer support, in-app purchases, and analytics.",
  },
  "food-ordering": {
    title: "Food Ordering",
    emoji: "🥘",
    description: "Restaurant apps, delivery platforms, and POS integrations for the food industry.",
  },
  social: {
    title: "Social",
    emoji: "📱",
    description: "Social networking apps, community platforms, and content sharing solutions.",
  },
  media: {
    title: "Media & Entertainment",
    emoji: "📰",
    description: "Streaming platforms, content management systems, and media distribution apps.",
  },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries[slug];
  if (!industry) return { title: "Industry Not Found" };
  return { title: `${industry.title} Solutions`, description: industry.description };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = industries[slug];

  if (!industry) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Industry not found</h1>
        <Link href="/" className="mt-4 inline-block text-primary">
          Go home
        </Link>
      </div>
    );
  }

  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-5xl">{industry.emoji}</span>
          <SectionHeading
            eyebrow="Industries"
            title={`${industry.title} Solutions`}
            description={industry.description}
            className="mt-4"
          />
          <div className="mt-8">
            <Button href="/contact">Discuss Your Project</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(industries).map((slug) => ({ slug }));
}

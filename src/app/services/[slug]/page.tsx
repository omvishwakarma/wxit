import type { Metadata } from "next";
import { ArrowRight, CheckCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const serviceDetails: Record<
  string,
  { title: string; description: string; features: string[] }
> = {
  "web-apps": {
    title: "Web Application Development",
    description:
      "We build scalable, responsive web applications using modern frameworks like React, Next.js, and Node.js. From MVPs to enterprise platforms.",
    features: [
      "Full-stack development",
      "Responsive web design",
      "API integration",
      "Cloud deployment",
      "Performance optimization",
    ],
  },
  "mobile-apps": {
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications for iOS and Android. Feature-rich, user-friendly apps that drive engagement.",
    features: [
      "iOS & Android development",
      "Cross-platform solutions",
      "UI/UX design",
      "App store submission",
      "Push notifications",
    ],
  },
  "staff-augmentation": {
    title: "IT Staff Augmentation",
    description:
      "Scale your engineering team on demand with pre-vetted developers, AI engineers, and DevOps specialists embedded in your workflow within 48 hours.",
    features: [
      "Full-stack, mobile & AI engineers",
      "Flexible monthly contracts",
      "Timezone-aligned teams",
      "Seamless tool & process integration",
      "Scale up or down on demand",
    ],
  },
  devops: {
    title: "Cloud & DevOps",
    description:
      "AWS, Azure, and GCP infrastructure with CI/CD pipelines, container orchestration, and 24/7 monitoring.",
    features: [
      "Cloud architecture design",
      "CI/CD pipeline setup",
      "Kubernetes & Docker",
      "Infrastructure as Code",
      "Monitoring & alerting",
    ],
  },
  "custom-software": {
    title: "Custom Software Development",
    description:
      "Bespoke software, APIs, and integrations tailored to your business logic and workflows.",
    features: [
      "Custom API development",
      "System integrations",
      "Legacy modernization",
      "Microservices architecture",
      "Database design",
    ],
  },
  ai: {
    title: "AI & LLM Solutions",
    description:
      "Production-ready AI systems — LLM integrations, RAG pipelines, AI agents, and intelligent automation that delivers measurable business outcomes.",
    features: [
      "LLM integration (GPT-4, Claude, Gemini)",
      "RAG & knowledge base systems",
      "AI agents & copilots",
      "Fine-tuning & custom models",
      "MCP & API orchestration",
    ],
  },
  "digital-marketing": {
    title: "Digital Marketing",
    description:
      "Result-driven digital marketing strategies to grow your online presence, generate leads, and increase conversions.",
    features: [
      "SEO & SEM",
      "Social media marketing",
      "Content strategy",
      "Email campaigns",
      "Analytics & reporting",
    ],
  },
  android: {
    title: "Android Development",
    description:
      "Cutting-edge Android applications with modern design, reliable performance, and all the features your users need.",
    features: [
      "Kotlin & Java development",
      "Material Design UI",
      "Google Play deployment",
      "Performance tuning",
      "Offline capabilities",
    ],
  },
  ios: {
    title: "iPhone App Development",
    description:
      "Premium iOS applications built with Swift and SwiftUI, optimized for the Apple ecosystem.",
    features: [
      "Swift & SwiftUI",
      "Apple Human Interface Guidelines",
      "App Store optimization",
      "iCloud integration",
      "Apple Watch support",
    ],
  },
  flutter: {
    title: "Flutter App Development",
    description:
      "Beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.",
    features: [
      "Single codebase",
      "Hot reload development",
      "Custom widgets",
      "Firebase integration",
      "Cross-platform deployment",
    ],
  },
  wordpress: {
    title: "WordPress Development",
    description:
      "Custom WordPress themes, plugins, and full website solutions with expert PHP development.",
    features: [
      "Custom themes",
      "Plugin development",
      "WooCommerce integration",
      "Performance optimization",
      "Security hardening",
    ],
  },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceDetails[slug];
  if (!service) return { title: "Service Not Found" };
  return { title: service.title, description: service.description };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = serviceDetails[slug];

  if (!service) {
    notFound();
  }

  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title={service.title}
          description={service.description}
        />

        <div className="mx-auto mt-16 max-w-2xl">
          <h2 className="text-xl font-bold">What we deliver</h2>
          <ul className="mt-6 space-y-4">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <CheckCircle size={20} className="shrink-0 text-primary" />
                <span className="text-muted">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Button href="/contact">
              Get Free Consultancy
              <ArrowRight size={16} />
            </Button>
            <Button href="/services" variant="outline">
              All Services
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(serviceDetails).map((slug) => ({ slug }));
}

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ChartNoAxesCombined,
  FileText,
  Mail,
  MapPin,
  Megaphone,
  Search,
  Share2,
  Sparkles,
  Target,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import { digitalMarketingServices } from "@/data/digital-marketing";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  megaphone: Megaphone,
  search: Search,
  target: Target,
  share: Share2,
  file: FileText,
  mail: Mail,
  sparkles: Sparkles,
  chart: ChartNoAxesCombined,
  activity: Activity,
  video: Video,
  users: Users,
  map: MapPin,
};

export function DigitalMarketingSection() {
  return (
    <section id="digital-marketing" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Digital Marketing"
          title="Every growth channel. One team."
          description="SEO, ads, social, content, email, branding, video, influencers, and CRO — visible, measurable, and built to generate leads."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {digitalMarketingServices.map((service) => {
            const Icon = iconMap[service.icon] ?? Megaphone;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="card-hover group flex flex-col rounded-2xl border border-border bg-surface p-5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon size={20} />
                </div>
                <h3 className="font-bold text-foreground group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  height?: number;
  priority?: boolean;
};

export function Logo({ className, height = 36, priority = false }: LogoProps) {
  const width = Math.round((height * 1024) / 212);

  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${company.name} — home`}
    >
      <Image
        src={company.logo}
        alt={`${company.name} Consultant Services`}
        width={width}
        height={height}
        className="object-contain object-left"
        style={{ height, width: "auto" }}
        priority={priority}
      />
    </Link>
  );
}

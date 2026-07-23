import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Image height in pixels (width scales from logo aspect ~1024×212) */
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
        src="/images/wxit-logo.jpg"
        alt={`${company.name} Consultant Services`}
        width={width}
        height={height}
        className="h-auto w-auto max-h-9 object-contain object-left sm:max-h-10"
        style={{ height, width: "auto" }}
        priority={priority}
      />
    </Link>
  );
}

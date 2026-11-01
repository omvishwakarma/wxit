import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
};

const variants = {
  primary:
    "bg-primary text-white shadow-[0_8px_20px_rgba(230,69,15,0.25)] hover:bg-primary-hover hover:shadow-[0_10px_24px_rgba(230,69,15,0.3)]",
  secondary:
    "bg-ink text-white hover:bg-ink/90 shadow-sm hover:shadow-md",
  outline:
    "border border-border bg-white text-foreground hover:border-primary/40 hover:bg-primary-light",
  ghost: "text-foreground hover:bg-surface-muted",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 cursor-pointer",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

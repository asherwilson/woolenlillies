import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "card";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
}

/**
 * The single source of truth for every CTA on the site, so the hero buttons,
 * the section CTAs and the card buttons all come out the same size.
 */
const baseStyles =
  "inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-center transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#665F57] sm:px-8 sm:py-4 md:px-14";

const variants: Record<Variant, string> = {
  primary: "bg-[#A8B89A] text-[#F4EFE8]",
  secondary: "bg-[#665F57] text-[#F4EFE8]",
  card: "bg-[#8B987F] text-[#F4EFE8]",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}

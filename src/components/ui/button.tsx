import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "danger";
export type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-forest text-ivory hover:bg-[#223b33] active:bg-[#13211c] border-transparent",
  secondary: "bg-transparent text-forest border-forest hover:bg-forest/5 active:bg-forest/10",
  tertiary:
    "bg-transparent text-forest border-transparent hover:bg-forest/5 active:bg-forest/10 px-0",
  danger: "bg-danger text-white hover:bg-[#8d3a33] active:bg-[#752f29] border-transparent",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-4 py-2 text-sm",
  lg: "min-h-12 px-5 py-3 text-sm sm:text-base",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = CommonProps & {
  href: string;
  onClick?: () => void;
  "aria-label"?: string;
};

export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "lg", className, children, ...rest } = props;
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border font-semibold transition-colors duration-200 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, onClick, "aria-label": ariaLabel } = rest;
    return (
      <Link href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "danger";
export type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-ivory border-forest hover:bg-[#223b33] active:bg-[#13211c] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]",
  secondary:
    "bg-transparent text-forest border-forest/35 hover:border-forest hover:bg-forest/[0.03] active:bg-forest/[0.06]",
  tertiary:
    "bg-transparent text-forest border-transparent hover:text-copper active:text-copper px-0 justify-start",
  danger: "bg-danger text-white border-danger hover:bg-[#8d3a33] active:bg-[#752f29]",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5 text-[13px]",
  lg: "min-h-12 px-6 py-3 text-[13px] sm:text-sm",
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
  target?: string;
  rel?: string;
};

export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "lg", className, children, ...rest } = props;
  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-sm)] border font-semibold tracking-[0.01em] transition-all duration-200 ease-out focus-visible:ring-2 focus-visible:ring-forest/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, onClick, "aria-label": ariaLabel, target, rel } = rest;
    return (
      <Link
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        target={target}
        rel={rel}
      >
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

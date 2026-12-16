"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { discountPercent, formatINR } from "@/lib/format";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl min-w-0 px-4 sm:px-8 lg:px-10 ${className ?? ""}`}>
      {children}
    </div>
  );
}

type ButtonVariant = "primary" | "secondary" | "lime" | "ghost" | "dark";
type ButtonSize = "sm" | "md" | "lg";

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition duration-300 disabled:cursor-not-allowed disabled:opacity-50";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-white shadow-button hover:-translate-y-0.5 hover:bg-forest-light",
  secondary:
    "border border-champagne bg-transparent text-forest hover:border-forest-light hover:bg-soft-gold/30",
  lime: "bg-champagne text-forest hover:-translate-y-0.5 hover:bg-soft-gold",
  ghost: "text-forest hover:bg-sage/60",
  dark: "bg-forest text-ivory hover:-translate-y-0.5 hover:bg-forest-light",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-[11px] uppercase tracking-[0.12em]",
  md: "px-6 py-3.5 text-[11px] uppercase tracking-[0.14em]",
  lg: "px-7 py-4 text-[11px] uppercase tracking-[0.16em] sm:text-xs",
};

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
} & Omit<ComponentProps<"button">, "className" | "children" | "onClick">;

export function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const classes = `${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]} ${className ?? ""}`;
  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-organic sm:text-[11px] ${
        tone === "light" ? "text-champagne" : "text-moss"
      } ${className ?? ""}`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-6 ${tone === "light" ? "bg-champagne/60" : "bg-moss/40"}`}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className ?? ""}`}
    >
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <Reveal variant="line" delay={0.05}>
        <h2
          className={`mt-4 font-display text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.04] tracking-geometric text-balance ${
            tone === "light" ? "text-white" : "text-forest"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <p
          className={`mt-4 font-sans text-[15px] leading-botanic ${
            tone === "light" ? "text-sage" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Stars({
  rating = 0,
  size = 14,
  className,
}: {
  rating?: number;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 ${className ?? ""}`}
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = rating >= index + 0.5;
        return (
          <Star
            key={index}
            width={size}
            height={size}
            strokeWidth={1.6}
            className={filled ? "fill-amber text-amber" : "fill-transparent text-sand"}
            aria-hidden="true"
          />
        );
      })}
    </span>
  );
}

export function Price({
  price,
  compareAtPrice,
  size = "md",
  className,
}: {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const percent = discountPercent(price, compareAtPrice);
  const priceClass =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-sm" : "text-base";
  const compareClass = size === "lg" ? "text-base" : "text-xs";
  return (
    <span className={`flex flex-wrap items-baseline gap-2 ${className ?? ""}`}>
      <span className={`font-sans font-bold text-forest ${priceClass}`}>
        {formatINR(price)}
      </span>
      {percent ? (
        <>
          <span className={`text-muted line-through ${compareClass}`}>
            {formatINR(compareAtPrice!)}
          </span>
          <span className="rounded-full bg-sage px-2 py-0.5 text-[10px] font-bold text-forest">
            {percent}% off
          </span>
        </>
      ) : null}
    </span>
  );
}

export function DemoNote({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`rounded-xl border border-dashed border-sand bg-sand/30 px-3 py-2 text-[11px] leading-relaxed text-muted ${className ?? ""}`}
    >
      {children}
    </p>
  );
}

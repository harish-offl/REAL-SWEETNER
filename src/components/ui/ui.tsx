import Link from "next/link";
import { Star } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { discountPercent, formatINR } from "@/lib/format";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className ?? ""}`}>
      {children}
    </div>
  );
}

type ButtonVariant = "primary" | "secondary" | "lime" | "ghost" | "dark";
type ButtonSize = "sm" | "md" | "lg";

const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition duration-300 disabled:cursor-not-allowed disabled:opacity-50";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-white shadow-button hover:-translate-y-0.5 hover:bg-forest-dark",
  secondary:
    "border border-forest/20 bg-transparent text-forest hover:border-forest/40 hover:bg-forest/5",
  lime: "bg-lime text-forest hover:-translate-y-0.5 hover:bg-lime-soft",
  ghost: "text-forest hover:bg-forest/5",
  dark: "bg-forest-dark text-cream hover:-translate-y-0.5 hover:bg-forest",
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
      className={`inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.26em] sm:text-[11px] ${
        tone === "light" ? "text-lime-soft" : "text-moss"
      } ${className ?? ""}`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-6 ${tone === "light" ? "bg-lime/60" : "bg-moss/50"}`}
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
      <h2
        className={`mt-4 font-display text-[clamp(1.9rem,3.6vw,3.15rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-balance ${
          tone === "light" ? "text-cream" : "text-forest"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-[15px] leading-7 ${
            tone === "light" ? "text-cream/70" : "text-muted"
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
      <span className={`font-display font-semibold text-forest ${priceClass}`}>
        {formatINR(price)}
      </span>
      {percent ? (
        <>
          <span className={`text-muted line-through ${compareClass}`}>
            {formatINR(compareAtPrice!)}
          </span>
          <span className="rounded-full bg-lime/60 px-2 py-0.5 text-[10px] font-bold text-forest">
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

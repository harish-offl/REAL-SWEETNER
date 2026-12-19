import Image from "next/image";
import type { CSSProperties } from "react";
import type { Product } from "@/lib/types";

function PackLabel({ product }: { product: Product }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-1 px-2 text-center">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-4">
        <path
          d="M25.2 6.8C15.6 6.8 9 11.4 8.2 23.8c9.6 0 16.2-4.6 17-17Z"
          fill="currentColor"
        />
      </svg>
      <span className="text-[5.5px] font-bold uppercase tracking-[0.28em] opacity-70">
        Real Sweetener
      </span>
      <span className="font-display text-[11px] font-semibold leading-tight">
        {product.shortName}
      </span>
      <span className="text-[5.5px] font-bold uppercase tracking-[0.2em] opacity-60">
        Everyday Sweetener
      </span>
      <span className="mt-0.5 rounded-full bg-black/15 px-2 py-0.5 text-[5.5px] font-bold uppercase tracking-[0.14em]">
        {product.weight}
      </span>
    </div>
  );
}

function Bottle({ product, style }: { product: Product; style: CSSProperties }) {
  return (
    <div className="flex flex-col items-center drop-shadow-[0_24px_30px_rgba(14,42,28,0.28)]">
      <div
        className="h-2.5 w-9 rounded-t-[3px]"
        style={{ background: "linear-gradient(90deg,#2a2a2a,#0c0c0c,#3a3a3a)" }}
      />
      <div
        className="h-3 w-8"
        style={{ background: "linear-gradient(90deg,#1c1c1c,#0a0a0a,#2c2c2c)" }}
      />
      <div
        className="relative h-36 w-[4.6rem] overflow-hidden rounded-[10px]"
        style={style}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-2 left-2 w-1.5 rounded-full bg-white/25 blur-[1px]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/25 to-transparent"
        />
        <div className="absolute inset-x-2 bottom-6 top-7 rounded-[5px] bg-cream/95 text-forest shadow-inner">
          <PackLabel product={product} />
        </div>
      </div>
    </div>
  );
}

function Pouch({ product, style }: { product: Product; style: CSSProperties }) {
  return (
    <div className="flex flex-col items-center drop-shadow-[0_24px_30px_rgba(14,42,28,0.25)]">
      <div className="h-2 w-20 rounded-full bg-black/20" />
      <div
        className="relative h-40 w-[6.4rem] overflow-hidden rounded-[7px_7px_16px_16px]"
        style={style}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-1.5 top-1.5 h-1 rounded-full bg-white/25"
        />
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-white/20 to-transparent"
        />
        <span
          aria-hidden="true"
          className="absolute inset-y-0 right-2 w-px bg-white/10"
        />
        <div className="absolute inset-x-2.5 inset-y-6 rounded-[4px] bg-cream/95 text-forest shadow-inner">
          <PackLabel product={product} />
        </div>
      </div>
    </div>
  );
}

function Jar({ product, style }: { product: Product; style: CSSProperties }) {
  return (
    <div className="flex flex-col items-center drop-shadow-[0_24px_30px_rgba(14,42,28,0.25)]">
      <div className="h-3.5 w-[5.4rem] rounded-t-lg bg-[linear-gradient(90deg,#cfc6ad,#f1ebdb,#c9bfa6)]" />
      <div
        className="relative h-32 w-[6.2rem] overflow-hidden rounded-[9px_9px_14px_14px]"
        style={style}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-2 w-1.5 bg-gradient-to-b from-white/30 to-white/5"
        />
        <div className="absolute inset-x-2.5 inset-y-5 rounded-[4px] bg-cream/95 text-forest shadow-inner">
          <PackLabel product={product} />
        </div>
      </div>
    </div>
  );
}

function Box({ product, style }: { product: Product; style: CSSProperties }) {
  return (
    <div className="relative flex items-center justify-center drop-shadow-[0_24px_30px_rgba(14,42,28,0.25)]">
      <div
        className="relative flex h-36 w-[7.4rem] items-center justify-center overflow-hidden rounded-[6px]"
        style={style}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-white/15"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-3 bg-black/15"
        />
        <div className="relative z-10 h-24 w-[4.6rem] rounded-[3px] bg-cream/95 p-1 text-forest shadow-inner">
          <PackLabel product={product} />
        </div>
      </div>
    </div>
  );
}

export function ProductVisual({
  product,
  className,
  scale = 1,
  background,
  fit = "cover",
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  product: Product;
  className?: string;
  scale?: number;
  background?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  sizes?: string;
}) {
  if (product.image) {
    return (
      <div
        className={`relative overflow-hidden ${className ?? ""}`}
        style={{ backgroundColor: background ?? product.accentSoft }}
      >
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          priority={priority}
          sizes={sizes}
          className={
            fit === "contain"
              ? "object-contain"
              : "object-cover object-[center_66%]"
          }
        />
      </div>
    );
  }

  const packStyle: CSSProperties = {
    background: `linear-gradient(140deg, ${product.accent} 0%, color-mix(in srgb, ${product.accent} 76%, #ffffff) 45%, ${product.accent} 100%)`,
  };

  return (
    <div
      className={`relative isolate flex items-center justify-center overflow-hidden ${className ?? ""}`}
      style={{ backgroundColor: background ?? product.accentSoft }}
      aria-hidden="true"
    >
      <div
        className="absolute -right-10 -top-10 size-40 rounded-full opacity-60 blur-2xl"
        style={{ backgroundColor: product.accent }}
      />
      <div
        className="absolute -bottom-12 -left-8 size-40 rounded-full opacity-40 blur-2xl"
        style={{ backgroundColor: product.accent }}
      />
      <div className="leaf-grid absolute inset-0 opacity-30" />
      <div
        className="relative z-10"
        style={{ transform: `translateY(0.25rem) scale(var(--pv-scale, ${scale}))` }}
      >
        {product.shape === "bottle" ? (
          <Bottle product={product} style={packStyle} />
        ) : product.shape === "pouch" ? (
          <Pouch product={product} style={packStyle} />
        ) : product.shape === "jar" ? (
          <Jar product={product} style={packStyle} />
        ) : (
          <Box product={product} style={packStyle} />
        )}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="absolute bottom-3 right-3 size-7 text-current opacity-40"
        style={{ color: product.accent }}
      >
        <path
          d="M38 10C22 10 12 18 10 40c16 0 26-8 28-30Z"
          fill="currentColor"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}


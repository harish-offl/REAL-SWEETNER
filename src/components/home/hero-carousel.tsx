"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button, Container, Stars } from "@/components/ui/ui";
import { getProductBySlug } from "@/lib/data/products";
import { formatINR } from "@/lib/format";

const slides = [
  {
    id: "feel-right",
    eyebrow: "A new kind of sweetness",
    line1: "Sweetness",
    line2: "That Feels Right.",
    description:
      "Naturally sweet monk fruit — zero added sugar, no bitter aftertaste, crafted in small batches for your cup, your kitchen, and your everyday routine.",
    primary: { label: "Shop Now", href: "/shop" },
    secondary: { label: "Discover Our Story", href: "/about" },
    productSlug: "monk-fruit-drops",
    accent: "#173D2B",
    soft: "#DDE7D8",
    pill: "Monk Fruit Drops",
    note: "Drop-by-drop control",
  },
  {
    id: "rethink-sweet",
    eyebrow: "Everyday, reimagined",
    line1: "Rethink Sweet.",
    line2: "Live Better.",
    description:
      "Bring a thoughtful sweetness to your everyday moments with formats designed for real kitchens and real routines.",
    primary: { label: "Explore Products", href: "/shop" },
    secondary: { label: "Browse Recipes", href: "/recipes" },
    productSlug: "monk-fruit-sweetener-powder",
    accent: "#2E6B45",
    soft: "#DDE7D8",
    pill: "Spoonable Powder",
    note: "Made for baking",
  },
  {
    id: "nature-inspired",
    eyebrow: "Crafted with intention",
    line1: "Nature-Inspired.",
    line2: "Everyday Ready.",
    description:
      "Meet the sweetness designed for your modern lifestyle — clean formats, honest information and effortless daily use.",
    primary: { label: "Learn More", href: "/quality" },
    secondary: { label: "Our Story", href: "/about" },
    productSlug: "everyday-sweetener-sachets",
    accent: "#A8C94A",
    soft: "#E7D5A6",
    pill: "Everyday Sachets",
    note: "Take it anywhere",
  },
] as const;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const slide = slides[index];
  const product = useMemo(() => getProductBySlug(slide.productSlug), [slide.productSlug]);

  useEffect(() => {
    if (reduceMotion || paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reduceMotion, paused]);

  return (
    <section
      className="relative isolate overflow-hidden bg-cream"
      aria-label="Featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="absolute -right-40 -top-28 size-[42rem] rounded-full blur-[2px]"
          style={{
            background: `radial-gradient(circle at center, ${slide.soft} 0%, transparent 68%)`,
          }}
        />
        <div className="leaf-grid absolute inset-y-0 right-0 hidden w-[54%] opacity-60 [mask-image:radial-gradient(ellipse_at_60%_40%,black_8%,transparent_72%)] lg:block" />
        <div className="absolute -left-24 bottom-0 size-80 rounded-full bg-[radial-gradient(circle_at_center,#E7D5A6_0%,transparent_70%)]" />
      </div>

      <Container className="flex flex-col items-center justify-center gap-10 pb-12 pt-8 sm:pb-16 sm:pt-10 lg:min-h-[calc(100svh-174px)] lg:py-10">
        <div className="relative z-10 max-w-xl mx-auto text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.id}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-forest-light sm:text-[11px]">
                <span aria-hidden="true" className="h-px w-7 bg-champagne/60" />
                {slide.eyebrow}
              </p>
              <h1 className="mt-5 max-w-[700px] font-display text-[clamp(2.35rem,5.5vw,4.5rem)] leading-[0.95] tracking-[-0.03em] text-forest text-balance">
                {slide.line1}
                <span className="relative mt-1 block w-fit">
                  {slide.line2}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-2.5 w-full text-champagne sm:-bottom-3 sm:h-3"
                    fill="none"
                  >
                    <path
                      d="M2 9C50 3 130 2 218 6"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
                {slide.description}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
                <Button href={slide.primary.href} size="lg">
                  {slide.primary.label}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Button>
                <Button href={slide.secondary.href} variant="secondary" size="lg">
                  {slide.secondary.label}
                </Button>
              </div>
              {product ? (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-semibold text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Leaf className="size-3.5 text-moss" aria-hidden="true" />
                    {slide.note}
                  </span>
                  {product.rating ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Stars rating={product.rating} size={12} />
                      {product.rating.toFixed(1)} · {product.reviewCount} reviews
                    </span>
                  ) : null}
                  <span className="font-bold text-forest">{formatINR(product.price)}</span>
                </div>
              ) : null}
              <p className="mt-3 text-[10px] font-semibold tracking-[0.03em] text-muted">
                ★★★★★ Loved by 4,800+ homes · Free shipping · Easy returns within 7 days
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}

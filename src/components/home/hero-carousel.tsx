import Image from "next/image";
import { ArrowRight, Droplets } from "lucide-react";
import { Button, Container } from "@/components/ui/ui";
import { getProductBySlug } from "@/lib/data/products";
import { formatINR } from "@/lib/format";
import { siteConfig } from "@/config/site";

const slides = [
  {
    id: "drops",
    eyebrow: "Sweetener drops",
    line1: "A little drop,",
    line2: "A Little Sweetness.",
    description:
      "A pocket-sized liquid sweetener for tea, coffee and cold drinks. Add a few drops, stir and adjust to taste.",
    primary: { label: "Shop Now", href: "/shop" },
    secondary: { label: "Discover Our Story", href: "/about" },
    productSlug: "sweetener-drops",
    accent: "#173D2B",
    soft: "#DDE7D8",
    pill: "Sweetener Drops",
    note: "Drop-by-drop format",
  },
  {
    id: "powder",
    eyebrow: "Spoonable powder",
    line1: "Made for the",
    line2: "Everyday Kitchen.",
    description:
      "A spoonable powder for baking, breakfast bowls and recipes. Measure, stir or blend and adjust to taste.",
    primary: { label: "Explore Products", href: "/shop" },
    secondary: { label: "Browse Recipes", href: "/recipes" },
    productSlug: "sweetener-powder",
    accent: "#2E6B45",
    soft: "#DDE7D8",
    pill: "Spoonable Powder",
    note: "Spoonable format",
  },
] as const;

export function HeroCarousel() {
  const slide = slides[0];
  const product = getProductBySlug(slide.productSlug);

  return (
    <section
      className="relative isolate overflow-hidden bg-cream"
      aria-label="Featured collections"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/monk-fruit-drops-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-top lg:block"
        />
        <Image
          src="/images/monk-fruit-drops-hero-mobile.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center lg:hidden"
        />
      </div>

      <Container className="relative z-10 flex min-h-[calc(100svh-104px)] flex-col items-center justify-start gap-8 pb-10 pt-5 sm:gap-10 sm:pb-14 sm:pt-8 lg:min-h-[calc(100svh-120px)] lg:items-start lg:justify-center lg:py-12">
        <div className="relative z-10 w-full max-w-[22rem] text-center lg:hidden">
          <p className="flex items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-forest-light sm:text-[11px]">
            <span aria-hidden="true" className="h-px w-5 bg-champagne/70" />
            {slide.pill}
            <span aria-hidden="true" className="h-px w-5 bg-champagne/70" />
          </p>
          <h1 className="mt-2 font-display text-[29px] font-bold leading-[1.02] tracking-[-0.03em] text-forest text-balance sm:text-[36px]">
            <span className="block">{slide.line1}</span>
            <span className="relative mt-1 block w-fit whitespace-nowrap mx-auto">
              {slide.line2}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-2 w-full text-champagne"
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
          <p className="mx-auto mt-4 max-w-[20rem] text-[12px] leading-[1.45] text-muted sm:text-[14px]">
            {slide.description}
          </p>
          <div className="mt-4 flex gap-2">
            <Button href={slide.primary.href} size="sm" className="flex-1 px-3 sm:px-5">
              {slide.primary.label}
              <ArrowRight className="size-3" aria-hidden="true" />
            </Button>
            <Button
              href={slide.secondary.href}
              variant="secondary"
              size="sm"
              className="flex-1 px-3 sm:px-5"
            >
              {slide.secondary.label}
            </Button>
          </div>
        </div>

        <div className="hidden max-w-[760px] text-center lg:relative lg:mx-0 lg:block lg:w-[58%] lg:text-left">
          <div>
              <p className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-forest-light sm:text-xs lg:justify-start">
                <span aria-hidden="true" className="h-px w-6 bg-champagne/60 sm:w-7" />
                {slide.eyebrow}
              </p>
              <h1 className="mx-auto mt-5 max-w-[700px] font-display text-hero font-bold text-forest text-balance lg:mx-0">
                <span className="block">{slide.line1}</span>
                <span className="relative mx-auto mt-1 block w-fit whitespace-nowrap font-bold text-[0.82em] lg:mx-0">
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
              <p className="mx-auto mt-6 max-w-lg text-lead text-muted lg:mx-0">
                {slide.description}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
                <Button href={slide.primary.href} size="lg" className="w-full sm:w-auto">
                  {slide.primary.label}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Button>
                <Button
                  href={slide.secondary.href}
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {slide.secondary.label}
                </Button>
              </div>
              {product ? (
                <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-muted lg:justify-start">
                  <span className="inline-flex items-center gap-1.5">
                    <Droplets className="size-3.5 text-moss" aria-hidden="true" />
                    {slide.note}
                  </span>
                  <span className="font-bold text-forest">{formatINR(product.price)}</span>
                </div>
              ) : null}
              <p className="mx-auto mt-3 max-w-sm text-xs font-semibold leading-5 tracking-[0.01em] text-muted lg:mx-0">
                Free shipping over {formatINR(siteConfig.shipping.freeThreshold)} · Easy
                returns within 7 days
              </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

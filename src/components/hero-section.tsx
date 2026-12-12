"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Clock3, Leaf } from "lucide-react";
import { MonkFruitCluster } from "@/components/monk-fruit";
import { ProductBottle } from "@/components/product-bottle";
import { StayConnectedButton } from "@/components/stay-connected";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

const values = ["Zero Sugar", "Natural Sweetness", "Monk Fruit Drops"];

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative isolate scroll-mt-24 overflow-hidden bg-cream"
      aria-labelledby="hero-heading"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-32 size-[38rem] rounded-full bg-[radial-gradient(circle_at_center,#E9F0DF_0%,rgba(233,240,223,0.4)_45%,transparent_70%)]" />
        <div className="leaf-grid absolute inset-y-0 right-0 hidden w-[58%] opacity-70 [mask-image:radial-gradient(ellipse_at_62%_42%,black_8%,transparent_70%)] lg:block" />
        <div className="absolute left-1/2 top-[5.5rem] h-px w-[86%] -translate-x-1/2 bg-gradient-to-r from-transparent via-line to-transparent" />
        <div className="absolute -left-24 bottom-0 size-80 rounded-full bg-[radial-gradient(circle_at_center,#F3F7EA_0%,transparent_70%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-5 pb-24 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-10 lg:pb-28 lg:pt-16 xl:gap-16">
        <motion.div
          className="relative z-10 max-w-2xl"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={containerVariants}
        >
          <motion.p
            data-reveal
            variants={itemVariants}
            className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.32em] text-forest sm:text-[11px]"
          >
            <span aria-hidden="true" className="h-px w-7 bg-forest/40" />
            Natural Sweetener Manufacturer
          </motion.p>

          <motion.h1
            id="hero-heading"
            data-reveal
            variants={itemVariants}
            className="mt-6 font-display text-[clamp(3rem,5.6vw,5.25rem)] font-semibold leading-[0.94] tracking-[-0.035em] text-forest text-balance"
          >
            Sweetness,
            <span className="relative mt-1 block w-fit">
              Naturally.
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-2.5 w-full text-lime sm:-bottom-2.5 sm:h-3"
                fill="none"
              >
                <path
                  d="M2 9C45 3 118 2 198 6"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="mt-5 block font-sans text-[clamp(1.1rem,2.1vw,1.5rem)] font-semibold leading-snug tracking-[-0.02em] text-muted">
              A New Experience Is Coming.
            </span>
          </motion.h1>

          <motion.p
            data-reveal
            variants={itemVariants}
            className="mt-6 max-w-xl text-[15px] leading-7 text-muted sm:text-base sm:leading-8"
          >
            Discover the future of natural sweetness with Real Sweetner. We are
            crafting a fresh digital experience to introduce our innovative
            zero-sugar sweetener products. Our official website is coming soon.
          </motion.p>

          <motion.div
            data-reveal
            variants={itemVariants}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#launch"
              className="group inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-forest px-5 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-button transition duration-300 hover:-translate-y-0.5 hover:bg-forest-dark sm:w-auto sm:px-7 sm:text-[11px] sm:tracking-[0.16em]"
            >
              <Clock3
                aria-hidden="true"
                className="size-4 text-lime transition-transform duration-300 group-hover:rotate-6"
                strokeWidth={2}
              />
              Our Website Is Coming Soon
            </a>
            <StayConnectedButton className="w-full sm:w-auto" />
          </motion.div>

          <motion.ul
            data-reveal
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {values.map((value) => (
              <li
                key={value}
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-lime ring-2 ring-forest/10"
                />
                {value}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          data-reveal
          className="relative z-10 mx-auto w-full max-w-[560px] lg:mx-0 lg:justify-self-end"
          initial={
            reduceMotion ? false : { opacity: 0, y: 30, scale: 0.985 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 rounded-[3rem] bg-gradient-to-br from-sage via-cream to-white"
          />
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-5 -z-10 size-28 rounded-full border border-forest/15 sm:-right-7 sm:-top-7 sm:size-36"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-8 -left-8 -z-10 hidden size-24 rounded-full border border-dashed border-forest/20 sm:block"
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-forest-dark shadow-soft ring-1 ring-forest/10 sm:rounded-[2.75rem]">
            <Image
              src="/images/botanical-stage.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 44vw, (min-width: 640px) 82vw, 92vw"
              className="object-cover object-[50%_45%] opacity-80"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-forest-dark/20 via-forest-dark/45 to-forest-dark/90"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(183,232,79,0.26),transparent_58%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-forest-dark/55 via-transparent to-forest-dark/45"
            />

            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 size-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 size-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-lime/15"
            />

            <div className="absolute inset-0 z-10 flex items-center justify-center p-6 pb-12">
              <ProductBottle className="h-[86%] w-auto drop-shadow-[0_35px_45px_rgba(0,0,0,0.45)]" />
            </div>

            <MonkFruitCluster className="absolute -right-3 bottom-4 z-20 w-[38%] max-w-[190px] drop-shadow-[0_18px_24px_rgba(0,0,0,0.35)] sm:bottom-7 sm:right-3" />

            <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur sm:left-6 sm:top-6">
              <Leaf
                aria-hidden="true"
                className="size-3.5 text-lime"
                strokeWidth={2}
              />
              Monk Fruit Drops
            </span>

            <span className="absolute right-4 top-4 z-20 rounded-full bg-lime px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-forest shadow-lg sm:right-6 sm:top-6">
              Zero Sugar
            </span>
          </div>

          <div className="absolute -bottom-6 left-4 z-20 max-w-[calc(100%-2rem)] rounded-2xl border border-white/70 bg-white/95 p-4 shadow-lift backdrop-blur-md sm:-bottom-7 sm:-left-6 sm:p-5 lg:-left-8">
            <div className="flex items-center gap-3.5">
              <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-sage text-forest">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-pulse-ring rounded-full border border-forest/20"
                />
                <Leaf
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={2}
                />
              </span>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted">
                  Our first product
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-forest">
                  Monk Fruit Drops
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                  Zero sugar. Natural sweetness.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

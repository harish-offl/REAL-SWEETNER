"use client";

import { motion, useReducedMotion } from "motion/react";
import { AnimatedTestimonials } from "@/components/ui/testimonials-with-marquee-utils/animated-testimonials";

export function TestimonialsMarquee({
  testimonials,
  speedSeconds = 68,
  label = "Customer testimonials",
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatedTestimonials
        testimonials={testimonials}
        speedSeconds={speedSeconds}
        label={label}
        className={className}
      />
    </motion.div>
  );
}

export default TestimonialsMarquee;

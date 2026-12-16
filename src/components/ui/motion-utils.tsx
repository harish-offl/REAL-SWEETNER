"use client";

import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "framer-motion";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const duration = {
  fast: 0.25,
  normal: 0.4,
  slow: 0.7,
  page: 0.45,
} as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

export const lineRevealVariants: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: { opacity: 1, y: 0 },
};

export const wordRevealVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1 },
};

export const hoverCardVariants: Variants = {
  rest: { y: 0, scale: 1 },
  hover: { y: -6, scale: 1.02 },
};

export const magneticButtonVariants: Variants = {
  rest: { x: 0, y: 0 },
  active: { scale: 0.96 },
};

export function useReduceMotion() {
  return useReducedMotion();
}

export function RevealPropsClass({
  children,
  className,
  delay = 0,
  amount = 0.2,
  variant = "reveal",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  variant?: "reveal" | "line" | "word" | "fade" | "scale";
}) {
  const reduceMotion = useReducedMotion();

  const variantsMap: Record<string, Variants> = {
    reveal: revealVariants,
    line: lineRevealVariants,
    word: wordRevealVariants,
    fade: fadeInVariants,
    scale: scaleVariants,
  };

  const variants = variantsMap[variant];

  return (
    <motion.div
      data-reveal
      className={className}
      variants={variants}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ duration: duration.slow, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function LineReveal({
  children,
  className,
  delay = 0,
}: {
  children: string | React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const lines = typeof children === "string" ? children.split("\n") : [children];

  return (
    <motion.div
      className={className}
      style={{ position: "relative", overflow: "hidden", display: "inline-block" }}
    >
      {lines.map((line, index) => (
        <motion.div
          key={index}
          className="block"
          variants={lineRevealVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: index * 0.08 + delay, ease: EASE }}
        >
          {line}
        </motion.div>
      ))}
    </motion.div>
  );
}

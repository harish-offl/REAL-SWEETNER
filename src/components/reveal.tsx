"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

const lineRevealVariants: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: { opacity: 1, y: 0 },
};

const wordRevealVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  variant?: "reveal" | "line" | "word" | "fade";
};

export function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.2,
  variant = "reveal",
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  const variantsMap: Record<string, Variants> = {
    reveal: revealVariants,
    line: lineRevealVariants,
    word: wordRevealVariants,
    fade: fadeVariants,
  };

  const variants = variantsMap[variant];

  if (variant === "line") {
    const lines = typeof children === "string" ? children.split("\n") : [children];
    return (
      <motion.div className={className} style={{ position: "relative", overflow: "hidden", display: "inline-block" }}>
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

  return (
    <motion.div
      data-reveal
      className={className}
      variants={variants}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

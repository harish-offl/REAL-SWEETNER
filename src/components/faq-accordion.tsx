"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import type { Faq } from "@/lib/types";

export function FaqAccordion({
  items,
  defaultOpen = 0,
}: {
  items: Faq[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const reduceMotion = useReducedMotion();

  if (items.length === 0) return null;

  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
      {items.map((faq, index) => {
        const isOpen = open === index;
        const triggerId = `faq-trigger-${faq.id}`;
        const panelId = `faq-panel-${faq.id}`;
        return (
          <div key={faq.id}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                id={triggerId}
                className="flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-cream/60 sm:px-6 sm:py-5"
              >
                <span className="font-display text-base text-forest sm:text-lg">
                  {faq.question}
                </span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition ${
                    isOpen ? "bg-forest text-champagne" : "bg-sage text-forest"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="size-4" aria-hidden="true" />
                  ) : (
                    <Plus className="size-4" aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="whitespace-pre-line px-5 pb-5 text-sm leading-7 text-muted sm:px-6 sm:pb-6">
                    {faq.answer ?? "An answer for this question has not been published yet."}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

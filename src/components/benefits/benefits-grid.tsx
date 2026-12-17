"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/ui/icon";
import { benefits } from "@/lib/data/content";

const details: Record<string, string> = {
  "Practical Formats":
    "Drops are designed for drinks, powder for recipes and baking, and sachets for the office drawer, handbag or travel kit.",
  "Made for Drinks":
    "Add a few drops to tea, coffee, lemonade, smoothies or other hot and cold drinks, then stir and adjust to taste.",
  "Made for the Kitchen":
    "Measure the powder with a spoon into breakfast bowls, batters, desserts and everyday recipes, adjusting to taste.",
  "Clear Product Information":
    "Ingredient, nutritional and manufacturing details are published per product only after they have been verified against pack documentation.",
  "Everyday Convenience":
    "Simple, tidy formats that sit on the counter, in a bag or in a drawer without asking you to change your routine.",
  "Support When You Need It":
    "Reach our team by email, phone or WhatsApp for help with product details, ingredients or an order.",
};

export function BenefitsGrid() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {benefits.map((benefit, index) => {
        const id = `benefit-${index}`;
        const isExpanded = expandedId === id;
        const detail = details[benefit.title] ?? benefit.description;

        return (
          <Reveal key={benefit.title} delay={Math.min(index * 0.05, 0.3)}>
            <article
              className={`group relative h-full overflow-hidden rounded-3xl border ${
                isExpanded
                  ? "border-champagne/70 bg-white shadow-card"
                  : "border-line bg-white hover:border-champagne/60"
              } p-6 transition-all duration-300 hover:shadow-card`}
              onClick={() => toggleExpand(id)}
            >
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-sage text-forest-light transition group-hover:bg-forest group-hover:text-champagne">
                  <Icon name={benefit.icon} className="size-6" />
                </span>
                <button
                  type="button"
                  aria-label={isExpanded ? "Show less" : "Show details"}
                  aria-expanded={isExpanded}
                  className="grid size-8 place-items-center rounded-full text-forest/60 hover:bg-forest/10"
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleExpand(id);
                  }}
                >
                  <Icon name={isExpanded ? "Minus" : "Plus"} className="size-4" />
                </button>
              </div>

              <h3 className="mt-6 font-display text-xl text-forest">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-charcoal/75">
                {benefit.description}
              </p>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isExpanded ? "mt-4 max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="border-t border-line pt-4">
                  <p className="text-sm leading-6 text-muted">{detail}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center text-xs font-semibold text-forest-light">
                <span className="flex items-center gap-1.5">
                  <Icon name="ChevronRight" className="size-3" />
                  {isExpanded ? "Show less" : "Show details"}
                </span>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

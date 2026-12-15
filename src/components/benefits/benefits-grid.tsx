"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/ui/icon";

const healthBenefits = [
  {
    icon: "Heart",
    title: "Zero Added Sugar",
    description: "Sweetness without the sugar spike. Perfect for those monitoring their sugar intake or following low-sugar diets.",
    details: "Monk fruit extract provides natural sweetness without adding sugar to your diet.",
  },
  {
    icon: "Leaf",
    title: "Low Glycemic Index",
    description: "Doesn't cause rapid blood sugar spikes, making it suitable for people with diabetes or insulin sensitivity.",
    details: "With a glycemic index of nearly zero, it's a safe choice for maintaining stable blood sugar levels.",
  },
  {
    icon: "Scale",
    title: "Calorie Conscious",
    description: "Contains minimal calories compared to traditional sugar, supporting weight management goals.",
    details: "Approximately 0-5 calories per serving versus 16 calories per teaspoon of sugar.",
  },
  {
    icon: "Sparkles",
    title: "Natural & Clean",
    description: "Made from monk fruit extract without artificial sweeteners, colors, or preservatives.",
    details: "Our extraction process preserves the natural compounds of monk fruit while maintaining purity.",
  },
  {
    icon: "Tooth",
    title: "Tooth Friendly",
    description: "Doesn't promote tooth decay like sugar, making it a better choice for dental health.",
    details: "Monk fruit sweeteners are non-cariogenic, meaning they don't contribute to cavities.",
  },
  {
    icon: "FlaskConical",
    title: "Rich in Antioxidants",
    description: "Monk fruit contains mogrosides, natural compounds with antioxidant properties.",
    details: "These compounds may help combat oxidative stress in the body when consumed regularly.",
  },
  {
    icon: "UtensilsCrossed",
    title: "Versatile Cooking",
    description: "Heat-stable and perfect for baking, cooking, and all your favorite recipes.",
    details: "Stable at high temperatures up to 400°F (204°C), making it ideal for baking and cooking.",
  },
  {
    icon: "Droplet",
    title: "Easy to Use",
    description: "Available in convenient formats - drops for drinks, powder for baking, sachets for on-the-go.",
    details: "Each format is designed for specific uses, making it easy to incorporate into your daily routine.",
  },
];

export function BenefitsGrid() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {healthBenefits.map((benefit, index) => {
        const id = `benefit-${index}`;
        const isExpanded = expandedId === id;
        
        return (
          <Reveal key={benefit.title} delay={Math.min(index * 0.05, 0.3)}>
            <article 
              className={`group relative h-full overflow-hidden rounded-3xl border ${
                isExpanded 
                  ? 'border-champagne/70 bg-white shadow-card' 
                  : 'border-line bg-white hover:border-champagne/60'
              } p-6 transition-all duration-300 hover:shadow-card`}
              onClick={() => toggleExpand(id)}
            >
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-sage text-forest-light transition group-hover:bg-forest group-hover:text-champagne">
                  <Icon name={benefit.icon} className="size-6" />
                </span>
                <button
                  type="button"
                  aria-label={isExpanded ? "Show less" : "Learn more"}
                  className="grid size-8 place-items-center rounded-full text-forest/60 hover:bg-forest/10"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleExpand(id);
                  }}
                >
                  <Icon 
                    name={isExpanded ? "Minus" : "Plus"} 
                    className="size-4" 
                  />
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
                  isExpanded ? 'mt-4 max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="border-t border-line pt-4">
                  <p className="text-sm leading-6 text-muted">
                    {benefit.details}
                  </p>
                </div>
              </div>
              
              <div className="mt-6 flex items-center text-xs font-semibold text-forest-light">
                <span className="flex items-center gap-1.5">
                  <Icon name="ChevronRight" className="size-3" />
                  {isExpanded ? "Show less" : "Learn more"}
                </span>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
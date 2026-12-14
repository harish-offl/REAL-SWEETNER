"use client";

import { useMemo, useState } from "react";
import { FaqAccordion } from "@/components/faq-accordion";
import { faqs } from "@/lib/data/content";

const categories = ["All", "Products", "Usage", "Orders", "Shipping", "Support"] as const;

export function FaqBrowser() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");

  const items = useMemo(
    () => (category === "All" ? faqs : faqs.filter((faq) => faq.category === category)),
    [category],
  );

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition ${
              category === item
                ? "border-forest bg-forest text-white"
                : "border-line bg-white text-forest hover:border-forest/30"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-7">
        <FaqAccordion key={category} items={items} defaultOpen={-1} />
      </div>
    </div>
  );
}

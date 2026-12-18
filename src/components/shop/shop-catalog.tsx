"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import { storefrontProducts } from "@/lib/data/products";
import type { Product, ProductCategory } from "@/lib/types";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "newest", label: "Newest" },
];

export function ShopCatalog({
  initialCategory,
  products = storefrontProducts,
}: {
  initialCategory?: string;
  products?: Product[];
}) {
  const catalogue = useMemo(
    () => (Array.isArray(products) ? products.filter(Boolean) : []),
    [products],
  );
  const categories = useMemo(
    () => Array.from(new Set(catalogue.map((product) => product.category))),
    [catalogue],
  );
  const validInitial = categories.includes(initialCategory as ProductCategory)
    ? (initialCategory as ProductCategory)
    : "All";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProductCategory | "All">(validInitial);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("featured");
  const [mobileFilters, setMobileFilters] = useState(false);

  const reset = () => {
    setQuery("");
    setCategory("All");
    setInStockOnly(false);
    setSort("featured");
  };

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = catalogue.filter((product) => {
      if (category !== "All" && product.category !== category) return false;
      if (inStockOnly && !product.inStock) return false;
      if (term) {
        const haystack = `${product.name} ${product.shortName} ${product.category} ${product.tagline} ${product.format}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });

    list = [...list];
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
        break;
      default:
        list.sort(
          (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
        );
    }
    return list;
  }, [catalogue, query, category, inStockOnly, sort]);

  const activeCount =
    (category !== "All" ? 1 : 0) + (inStockOnly ? 1 : 0) + (query ? 1 : 0);

  const filterPanel = (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Category</p>
        <div className="mt-2 grid gap-1">
          {(["All", ...categories] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item as ProductCategory | "All")}
              aria-pressed={category === item}
              className={`flex min-h-11 items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                category === item
                  ? "bg-forest text-white"
                  : "text-ink/75 hover:bg-forest/5"
              }`}
            >
              {item}
              <span
                className={`text-xs font-bold ${
                  category === item ? "text-lime" : "text-muted"
                }`}
              >
                {item === "All"
                  ? catalogue.length
                  : catalogue.filter((product) => product.category === item).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
          Availability
        </p>
        <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink/75">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => setInStockOnly(event.target.checked)}
            className="size-4 rounded border-line accent-forest"
          />
          In stock only
        </label>
      </div>

      {activeCount > 0 ? (
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
        >
          <X className="size-3.5" aria-hidden="true" /> Clear all filters
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-10">
      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-3xl border border-line bg-white p-5">
          <div className="mb-4 flex items-center gap-2">
            <Filter className="size-4 text-forest" aria-hidden="true" />
            <span className="font-display text-lg font-semibold text-forest">Filters</span>
          </div>
          {filterPanel}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              className="min-h-11 w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-forest/40 sm:text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMobileFilters((value) => !value)}
              aria-expanded={mobileFilters}
              aria-controls="shop-mobile-filters"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-forest sm:flex-none lg:hidden"
            >
              <SlidersHorizontal className="size-3.5 shrink-0" aria-hidden="true" />
              Filters{activeCount ? ` (${activeCount})` : ""}
            </button>
            <div className="relative min-w-0 flex-1 sm:flex-none">
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                aria-label="Sort products"
                className="min-h-11 w-full appearance-none rounded-full border border-line bg-white py-2.5 pl-4 pr-10 text-xs font-bold uppercase tracking-[0.06em] text-forest outline-none focus:border-forest/40 sm:w-auto"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-forest"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {mobileFilters ? (
          <div
            id="shop-mobile-filters"
            className="mt-4 rounded-3xl border border-line bg-white p-4 sm:p-5 lg:hidden"
          >
            {filterPanel}
          </div>
        ) : null}

        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs text-muted" aria-live="polite">
            Showing <span className="font-semibold text-forest">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "product" : "products"}
          </p>
        </div>

        {catalogue.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-sand bg-white p-6 text-center sm:p-12">
            <p className="font-display text-xl font-semibold text-forest">
              No products available right now
            </p>
            <p className="mt-1 text-sm text-muted">
              Our catalogue is being updated. Please check back soon.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-sand bg-white p-6 text-center sm:p-12">
            <p className="font-display text-xl font-semibold text-forest">
              No products match your filters
            </p>
            <p className="mt-1 text-sm text-muted">Try adjusting your search or filters.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-4 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-forest px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

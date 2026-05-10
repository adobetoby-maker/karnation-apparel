"use client";

import { useState } from "react";
import { products, categoryLabels, type ProductCategory } from "@/lib/products";

const ALL = "all" as const;
type Filter = ProductCategory | typeof ALL;

export default function ShopGrid() {
  const [filter, setFilter] = useState<Filter>(ALL);

  const visible =
    filter === ALL ? products : products.filter((p) => p.category === filter);

  const tabs: { key: Filter; label: string }[] = [
    { key: ALL, label: "All" },
    ...(Object.entries(categoryLabels) as [ProductCategory, string][]).map(([key, label]) => ({
      key,
      label,
    })),
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Filter by category"
        className="flex flex-wrap gap-2 mb-8"
      >
        {tabs.map(({ key, label }) => (
          <button
            key={key}
            role="tab"
            aria-selected={filter === key}
            onClick={() => setFilter(key)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              filter === key
                ? "bg-brand text-white border-brand"
                : "bg-white text-text-muted border-champagne hover:border-brand hover:text-brand"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {visible.map((product) => (
          <article
            key={product.id}
            className="bg-white rounded-xl border border-champagne p-5 hover:shadow-md transition-shadow flex flex-col"
          >
            <span className="text-xs text-champagne font-semibold uppercase tracking-wide mb-2">
              {categoryLabels[product.category]}
            </span>
            <h3 className="font-heading font-semibold text-brand mb-2">{product.name}</h3>
            <p className="text-text-muted text-sm leading-relaxed flex-1 mb-3">
              {product.description}
            </p>
            <p className="text-brand font-bold text-sm">
              ${product.priceMin}–${product.priceMax}
            </p>
            <p className="text-text-muted text-xs mt-2">Available in-store · Ask about sizing</p>
          </article>
        ))}
      </div>
    </section>
  );
}

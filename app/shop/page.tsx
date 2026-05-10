import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteInfo } from "@/lib/siteInfo";
import { products, categoryLabels, type ProductCategory } from "@/lib/products";
import ShopGrid from "@/components/ShopGrid";

export const metadata = buildMetadata(
  "Shop Lingerie & Intimates — Karnation Twin Falls",
  "Shop bras, bridal lingerie, extended sizes, men's apparel, and wellness at Karnation in Twin Falls, ID. Bras from $48. Extended sizes 28–54 band in stock.",
  "/shop"
);

export default function ShopPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-champagne border-b border-champagne/50">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h1 className="font-heading text-4xl font-bold text-brand mb-3">Shop</h1>
          <p className="text-text-muted text-lg">
            Browse by category — all items available in-store. Call or visit for sizing and availability.
          </p>
        </div>
      </section>

      {/* Category price reference strip */}
      <section aria-label="Category price guide" className="bg-white border-b border-champagne">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap gap-6 text-sm">
          {(Object.keys(categoryLabels) as ProductCategory[]).map((cat) => {
            const catProducts = products.filter((p) => p.category === cat);
            const min = Math.min(...catProducts.map((p) => p.priceMin));
            const max = Math.max(...catProducts.map((p) => p.priceMax));
            return (
              <span key={cat} className="text-text-muted">
                <span className="font-semibold text-text">{categoryLabels[cat]}</span>
                {" "}
                <span className="text-brand">${min}–${max}</span>
              </span>
            );
          })}
        </div>
      </section>

      {/* Interactive shop grid (client component for filter tabs) */}
      <ShopGrid />

      {/* Footer CTA */}
      <section className="bg-brand text-white">
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h2 className="font-heading text-2xl font-bold mb-3">
            Not Sure What You Need?
          </h2>
          <p className="text-white/85 mb-6">
            Come in for a free fitting. We&apos;ll find your size and recommend the right style.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={siteInfo.phoneTel}
              className="bg-champagne text-brand font-semibold px-6 py-3 rounded hover:bg-white transition-colors"
            >
              Call {siteInfo.phone}
            </a>
            <Link
              href="/fitting"
              className="border border-white/50 text-white px-6 py-3 rounded hover:border-white transition-colors"
            >
              Learn About Fittings
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

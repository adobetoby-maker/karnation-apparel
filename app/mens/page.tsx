import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteInfo } from "@/lib/siteInfo";
import { products, categoryLabels } from "@/lib/products";

export const metadata = buildMetadata(
  "Men's Apparel — Boxer Briefs, Robes & Loungewear in Twin Falls",
  "Shop men's boxer briefs from $22, robes, and loungewear at Karnation in Twin Falls, ID. Great everyday basics and a perfect gift — from a real local boutique.",
  "/mens"
);

const mensProducts = products.filter((p) => p.category === "mens");

export default function MensPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="text-champagne text-sm font-semibold uppercase tracking-widest mb-4">
              Men&apos;s Apparel · Twin Falls
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
              Men&apos;s Apparel in Twin Falls — Basics, Robes & Gift Ideas
            </h1>
            <p className="text-white/85 text-lg mb-8 leading-relaxed">
              Premium boxer briefs, plush robes, and loungewear for him. Sizes S through 4XL.
              Great to wear. Great to give.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={siteInfo.phoneTel}
                className="bg-champagne text-brand font-semibold px-6 py-3 rounded hover:bg-white transition-colors"
              >
                Call {siteInfo.phone}
              </a>
              <Link
                href="/contact"
                className="border border-white/50 text-white px-6 py-3 rounded hover:border-white transition-colors"
              >
                Visit the Store
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-brand text-center mb-10">
          {categoryLabels.mens}
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {mensProducts.map((product) => (
            <article
              key={product.id}
              className="bg-white rounded-xl border border-champagne p-6 hover:shadow-md transition-shadow flex flex-col"
            >
              <h3 className="font-heading font-semibold text-brand mb-2">{product.name}</h3>
              <p className="text-text-muted text-sm leading-relaxed flex-1 mb-3">
                {product.description}
              </p>
              <p className="text-brand font-bold">${product.priceMin}–${product.priceMax}</p>
            </article>
          ))}
          {/* Loungewear basics card */}
          <article className="bg-champagne rounded-xl border border-champagne p-6 hover:shadow-md transition-shadow flex flex-col">
            <h3 className="font-heading font-semibold text-brand mb-2">Loungewear Basics</h3>
            <p className="text-text-muted text-sm leading-relaxed flex-1 mb-3">
              T-shirts, tank tops, and shorts in comfortable fabrics. Everyday comfort in S–4XL.
            </p>
            <p className="text-brand font-bold">$22–$55</p>
          </article>
        </div>
        <p className="text-center text-text-muted text-sm mt-8">
          All items available in-store. Call to confirm availability or check on specific sizes.
        </p>
      </section>

      {/* Gift section */}
      <section className="bg-champagne">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-brand mb-4">
            Shopping for Him?
          </h2>
          <p className="text-text-muted leading-relaxed mb-6 max-w-2xl mx-auto">
            A plush robe from a real boutique is a better gift than anything from a big-box store.
            We&apos;ll help you pick the right size and style. No awkward online returns.
            Come in or call — we&apos;re happy to help over the phone too.
          </p>
          <a
            href={siteInfo.phoneTel}
            className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded hover:bg-brand-light transition-colors"
          >
            Call {siteInfo.phone} for Gift Help
          </a>
        </div>
      </section>

      {/* Hours */}
      <section className="max-w-2xl mx-auto px-4 py-12 text-center">
        <h2 className="font-heading text-2xl font-bold text-brand mb-6">Store Hours</h2>
        <ul className="space-y-2">
          {siteInfo.hours.map(({ days, hours }) => (
            <li key={days} className="flex justify-between text-sm border-b border-champagne pb-2">
              <span className="font-medium">{days}</span>
              <span className="text-text-muted">{hours}</span>
            </li>
          ))}
        </ul>
        <address className="not-italic text-text-muted text-sm mt-4">
          <p>{siteInfo.address}</p>
        </address>
      </section>
    </>
  );
}

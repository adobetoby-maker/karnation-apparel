import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteInfo } from "@/lib/siteInfo";
import JsonLd from "@/components/JsonLd";

export const metadata = buildMetadata(
  "Extended Size Bras — Bands 28–54, Cups A–O in Twin Falls",
  "Karnation carries extended size bras in bands 28–54 and cups A–O in Twin Falls, ID. Certified fitting included. We carry what major chains don't stock.",
  "/plus-size"
);

const faqItems = [
  {
    q: "What sizes do you actually have in stock?",
    a: "We stock band sizes 28 through 54 and cup sizes A through O. Most styles are available in the full range — not just the most common sizes.",
  },
  {
    q: "Can I be fitted if I've never found a store with my size?",
    a: "Yes. That's exactly why we do fittings. If you've been wearing whatever came closest, we'll find your actual size and fit you in it properly.",
  },
  {
    q: "Do you carry extended sizes for nursing bras?",
    a: "Yes. We carry nursing bras in extended bands and cups, fitted to your current size — which changes during nursing.",
  },
  {
    q: "What if my size isn't on the shelf?",
    a: "Call ahead and we'll confirm availability. We can also order specific sizes from our vendors.",
  },
];

export default function PlusSizePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-champagne text-sm font-semibold uppercase tracking-widest mb-4">
              Extended Sizing · Twin Falls
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
              Twin Falls' Only Extended-Size Bra Fitting Studio — Bands 28–54, Cups A–O
            </h1>
            <p className="text-white/85 text-lg mb-8 leading-relaxed">
              Most chains stop at a 42 band and a G cup. We go to 54 and O. If you&apos;ve been told
              your size doesn&apos;t exist, it does. We carry it, and we fit you in it properly.
            </p>
            <a
              href={siteInfo.phoneTel}
              className="inline-block bg-champagne text-brand font-semibold px-8 py-3 rounded hover:bg-white transition-colors"
            >
              Call to Confirm Your Size: {siteInfo.phone}
            </a>
          </div>
        </div>
      </section>

      {/* What we carry */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-brand text-center mb-4">
          What &ldquo;Extended Sizing&rdquo; Actually Means at Karnation
        </h2>
        <p className="text-center text-text-muted max-w-2xl mx-auto mb-12 leading-relaxed">
          We use the phrase &ldquo;extended sizing&rdquo; because that&apos;s what the industry calls it.
          But here&apos;s what we actually believe: every size is a normal size. There&apos;s no
          afterthought section here, no separate rack with two options. We carry the full range
          across our entire inventory.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Full-Figure Underwire",
              range: "28–54 band · A–O cup",
              price: "$52–$95",
              description:
                "Supportive underwire bras with full coverage — daily wear that actually holds.",
            },
            {
              title: "Full-Bust Minimizer",
              range: "36–54 band · D–O cup",
              price: "$65–$110",
              description:
                "Redistribute volume without compression. Comfortable from morning to night.",
            },
            {
              title: "Wireless Extended",
              range: "28–52 band · A–N cup",
              price: "$48–$88",
              description:
                "Wire-free support in extended sizes — not just a sports bra or a sleep bra.",
            },
            {
              title: "Nursing — Extended",
              range: "32–52 band · C–L cup",
              price: "$58–$90",
              description:
                "Nursing bras in the sizes that work for a full-bust nursing body — not just the average.",
            },
            {
              title: "Post-Mastectomy",
              range: "All bands and cups",
              price: "$62–$110",
              description:
                "Pocketed bras for prosthetics and soft non-underwire recovery styles in extended sizes.",
            },
            {
              title: "Bridal — Extended",
              range: "32–54 band · A–O cup",
              price: "$65–$180",
              description:
                "Strapless, convertible, and low-back bridal bras in the sizes that actually fit.",
            },
          ].map(({ title, range, price, description }) => (
            <div key={title} className="bg-champagne rounded-xl p-6">
              <h3 className="font-heading text-lg font-semibold text-brand mb-1">{title}</h3>
              <p className="text-brand/70 text-xs mb-1">{range}</p>
              <p className="text-brand font-semibold text-sm mb-3">{price}</p>
              <p className="text-text-muted text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Image + copy */}
      <section className="bg-champagne">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="relative h-72 md:h-96 rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1570655652364-2e0a67455ac6?w=800&q=80"
              alt="Beautiful lingerie in extended sizes at Karnation"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-brand mb-6">
              We Remember Your Name and Your Size
            </h2>
            <p className="text-text-muted leading-relaxed mb-4">
              When you come to Karnation, you&apos;re not a transaction. Michelle and her team have
              been fitting the same families in Twin Falls for 30 years. Customers who came in as
              teenagers bring their daughters. Customers who came in after a mastectomy come back
              every year.
            </p>
            <p className="text-text-muted leading-relaxed mb-6">
              Extended sizing isn&apos;t a specialty for us — it&apos;s just sizing. Every body
              gets the same fitting, the same attention, and the same result: a bra that actually
              works.
            </p>
            <Link
              href="/fitting"
              className="inline-block bg-brand text-white px-6 py-3 rounded hover:bg-brand-light transition-colors text-sm font-semibold"
            >
              Book a Fitting
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-brand text-center mb-10">
          Extended Sizing FAQ
        </h2>
        <div className="space-y-6">
          {faqItems.map(({ q, a }) => (
            <div key={q} className="border-b border-champagne pb-6">
              <h3 className="font-semibold text-text mb-2">{q}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand text-white">
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">
            Stop Settling for &ldquo;Close Enough&rdquo;
          </h2>
          <p className="text-white/85 mb-8">
            We&apos;re on Blue Lakes Blvd N in Twin Falls. Walk in or call ahead.
          </p>
          <a
            href={siteInfo.phoneTel}
            className="inline-block bg-champagne text-brand font-semibold px-8 py-3 rounded hover:bg-white transition-colors"
          >
            Call {siteInfo.phone}
          </a>
        </div>
      </section>

      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
    </>
  );
}

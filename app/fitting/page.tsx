import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteInfo } from "@/lib/siteInfo";
import JsonLd from "@/components/JsonLd";

export const metadata = buildMetadata(
  "Bra Fitting Studio — Professional Fitting in Twin Falls, ID",
  "Karnation's certified bra fitters in Twin Falls, ID find your true size in 15 minutes. Extended sizes, post-mastectomy, nursing, plus-size, and teen fittings.",
  "/fitting"
);

const whoItsFor = [
  {
    label: "Never Been Fitted",
    description:
      "Most women have never had a professional fitting. If you've been guessing your size since you started wearing bras, this is your first fitting.",
  },
  {
    label: "Post-Mastectomy",
    description:
      "We carry mastectomy bras with pockets, soft non-underwire recovery styles, and prosthetic options. We've done hundreds of these fittings — come in.",
  },
  {
    label: "Nursing Moms",
    description:
      "Nursing bras need to fit a changing body. We carry nursing bras in extended sizes and fit them to where you are right now — not a generic size chart.",
  },
  {
    label: "Plus-Size / Extended",
    description:
      "Standard stores stop at a 42 band and G cup. We go to 54 band and O cup. If you've been told your size doesn't exist, it does — we carry it.",
  },
  {
    label: "Teens",
    description:
      "First bra shopping can be awkward. We make it comfortable, judgment-free, and quick. Parents are welcome in the fitting room or can wait outside.",
  },
  {
    label: "Post-Weight Change",
    description:
      "After pregnancy, weight loss, or weight gain, your bra size likely changed. A new fitting gives you an accurate answer instead of a guess.",
  },
];

const faqItems = [
  {
    q: "How long does a fitting take?",
    a: "About 15 minutes for a standard fitting. Bridal and post-mastectomy fittings may take slightly longer. We're never rushed.",
  },
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome for most fittings. We recommend calling ahead for bridal and post-mastectomy appointments to ensure a private room is ready.",
  },
  {
    q: "What should I wear?",
    a: "Whatever is comfortable. A lightweight top makes things easier, but there's no dress code. Wear what you normally wear.",
  },
  {
    q: "Will I need to remove my shirt?",
    a: "We take measurements over your clothing and have you try bras in a private fitting room. You're never exposed in a common area.",
  },
  {
    q: "What if I already know my size?",
    a: "Your size from another store may not be your actual size — sizing varies by brand. A fitting confirms or corrects it, even if you think you already know.",
  },
];

export default function FittingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-champagne text-sm font-semibold uppercase tracking-widest mb-4">
              Certified Fitting Studio
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
              Your True Bra Size in Twin Falls — Found in 15 Minutes
            </h1>
            <p className="text-white/85 text-lg mb-8 leading-relaxed">
              80% of women wear the wrong bra size. The discomfort, the straps that slip,
              the underwire that digs in — those aren&apos;t just annoyances. They&apos;re
              signs your bra doesn&apos;t fit. We fix that.
            </p>
            <a
              href={siteInfo.phoneTel}
              className="inline-block bg-champagne text-brand font-semibold px-8 py-3 rounded hover:bg-white transition-colors"
            >
              Call to Book: {siteInfo.phone}
            </a>
          </div>
          <div className="relative h-72 md:h-[400px] rounded-xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1570655652364-2e0a67455ac6?w=800&q=80"
              alt="Elegant lingerie displayed in Karnation boutique"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-brand text-center mb-4">
          Why a Professional Fitting Changes Everything
        </h2>
        <p className="text-center text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          Online calculators are averages. Your body isn&apos;t average. Two women with identical
          measurements can fit completely differently depending on breast shape, density, and shoulder
          width. An in-person fitting gives you an actual answer — not a starting point.
        </p>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          {[
            { stat: "80%", label: "of women wear the wrong size" },
            { stat: "15 min", label: "average fitting time at Karnation" },
            { stat: "30 yrs", label: "of certified fittings in Twin Falls" },
          ].map(({ stat, label }) => (
            <div key={stat} className="bg-champagne rounded-xl p-8">
              <p className="font-heading text-4xl font-bold text-brand mb-2">{stat}</p>
              <p className="text-text-muted text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-champagne">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="font-heading text-3xl font-bold text-brand text-center mb-10">
            Who We Fit
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whoItsFor.map(({ label, description }) => (
              <div key={label} className="bg-white rounded-xl p-6 border border-champagne">
                <h3 className="font-heading text-lg font-semibold text-brand mb-2">{label}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-brand text-center mb-10">
          Fitting FAQ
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
          <h2 className="font-heading text-3xl font-bold mb-4">Ready to Find Your Real Size?</h2>
          <p className="text-white/85 mb-8">
            Walk in or call ahead. We&apos;re on Blue Lakes Blvd N, open Monday through Saturday.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={siteInfo.phoneTel}
              className="bg-champagne text-brand font-semibold px-8 py-3 rounded hover:bg-white transition-colors"
            >
              Call {siteInfo.phone}
            </a>
            <Link
              href="/contact"
              className="border border-white/50 text-white px-8 py-3 rounded hover:border-white transition-colors"
            >
              Get Directions
            </Link>
          </div>
          <p className="text-champagne text-sm mt-6">{siteInfo.address}</p>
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

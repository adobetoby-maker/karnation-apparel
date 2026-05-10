import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteInfo } from "@/lib/siteInfo";
import JsonLd from "@/components/JsonLd";

export const metadata = buildMetadata(
  "About Karnation — 30 Years of Certified Fittings in Twin Falls",
  "Michelle Meyer opened Karnation Intimate Apparel in Twin Falls, ID in 1995. Learn the story behind 30 years of certified bra fittings and the Magic Valley's original lingerie boutique.",
  "/about"
);

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-champagne text-sm font-semibold uppercase tracking-widest mb-4">
              Est. December 1, 1995
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
              30 Years of Fittings in Twin Falls — The Karnation Story
            </h1>
            <p className="text-white/85 text-lg leading-relaxed">
              Michelle Meyer opened Karnation because Twin Falls didn&apos;t have a real lingerie
              boutique. Thirty years later, she still fits customers herself — and still
              remembers their names and their sizes.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="relative h-96 rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80"
              alt="Karnation Intimate Apparel boutique — Twin Falls, ID"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-5 text-text-muted leading-relaxed">
            <h2 className="font-heading text-2xl font-bold text-brand">Why Michelle Started Karnation</h2>
            <p>
              In 1995, Twin Falls didn&apos;t have anywhere to get a professional bra fitting. If you
              needed an extended size, you drove to Boise — or you guessed. Michelle saw the gap and
              opened Karnation on Blue Lakes Blvd N to fill it.
            </p>
            <p>
              The idea was simple: carry what chains don&apos;t, fit every woman who walks in the door,
              and treat every customer like she matters. Thirty years later, that&apos;s still the whole
              business model.
            </p>
            <p>
              Michelle is a certified bra fitter. She does fittings herself — not a part-time employee
              with a weekend of training. When you come in, you get expertise that took decades to
              develop.
            </p>
          </div>
        </div>
      </section>

      {/* 30 years section */}
      <section className="bg-champagne">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="font-heading text-3xl font-bold text-brand text-center mb-4">
            &ldquo;We Remember Your Name and Your Size&rdquo;
          </h2>
          <p className="text-center text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            That&apos;s not marketing copy. Customers who came in as teenagers bring their daughters.
            Customers who had their first fitting after a mastectomy come back every year. That
            kind of relationship takes 30 years to build.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { stat: "30", label: "Years on Blue Lakes Blvd N" },
              { stat: "1995", label: "Year Karnation opened" },
              { stat: "54", label: "Largest band size we carry" },
            ].map(({ stat, label }) => (
              <div key={stat}>
                <p className="font-heading text-5xl font-bold text-brand mb-2">{stat}</p>
                <p className="text-text-muted text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What makes Karnation different */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-brand text-center mb-10">
          What Makes Karnation Different
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Certified Fitting — Not Guesswork",
              body: "Michelle is a trained, certified bra fitter. Your fitting is done by someone who has done this for decades, not someone who was hired last month.",
            },
            {
              title: "Sizes Nobody Else Stocks",
              body: "Bands 28–54, cups A–O. The national chains stop well below that. If you've been driving to Boise or ordering online, you don't have to anymore.",
            },
            {
              title: "Women-Owned, Community-Rooted",
              body: "Karnation is a woman-owned small business that has been part of Twin Falls for 30 years. Your money stays local.",
            },
            {
              title: "Private and Judgment-Free",
              body: "Fittings are done in private. There's no pressure, no awkwardness, and no judgment — just expertise and patience.",
            },
          ].map(({ title, body }) => (
            <div key={title} className="bg-champagne rounded-xl p-6">
              <h3 className="font-heading text-lg font-semibold text-brand mb-2">{title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Person JSON-LD for Michelle */}
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Michelle Meyer",
          jobTitle: "Owner & Certified Bra Fitter",
          worksFor: {
            "@type": "LocalBusiness",
            name: siteInfo.name,
            url: siteInfo.url,
          },
          address: {
            "@type": "PostalAddress",
            addressLocality: siteInfo.city,
            addressRegion: siteInfo.state,
            addressCountry: "US",
          },
        }}
      />

      {/* CTA */}
      <section className="bg-brand text-white">
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">Come In and Meet Us</h2>
          <p className="text-white/85 mb-8">
            We&apos;re at {siteInfo.address}. Walk in Monday through Saturday — no appointment
            needed for most fittings.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={siteInfo.phoneTel}
              className="bg-champagne text-brand font-semibold px-8 py-3 rounded hover:bg-white transition-colors"
            >
              Call {siteInfo.phone}
            </a>
            <Link
              href="/fitting"
              className="border border-white/50 text-white px-8 py-3 rounded hover:border-white transition-colors"
            >
              Book a Fitting
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

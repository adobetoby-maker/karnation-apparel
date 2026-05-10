import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteInfo } from "@/lib/siteInfo";
import JsonLd from "@/components/JsonLd";

export const metadata = buildMetadata(
  "Expert Bra Fitting Studio — 30 Years in Twin Falls",
  "Karnation Intimate Apparel in Twin Falls, ID. Certified bra fittings, extended sizes 28–54 band, bridal lingerie, and men's apparel. 30 years local.",
  "/"
);

const serviceCards = [
  {
    title: "Fitting Studio",
    description:
      "Our certified fitters find your true size in 15 minutes. No guessing, no discomfort.",
    href: "/fitting",
    cta: "Book a Fitting",
  },
  {
    title: "Bridal Lingerie",
    description:
      "Bridal sets, robes, and shapewear fitted to your gown. Private appointments available.",
    href: "/bridal",
    cta: "Explore Bridal",
  },
  {
    title: "Extended Sizes",
    description:
      "Bands 28–54, cups A–O. We carry what chains don't — and we fit you in them properly.",
    href: "/plus-size",
    cta: "Shop Extended Sizes",
  },
  {
    title: "Men's Apparel",
    description:
      "Boxer briefs, robes, and loungewear for him — great everyday and as a gift.",
    href: "/mens",
    cta: "Shop Men's",
  },
];

const fittingSteps = [
  {
    step: "1",
    title: "Come In",
    body: "Walk in or call ahead. No appointment needed for most fittings — just show up.",
  },
  {
    step: "2",
    title: "We Measure",
    body: "Our fitter takes a few measurements. We look at band, cup, shape, and what you're wearing now.",
  },
  {
    step: "3",
    title: "You Leave Fitted",
    body: "You try several styles until one feels right. Leave with bras that actually fit — and know your real size.",
  },
];

const testimonials = [
  {
    quote:
      "I've been wearing the wrong size for 15 years. Michelle found my real size in ten minutes. I cried — it was that much of a difference.",
    author: "S.W., Twin Falls",
  },
  {
    quote:
      "As a post-mastectomy patient I was terrified to shop anywhere. Karnation made the whole experience easy. I can't recommend them enough.",
    author: "D.M., Kimberly",
  },
  {
    quote:
      "They had my size — a 44G — in stock. In Twin Falls. I've been ordering online for years because nothing local ever fit.",
    author: "R.T., Twin Falls",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-brand overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div className="text-white">
            <p className="text-champagne text-sm font-semibold uppercase tracking-widest mb-4">
              Twin Falls, ID · Est. 1995
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
              Twin Falls&apos; Expert Bra Fitting Studio — 30 Years on Blue Lakes Blvd
            </h1>
            <p className="text-white/85 text-lg mb-4 leading-relaxed">
              Most women are wearing the wrong bra size — and don&apos;t know it. Our
              certified fitters find your true size in 15 minutes. No guessing. No discomfort.
            </p>
            <p className="text-champagne text-sm mb-8">
              80% of women wear the wrong size. You probably do too.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={siteInfo.phoneTel}
                className="bg-champagne text-brand font-semibold px-6 py-3 rounded hover:bg-white transition-colors"
              >
                Call (208) 733-4991
              </a>
              <Link
                href="/fitting"
                className="border border-white/50 text-white px-6 py-3 rounded hover:border-white transition-colors"
              >
                Learn About Fittings
              </Link>
            </div>
          </div>
          <div className="relative h-72 md:h-[420px] rounded-xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80"
              alt="Karnation boutique interior — warm, welcoming lingerie shop"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 30-year trust strip */}
      <section aria-label="Trust signals" className="bg-champagne">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap justify-center gap-8 text-sm text-brand font-semibold">
          <span>30 Years in Twin Falls</span>
          <span aria-hidden="true">·</span>
          <span>Certified Bra Fitters</span>
          <span aria-hidden="true">·</span>
          <span>Bands 28–54 · Cups A–O</span>
          <span aria-hidden="true">·</span>
          <span>Bridal Specialists</span>
          <span aria-hidden="true">·</span>
          <span>Women-Owned Since 1995</span>
        </div>
      </section>

      {/* Service cards */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-brand text-center mb-10">
          What We Do Best
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map(({ title, description, href, cta }) => (
            <div
              key={title}
              className="bg-white rounded-xl p-6 shadow-sm border border-champagne hover:shadow-md transition-shadow flex flex-col"
            >
              <h3 className="font-heading text-lg font-semibold text-brand mb-2">{title}</h3>
              <p className="text-text-muted text-sm leading-relaxed flex-1">{description}</p>
              <Link
                href={href}
                className="mt-4 text-brand text-sm font-semibold hover:underline"
              >
                {cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Fitting process */}
      <section className="bg-cream border-y border-champagne">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="font-heading text-3xl font-bold text-brand text-center mb-4">
            How a Fitting Works
          </h2>
          <p className="text-center text-text-muted mb-12 max-w-xl mx-auto">
            It takes 15 minutes and changes how every bra fits for the rest of your life.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {fittingSteps.map(({ step, title, body }) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-brand text-white font-heading font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {step}
                </div>
                <h3 className="font-heading text-xl font-semibold text-brand mb-2">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/fitting"
              className="inline-block bg-brand text-white px-8 py-3 rounded hover:bg-brand-light transition-colors"
            >
              Learn More About Fittings
            </Link>
          </div>
        </div>
      </section>

      {/* Boutique photo */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="relative h-64 md:h-96 rounded-xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200&q=80"
            alt="Private fitting room at Karnation — comfortable and welcoming"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand/40 flex items-center justify-center">
            <div className="text-center text-white max-w-md px-4">
              <p className="font-heading text-2xl md:text-3xl font-bold mb-3">
                Private. Personal. Judgment-Free.
              </p>
              <p className="text-white/90">
                Every fitting is done in private with a certified fitter who has seen every size
                and every situation. No awkwardness. Just answers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-champagne">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="font-heading text-3xl font-bold text-brand text-center mb-10">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ quote, author }) => (
              <blockquote
                key={author}
                className="bg-white rounded-xl p-6 shadow-sm border border-champagne"
              >
                <p className="text-text text-sm leading-relaxed mb-4 italic">&ldquo;{quote}&rdquo;</p>
                <footer className="text-brand text-sm font-semibold">{author}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Hours + Location */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="font-heading text-2xl font-bold text-brand mb-6">Visit Us</h2>
          <address className="not-italic text-text-muted space-y-2 text-sm mb-6">
            <p className="text-text font-semibold">{siteInfo.name}</p>
            <p>{siteInfo.address}</p>
            <a href={siteInfo.phoneTel} className="block text-brand font-semibold hover:underline">
              {siteInfo.phone}
            </a>
            <a
              href={`mailto:${siteInfo.email}`}
              className="block hover:text-brand transition-colors"
            >
              {siteInfo.email}
            </a>
          </address>
          <Link
            href="/contact"
            className="inline-block border border-brand text-brand px-6 py-3 rounded hover:bg-brand hover:text-white transition-colors text-sm font-semibold"
          >
            Get Directions
          </Link>
        </div>
        <div>
          <h2 className="font-heading text-2xl font-bold text-brand mb-6">Store Hours</h2>
          <ul className="space-y-3">
            {siteInfo.hours.map(({ days, hours }) => (
              <li key={days} className="flex justify-between border-b border-champagne pb-2 text-sm">
                <span className="font-medium">{days}</span>
                <span className="text-text-muted">{hours}</span>
              </li>
            ))}
          </ul>
          <p className="text-text-muted text-xs mt-4">
            Walk-ins welcome · No appointment needed for most fittings
          </p>
        </div>
      </section>

      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How do I know if my bra fits?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Signs of a poor fit include straps that slip, a band that rides up, underwire that pokes, and spillage over the cups. A professional fitting at Karnation takes 15 minutes.",
              },
            },
            {
              "@type": "Question",
              name: "Do I need an appointment for a bra fitting?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Walk-ins are welcome for most fittings. Bridal appointments are recommended. Call (208) 733-4991 to confirm availability.",
              },
            },
            {
              "@type": "Question",
              name: "What size range does Karnation carry?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We carry band sizes 28 through 54 and cup sizes A through O — far beyond what most retailers stock.",
              },
            },
          ],
        }}
      />
    </>
  );
}

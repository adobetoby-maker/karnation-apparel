import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteInfo } from "@/lib/siteInfo";
import BridalForm from "@/components/BridalForm";

export const metadata = buildMetadata(
  "Bridal Lingerie — Twin Falls Wedding Specialists",
  "Karnation's bridal specialists in Twin Falls, ID fit lingerie to your gown. Bridal sets from $65, robes, shapewear, and alteration-friendly styles. Book a private appointment.",
  "/bridal"
);

const bridalCategories = [
  {
    name: "Bridal Sets",
    price: "from $85",
    description: "White and ivory balconette, demi, and strapless bra and panty sets fitted to your exact size.",
  },
  {
    name: "Bridal Robes",
    price: "from $65",
    description: "Satin and lace robes for getting-ready photos — a must-have for bridesmaid pictures.",
  },
  {
    name: "Bridal Shapewear",
    price: "from $68",
    description: "Smooth your silhouette under any gown style without compromising comfort through the day.",
  },
  {
    name: "Strapless & Backless",
    price: "from $72",
    description: "Convertible, adhesive, and low-back options that stay put — tested and fitted in-store.",
  },
];

export default function BridalPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-champagne text-sm font-semibold uppercase tracking-widest mb-4">
              Bridal Specialists · Twin Falls
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
              Bridal Lingerie Fitted to Your Gown — Not Just Your Size
            </h1>
            <p className="text-white/85 text-lg mb-8 leading-relaxed">
              The most common bridal undergarment mistake: buying lingerie after your dress fitting.
              Come to us first. We fit to the gown, not just to you.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={siteInfo.phoneTel}
                className="bg-champagne text-brand font-semibold px-6 py-3 rounded hover:bg-white transition-colors"
              >
                Call to Book: {siteInfo.phone}
              </a>
              <a
                href="#appointment"
                className="border border-white/50 text-white px-6 py-3 rounded hover:border-white transition-colors"
              >
                Book Online
              </a>
            </div>
          </div>
          <div className="relative h-72 md:h-[420px] rounded-xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80"
              alt="Bridal preparation — bride getting ready with beautiful lingerie"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Why do bridal fitting first */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="font-heading text-3xl font-bold text-brand mb-6">
          Do Your Bridal Fitting Before Your Dress Fitting
        </h2>
        <p className="text-text-muted leading-relaxed mb-4">
          Your seamstress fits to what you&apos;re wearing. If you switch bras after alterations —
          even to a different style — the fit changes. Book your Karnation appointment before your
          first dress fitting, or before any alterations begin.
        </p>
        <p className="text-text-muted leading-relaxed">
          Bring the gown style details (or a photo) when you come in. We&apos;ll match the undergarment
          to the construction of the dress, not just your measurements.
        </p>
      </section>

      {/* Bridal categories */}
      <section className="bg-champagne">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="font-heading text-3xl font-bold text-brand text-center mb-10">
            What We Carry for Brides
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {bridalCategories.map(({ name, price, description }) => (
              <div key={name} className="bg-white rounded-xl p-6 border border-champagne">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-heading text-lg font-semibold text-brand">{name}</h3>
                  <span className="text-brand font-semibold text-sm">{price}</span>
                </div>
                <p className="text-text-muted text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-text-muted text-sm mt-8">
            All bridal items are fitted in-store. Extended sizes available across all categories.
          </p>
        </div>
      </section>

      {/* Appointment form */}
      <section id="appointment" className="max-w-2xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-brand text-center mb-4">
          Book Your Bridal Appointment
        </h2>
        <p className="text-center text-text-muted text-sm mb-10">
          We recommend private bridal appointments. We&apos;ll set aside the fitting room so there&apos;s
          no rush and no other customers during your time.
        </p>
        <BridalForm />
        <p className="text-center text-text-muted text-xs mt-6">
          Or call us directly:{" "}
          <a href={siteInfo.phoneTel} className="text-brand font-semibold">
            {siteInfo.phone}
          </a>
        </p>
      </section>

      {/* CTA strip */}
      <section className="bg-brand text-white">
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <p className="font-heading text-2xl font-bold mb-3">
            Also Need a Fitting for the Wedding Party?
          </p>
          <p className="text-white/85 mb-6">
            We can fit bridesmaids and mothers of the bride. Group appointments available by phone.
          </p>
          <Link
            href="/fitting"
            className="inline-block bg-champagne text-brand font-semibold px-6 py-3 rounded hover:bg-white transition-colors"
          >
            Learn About Fittings
          </Link>
        </div>
      </section>
    </>
  );
}

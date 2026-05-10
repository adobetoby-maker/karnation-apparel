import { buildMetadata } from "@/lib/seo";
import { siteInfo } from "@/lib/siteInfo";
import ContactForm from "@/components/ContactForm";

export const metadata = buildMetadata(
  "Contact Karnation Intimate Apparel — Twin Falls, ID",
  "Contact Karnation Intimate Apparel at 649 Blue Lakes Blvd N, Twin Falls, ID. Call (208) 733-4991. Open Mon–Sat. Get directions and send us a message.",
  "/contact"
);

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand text-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h1 className="font-heading text-4xl font-bold mb-3">
            Contact Karnation — Twin Falls, ID
          </h1>
          <p className="text-white/85 text-lg">
            Call, email, or stop in. We&apos;re on Blue Lakes Blvd N, Monday through Saturday.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
        {/* Info */}
        <div className="space-y-8">
          <div>
            <h2 className="font-heading text-2xl font-bold text-brand mb-4">Store Info</h2>
            <address className="not-italic text-text-muted space-y-3 text-sm">
              <p className="text-text font-semibold text-base">{siteInfo.name}</p>
              <p>{siteInfo.address}</p>
              <a
                href={siteInfo.phoneTel}
                className="flex items-center gap-2 text-brand font-semibold hover:underline"
              >
                {siteInfo.phone}
              </a>
              <a
                href={`mailto:${siteInfo.email}`}
                className="block hover:text-brand transition-colors"
              >
                {siteInfo.email}
              </a>
            </address>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-brand mb-4">Hours</h2>
            <ul className="space-y-3">
              {siteInfo.hours.map(({ days, hours }) => (
                <li
                  key={days}
                  className="flex justify-between border-b border-champagne pb-2 text-sm"
                >
                  <span className="font-medium">{days}</span>
                  <span className="text-text-muted">{hours}</span>
                </li>
              ))}
            </ul>
            <p className="text-text-muted text-xs mt-3">
              Walk-ins welcome · No appointment needed for most fittings
            </p>
          </div>

          {/* Map embed */}
          <div>
            <h2 className="font-heading text-xl font-bold text-brand mb-3">Location</h2>
            <div className="rounded-xl overflow-hidden border border-champagne h-56">
              <iframe
                title="Karnation Intimate Apparel location map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(siteInfo.address)}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Form */}
        <div>
          <h2 className="font-heading text-2xl font-bold text-brand mb-6">Send a Message</h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

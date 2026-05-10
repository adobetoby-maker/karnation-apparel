import Link from "next/link";
import { siteInfo } from "@/lib/siteInfo";

export default function Footer() {
  return (
    <footer className="bg-brand text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand + tagline */}
        <div>
          <p className="font-heading text-2xl font-semibold mb-2">Karnation</p>
          <p className="text-white/80 text-sm leading-relaxed">
            Twin Falls&apos; expert bra fitting studio since 1995. Serving the Magic Valley
            with certified fittings, extended sizing, and bridal lingerie.
          </p>
        </div>

        {/* Hours */}
        <div>
          <p className="font-semibold mb-3 text-champagne">Store Hours</p>
          <ul className="space-y-1 text-sm text-white/80">
            {siteInfo.hours.map(({ days, hours }) => (
              <li key={days} className="flex justify-between gap-4">
                <span>{days}</span>
                <span>{hours}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="font-semibold mb-3 text-champagne">Visit Us</p>
          <address className="not-italic text-sm text-white/80 space-y-2">
            <p>{siteInfo.address}</p>
            <a href={siteInfo.phoneTel} className="block hover:text-champagne transition-colors">
              {siteInfo.phone}
            </a>
            <a
              href={`mailto:${siteInfo.email}`}
              className="block hover:text-champagne transition-colors"
            >
              {siteInfo.email}
            </a>
          </address>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-white/60 gap-2">
          <p>
            &copy; {new Date().getFullYear()} {siteInfo.name}. All rights reserved.
          </p>
          <nav aria-label="Footer navigation" className="flex gap-4">
            <Link href="/fitting" className="hover:text-white transition-colors">Bra Fitting</Link>
            <Link href="/bridal" className="hover:text-white transition-colors">Bridal</Link>
            <Link href="/plus-size" className="hover:text-white transition-colors">Extended Sizes</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { siteInfo } from "@/lib/siteInfo";

const links = [
  { href: "/fitting", label: "Bra Fitting" },
  { href: "/bridal", label: "Bridal" },
  { href: "/plus-size", label: "Extended Sizes" },
  { href: "/shop", label: "Shop" },
  { href: "/mens", label: "Men's" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b border-champagne sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="font-heading text-brand text-xl font-semibold tracking-wide">
          Karnation
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-text-muted hover:text-brand transition-colors"
            >
              {label}
            </Link>
          ))}
          <a
            href={siteInfo.phoneTel}
            className="ml-4 bg-brand text-white text-sm px-4 py-2 rounded hover:bg-brand-light transition-colors"
          >
            Call Us
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-brand"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-champagne px-4 pb-4"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="block py-3 text-text-muted hover:text-brand border-b border-champagne last:border-0"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a
            href={siteInfo.phoneTel}
            className="block mt-3 bg-brand text-white text-center px-4 py-2 rounded"
          >
            {siteInfo.phone}
          </a>
        </nav>
      )}
    </header>
  );
}

"use client";

import { useState, FormEvent } from "react";
import { siteInfo } from "@/lib/siteInfo";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setStatus(res.ok ? "success" : "error");
  }

  if (status === "success") {
    return (
      <div className="bg-champagne border border-brand/30 rounded-xl p-8 text-center">
        <p className="font-heading text-xl font-semibold text-brand mb-2">Message Sent</p>
        <p className="text-text-muted text-sm">
          We&apos;ll get back to you within one business day. Or call us directly at{" "}
          <a href={siteInfo.phoneTel} className="text-brand font-semibold">{siteInfo.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-text mb-1">
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-text mb-1">
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-text mb-1">
          Phone (optional)
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
          placeholder="(208) 555-0000"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text mb-1">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand resize-none"
          placeholder="How can we help you?"
        />
      </div>
      {status === "error" && (
        <p className="text-red-600 text-sm">
          Something went wrong. Please try again or call us at {siteInfo.phone}.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-brand text-white font-semibold py-3 rounded-lg hover:bg-brand-light transition-colors disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

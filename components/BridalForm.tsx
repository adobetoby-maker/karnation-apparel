"use client";

import { useState, FormEvent } from "react";

export default function BridalForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      date: (form.elements.namedItem("date") as HTMLInputElement).value,
      gownStyle: (form.elements.namedItem("gownStyle") as HTMLSelectElement).value,
      notes: (form.elements.namedItem("notes") as HTMLTextAreaElement).value,
    };

    const res = await fetch("/api/bridal-appointment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setStatus(res.ok ? "success" : "error");
  }

  if (status === "success") {
    return (
      <div className="bg-champagne border border-brand/30 rounded-xl p-8 text-center">
        <p className="font-heading text-xl font-semibold text-brand mb-2">
          Appointment Request Received
        </p>
        <p className="text-text-muted text-sm">
          We&apos;ll contact you within one business day to confirm your bridal appointment.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="b-name" className="block text-sm font-medium text-text mb-1">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="b-name"
            name="name"
            type="text"
            required
            className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>
        <div>
          <label htmlFor="b-phone" className="block text-sm font-medium text-text mb-1">
            Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id="b-phone"
            name="phone"
            type="tel"
            required
            className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>
      </div>
      <div>
        <label htmlFor="b-email" className="block text-sm font-medium text-text mb-1">
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          id="b-email"
          name="email"
          type="email"
          required
          className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="b-date" className="block text-sm font-medium text-text mb-1">
            Preferred Date
          </label>
          <input
            id="b-date"
            name="date"
            type="date"
            className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>
        <div>
          <label htmlFor="b-gown" className="block text-sm font-medium text-text mb-1">
            Gown Style
          </label>
          <select
            id="b-gown"
            name="gownStyle"
            className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
          >
            <option value="">Select style…</option>
            <option>Strapless</option>
            <option>A-line</option>
            <option>Mermaid / Bodycon</option>
            <option>Ball gown</option>
            <option>Low-back</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="b-notes" className="block text-sm font-medium text-text mb-1">
          Notes (optional)
        </label>
        <textarea
          id="b-notes"
          name="notes"
          rows={4}
          className="w-full border border-champagne rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand resize-none"
          placeholder="Wedding date, any special sizing needs, etc."
        />
      </div>
      {status === "error" && (
        <p className="text-red-600 text-sm">Something went wrong. Please call us directly.</p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-brand text-white font-semibold py-3 rounded-lg hover:bg-brand-light transition-colors disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Request Bridal Appointment"}
      </button>
    </form>
  );
}

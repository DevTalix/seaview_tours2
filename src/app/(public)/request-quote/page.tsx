"use client";

import { useState } from "react";

export default function RequestQuotePage() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    destination: "",
    duration: "",
    groupSize: "",
    details: "",
  });
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    setDone(true);
  }

  if (done) {
    return (
      <section className="site-container section-padding">
        <div className="card-surface mx-auto max-w-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-deep-slate">Request received!</h1>
          <p className="mt-2 text-sm text-slate-600">
            Our team will prepare your personalized quotation and send it via
            email or WhatsApp shortly.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            Tailor Your Trip
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">Request a Quote</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Want a custom tour, group trip, different duration, or special
            arrangement? Tell us what you need and we will prepare a tailored
            quotation.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container mx-auto max-w-2xl">
          <form onSubmit={handleSubmit} className="card-surface grid gap-4 p-6 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-600">Full name</label>
              <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600">Phone / WhatsApp</label>
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-600">Email</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-600">Tour or destination</label>
              <input required value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })}
                placeholder="e.g. Bwindi Gorilla Trekking, Murchison Falls..."
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600">Preferred duration</label>
              <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })}
                placeholder="e.g. 4 days" className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600">Group size</label>
              <input value={form.groupSize} onChange={(e) => setForm({ ...form, groupSize: e.target.value })}
                placeholder="e.g. 6 travellers" className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-600">Special requests / details</label>
              <textarea rows={4} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })}
                className="mt-1 w-full rounded-lg border border-border-slate px-3 py-2 text-sm" />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={loading} className="btn-primary-orange w-full text-sm sm:w-auto">
                {loading ? "Submitting..." : "Submit Quote Request"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
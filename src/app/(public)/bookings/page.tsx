"use client";

import { useState } from "react";
import Link from "next/link";

const SERVICES = [
  "Car Hire",
  "Tours & Travel",
  "Travel Document Processing",
  "Airport Transfers",
  "Other",
];

export default function BookingsPage() {
  const [form, setForm] = useState({
    service: "Car Hire",
    otherService: "",
    fullName: "",
    phone: "",
    email: "",
    travelDate: "",
    travellers: 1,
    requirements: "",
  });
  const [reference, setReference] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const chosenService =
      form.service === "Other" ? form.otherService.trim() || "Other" : form.service;

    if (!form.fullName || !form.phone || !form.email || !form.travelDate) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemType: form.service === "Tours & Travel" ? "tour" : "car",
          itemName: chosenService,
          fullName: form.fullName,
          phone: form.phone,
          email: form.email,
          travelDate: form.travelDate,
          travellers: form.travellers,
          requirements: form.requirements,
          amountUsd: 0,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setReference(data.reference);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (reference) {
    return (
      <section className="section-padding bg-soft-mist">
        <div className="site-container mx-auto max-w-lg">
          <div className="card-surface p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-2xl text-emerald-600">
              ✓
            </div>
            <h1 className="mt-4 text-2xl font-bold text-deep-slate">
              Booking received!
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Thank you, {form.fullName}. Your booking reference is:
            </p>
            <p className="mt-2 font-mono text-lg font-bold text-brand-cyan">
              {reference}
            </p>
            <p className="mt-3 text-sm text-slate-600">
              Our team will review your request and contact you shortly to
              confirm availability and payment.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/" className="btn-primary-orange">
                Back to Home
              </Link>
              <Link
                href="/services"
                className="rounded-lg border border-border-slate px-5 py-2 text-sm font-semibold text-deep-slate hover:border-brand-cyan"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            Bookings
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">
            Start Your Booking
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Select the service you need, fill in your details, and our team will
            confirm your reservation.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container mx-auto max-w-2xl">
          <form
            onSubmit={handleSubmit}
            className="card-surface grid gap-4 p-6 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-600">
                Select service *
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate bg-white px-3 text-sm"
              >
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {form.service === "Other" && (
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-600">
                  Please specify the service *
                </label>
                <input
                  required
                  value={form.otherService}
                  onChange={(e) =>
                    setForm({ ...form, otherService: e.target.value })
                  }
                  placeholder="Describe the service you need"
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
                />
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-slate-600">
                Full name *
              </label>
              <input
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Phone / WhatsApp *
              </label>
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-600">
                Email *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Travel date *
              </label>
              <input
                type="date"
                required
                value={form.travelDate}
                onChange={(e) =>
                  setForm({ ...form, travelDate: e.target.value })
                }
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Number of travellers
              </label>
              <input
                type="number"
                min={1}
                value={form.travellers}
                onChange={(e) =>
                  setForm({ ...form, travellers: Number(e.target.value) })
                }
                className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-600">
                Other requirements
              </label>
              <textarea
                rows={3}
                value={form.requirements}
                onChange={(e) =>
                  setForm({ ...form, requirements: e.target.value })
                }
                placeholder="Pick-up location, preferred vehicle, special requests, etc."
                className="mt-1 w-full rounded-lg border border-border-slate px-3 py-2 text-sm"
              />
            </div>

            {error && (
              <p className="sm:col-span-2 text-sm text-urgency-crimson">
                {error}
              </p>
            )}

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary-orange w-full text-sm"
              >
                {loading ? "Submitting..." : "Submit Booking"}
              </button>
              <p className="mt-2 text-xs text-slate-500">
                By submitting, you agree to Sea View Tours & Travel contacting
                you to coordinate your booking.
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
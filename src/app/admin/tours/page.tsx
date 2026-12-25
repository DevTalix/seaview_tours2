"use client";

import { useEffect, useState } from "react";
import type { Tour } from "@/lib/db";

const emptyForm = {
  area: "",
  days: 3,
  description: "",
  priceUsd: 0,
  image: "",
  itinerary: "",
};

export default function AdminToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/tours");
    setTours(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.url) {
      setForm((f) => ({ ...f, image: data.url }));
    }
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.area || !form.image || !form.priceUsd) {
      alert("Area, image and price are required.");
      return;
    }
    setLoading(true);
    if (editingId) {
      await fetch(`/api/admin/tours/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/admin/tours", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setLoading(false);
    resetForm();
    load();
  }

  function startEdit(tour: Tour) {
    setEditingId(tour.id);
    setForm({
      area: tour.area,
      days: tour.days,
      description: tour.description,
      priceUsd: tour.priceUsd,
      image: tour.image,
      itinerary: tour.itinerary,
    });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this tour?")) return;
    await fetch(`/api/admin/tours/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-deep-slate">Tours & Safaris</h1>
      <p className="mt-1 text-sm text-slate-500">
        Add, edit or remove safari packages shown on the public website.
      </p>

      <form onSubmit={handleSubmit} className="card-surface mt-6 grid gap-3 p-5 sm:grid-cols-2">
        <div>
          <label className="text-xs font-semibold text-slate-600">Area of safari</label>
          <input value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" placeholder="Murchison Falls" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Number of days</label>
          <input type="number" value={form.days} onChange={(e) => setForm({ ...form, days: Number(e.target.value) })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Tour image</label>
          <input type="file" accept="image/*" onChange={handleUpload}
            className="mt-1 block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-brand-cyan file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white" />
          {uploading && <p className="mt-1 text-xs text-slate-500">Uploading...</p>}
          {form.image && (
            <div className="mt-2 h-28 w-44 overflow-hidden rounded-lg border border-border-slate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={form.image} alt="Preview" className="h-full w-full object-cover" />
            </div>
          )}
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Brief description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={2} className="mt-1 w-full rounded-lg border border-border-slate px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Price (USD)</label>
          <input type="number" value={form.priceUsd} onChange={(e) => setForm({ ...form, priceUsd: Number(e.target.value) })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Itinerary</label>
          <textarea value={form.itinerary} onChange={(e) => setForm({ ...form, itinerary: e.target.value })}
            rows={5} className="mt-1 w-full rounded-lg border border-border-slate px-3 py-2 text-sm"
            placeholder={"Day 1: ...\nDay 2: ...\nDay 3: ..."} />
        </div>

        <div className="sm:col-span-2 flex gap-2">
          <button type="submit" disabled={loading} className="btn-primary-orange text-sm">
            {editingId ? "Save changes" : "Add tour"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-lg border border-border-slate px-4 text-sm">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tours.length === 0 && (
          <p className="text-sm text-slate-500">No tours yet. Add your first tour above.</p>
        )}
        {tours.map((tour) => (
          <div key={tour.id} className="card-surface overflow-hidden">
            <div className="aspect-[16/10] bg-soft-mist">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={tour.image} alt={tour.area} className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase text-brand-cyan">{tour.area}</p>
              <p className="mt-1 text-xs text-slate-500">{tour.days} days</p>
              <p className="mt-2 line-clamp-2 text-xs text-slate-500">{tour.description}</p>
              <p className="mt-2 font-bold text-deep-slate">${tour.priceUsd}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => startEdit(tour)} className="rounded-md border border-border-slate px-3 py-1.5 text-xs font-medium">Edit</button>
                <button onClick={() => handleDelete(tour.id)} className="rounded-md border border-urgency-crimson px-3 py-1.5 text-xs font-medium text-urgency-crimson">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
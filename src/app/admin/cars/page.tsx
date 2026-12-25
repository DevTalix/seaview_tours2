"use client";

import { useEffect, useState } from "react";
import type { Car } from "@/lib/db";

const emptyForm = {
  name: "",
  type: "Executive",
  image: "",
  description: "",
  seats: 5,
  transmission: "Automatic" as "Automatic" | "Manual",
  priceUsd: 0,
};

export default function AdminCarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/cars");
    setCars(await res.json());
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
    if (!form.name || !form.image || !form.priceUsd) {
      alert("Name, image and price are required.");
      return;
    }
    setLoading(true);
    if (editingId) {
      await fetch(`/api/admin/cars/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/admin/cars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setLoading(false);
    resetForm();
    load();
  }

  function startEdit(car: Car) {
    setEditingId(car.id);
    setForm({
      name: car.name,
      type: car.type,
      image: car.image,
      description: car.description,
      seats: car.seats,
      transmission: car.transmission,
      priceUsd: car.priceUsd,
    });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this car?")) return;
    await fetch(`/api/admin/cars/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-deep-slate">Cars</h1>
      <p className="mt-1 text-sm text-slate-500">
        Add, edit or remove cars shown on the public website.
      </p>

      <form onSubmit={handleSubmit} className="card-surface mt-6 grid gap-3 p-5 sm:grid-cols-2">
        <div>
          <label className="text-xs font-semibold text-slate-600">Name of car</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" placeholder="Toyota Alphard" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Type of car</label>
          <input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" placeholder="Executive / 4x4 SUV / Safari Van" />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Car image</label>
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
          <label className="text-xs font-semibold text-slate-600">Number of seats</label>
          <input type="number" value={form.seats} onChange={(e) => setForm({ ...form, seats: Number(e.target.value) })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Transmission</label>
          <select value={form.transmission} onChange={(e) => setForm({ ...form, transmission: e.target.value as "Automatic" | "Manual" })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm">
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Price per day (USD)</label>
          <input type="number" value={form.priceUsd} onChange={(e) => setForm({ ...form, priceUsd: Number(e.target.value) })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>

        <div className="sm:col-span-2 flex gap-2">
          <button type="submit" disabled={loading} className="btn-primary-orange text-sm">
            {editingId ? "Save changes" : "Add car"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-lg border border-border-slate px-4 text-sm">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cars.length === 0 && (
          <p className="text-sm text-slate-500">No cars yet. Add your first car above.</p>
        )}
        {cars.map((car) => (
          <div key={car.id} className="card-surface overflow-hidden">
            <div className="aspect-[16/10] bg-soft-mist">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={car.image} alt={car.name} className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase text-brand-cyan">{car.type}</p>
              <h3 className="mt-1 font-bold text-deep-slate">{car.name}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">{car.description}</p>
              <p className="mt-2 text-xs text-slate-500">{car.seats} seats · {car.transmission}</p>
              <p className="mt-1 font-bold text-deep-slate">${car.priceUsd} / day</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => startEdit(car)} className="rounded-md border border-border-slate px-3 py-1.5 text-xs font-medium">Edit</button>
                <button onClick={() => handleDelete(car.id)} className="rounded-md border border-urgency-crimson px-3 py-1.5 text-xs font-medium text-urgency-crimson">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
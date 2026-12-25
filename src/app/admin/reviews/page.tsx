"use client";

import { useEffect, useState } from "react";
import type { Review } from "@/lib/db";
import { Star } from "lucide-react";

const emptyForm = {
  name: "",
  image: "",
  rating: 5,
  text: "",
  approved: true,
};

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/reviews");
    setReviews(await res.json());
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
    if (data.url) setForm((f) => ({ ...f, image: data.url }));
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.text) {
      alert("Name and review text are required.");
      return;
    }
    setLoading(true);
    if (editingId) {
      await fetch(`/api/admin/reviews/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/admin/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setLoading(false);
    resetForm();
    load();
  }

  function startEdit(review: Review) {
    setEditingId(review.id);
    setForm({
      name: review.name,
      image: review.image,
      rating: review.rating,
      text: review.text,
      approved: review.approved,
    });
  }

  async function toggleApproved(review: Review) {
    await fetch(`/api/admin/reviews/${review.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved: !review.approved }),
    });
    load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this review?")) return;
    await fetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-deep-slate">Testimonials & Reviews</h1>
      <p className="mt-1 text-sm text-slate-500">
        Add, edit, approve or remove customer reviews.
      </p>

      <form onSubmit={handleSubmit} className="card-surface mt-6 grid gap-3 p-5 sm:grid-cols-2">
        <div>
          <label className="text-xs font-semibold text-slate-600">Customer name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Rating (1–5)</label>
          <select value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm">
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Review image</label>
          <input type="file" accept="image/*" onChange={handleUpload}
            className="mt-1 block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-brand-cyan file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white" />
          {uploading && <p className="mt-1 text-xs text-slate-500">Uploading...</p>}
          {form.image && (
            <div className="mt-2 h-24 w-24 overflow-hidden rounded-full border border-border-slate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={form.image} alt="Preview" className="h-full w-full object-cover" />
            </div>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Review text</label>
          <textarea rows={3} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })}
            className="mt-1 w-full rounded-lg border border-border-slate px-3 py-2 text-sm" />
        </div>

        <div className="sm:col-span-2 flex items-center gap-2">
          <input id="approved" type="checkbox" checked={form.approved}
            onChange={(e) => setForm({ ...form, approved: e.target.checked })} />
          <label htmlFor="approved" className="text-sm text-slate-600">Approved (visible on public site)</label>
        </div>

        <div className="sm:col-span-2 flex gap-2">
          <button type="submit" disabled={loading} className="btn-primary-orange text-sm">
            {editingId ? "Save changes" : "Add review"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-lg border border-border-slate px-4 text-sm">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.length === 0 && (
          <p className="text-sm text-slate-500">No reviews yet.</p>
        )}
        {reviews.map((r) => (
          <div key={r.id} className="card-surface p-4">
            <div className="flex items-center gap-3">
              {r.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={r.image} alt={r.name} className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-cyan/10 text-sm font-bold text-brand-cyan">
                  {r.name.slice(0, 1).toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-bold text-deep-slate">{r.name}</p>
                <div className="flex gap-0.5 text-action-orange">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">{r.text}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                r.approved ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
              }`}>
                {r.approved ? "Approved" : "Pending"}
              </span>
              <button onClick={() => toggleApproved(r)}
                className="rounded-md border border-border-slate px-2.5 py-1 text-xs font-medium">
                {r.approved ? "Unapprove" : "Approve"}
              </button>
              <button onClick={() => startEdit(r)}
                className="rounded-md border border-border-slate px-2.5 py-1 text-xs font-medium">Edit</button>
              <button onClick={() => handleDelete(r.id)}
                className="rounded-md border border-urgency-crimson px-2.5 py-1 text-xs font-medium text-urgency-crimson">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
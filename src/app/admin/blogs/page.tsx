"use client";

import { useEffect, useState } from "react";
import type { Blog } from "@/lib/db";

const emptyForm = {
  title: "",
  image: "",
  category: "Destinations",
  author: "",
  excerpt: "",
  content: "",
  seoTitle: "",
  seoMeta: "",
  status: "Draft" as "Draft" | "Published",
  publishDate: new Date().toISOString().slice(0, 10),
};

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/blogs");
    setBlogs(await res.json());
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
    if (!form.title || !form.content) {
      alert("Title and content are required.");
      return;
    }
    setLoading(true);
    if (editingId) {
      await fetch(`/api/admin/blogs/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/admin/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setLoading(false);
    resetForm();
    load();
  }

  function startEdit(blog: Blog) {
    setEditingId(blog.id);
    setForm({
      title: blog.title,
      image: blog.image,
      category: blog.category,
      author: blog.author,
      excerpt: blog.excerpt,
      content: blog.content,
      seoTitle: blog.seoTitle,
      seoMeta: blog.seoMeta,
      status: blog.status,
      publishDate: blog.publishDate,
    });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this blog post?")) return;
    await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-deep-slate">Blog Posts</h1>
      <p className="mt-1 text-sm text-slate-500">
        Create and manage travel guides and blog articles.
      </p>

      <form onSubmit={handleSubmit} className="card-surface mt-6 grid gap-3 p-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Blog title</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Featured image</label>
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

        <div>
          <label className="text-xs font-semibold text-slate-600">Category</label>
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm">
            <option>Destinations</option>
            <option>Travel Tips</option>
            <option>Travel Guides</option>
            <option>Travel News</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Author</label>
          <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Short description / Excerpt</label>
          <textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className="mt-1 w-full rounded-lg border border-border-slate px-3 py-2 text-sm" />
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Blog content</label>
          <textarea rows={8} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="mt-1 w-full rounded-lg border border-border-slate px-3 py-2 text-sm" />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">SEO title</label>
          <input value={form.seoTitle} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">SEO meta description</label>
          <input value={form.seoMeta} onChange={(e) => setForm({ ...form, seoMeta: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Publication status</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "Draft" | "Published" })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm">
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Publish date</label>
          <input type="date" value={form.publishDate} onChange={(e) => setForm({ ...form, publishDate: e.target.value })}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm" />
        </div>

        <div className="sm:col-span-2 flex gap-2">
          <button type="submit" disabled={loading} className="btn-primary-orange text-sm">
            {editingId ? "Save changes" : "Add blog post"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-lg border border-border-slate px-4 text-sm">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.length === 0 && (
          <p className="text-sm text-slate-500">No blog posts yet.</p>
        )}
        {blogs.map((blog) => (
          <div key={blog.id} className="card-surface overflow-hidden">
            <div className="aspect-[16/10] bg-soft-mist">
              {blog.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={blog.image} alt={blog.title} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-slate-400">No image</div>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2">
                <span className="rounded bg-brand-cyan/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-brand-cyan">
                  {blog.category}
                </span>
                <span className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${
                  blog.status === "Published" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                }`}>
                  {blog.status}
                </span>
              </div>
              <h3 className="mt-2 font-bold text-deep-slate">{blog.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">{blog.excerpt}</p>
              <p className="mt-2 text-xs text-slate-500">{blog.author} · {blog.publishDate}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => startEdit(blog)} className="rounded-md border border-border-slate px-3 py-1.5 text-xs font-medium">Edit</button>
                <button onClick={() => handleDelete(blog.id)} className="rounded-md border border-urgency-crimson px-3 py-1.5 text-xs font-medium text-urgency-crimson">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
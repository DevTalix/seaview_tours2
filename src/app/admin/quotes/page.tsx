"use client";

import { useEffect, useMemo, useState } from "react";
import type { Quote } from "@/lib/db";

const STATUSES = ["New", "Sent", "Accepted"] as const;

export default function AdminQuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState<Quote | null>(null);

  async function load() {
    const res = await fetch("/api/admin/quotes");
    setQuotes(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    return quotes.filter((q) => {
      const matchesQuery =
        !query ||
        q.fullName.toLowerCase().includes(query.toLowerCase()) ||
        q.destination.toLowerCase().includes(query.toLowerCase()) ||
        q.email.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || q.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [quotes, query, statusFilter]);

  async function updateStatus(id: string, status: Quote["status"]) {
    await fetch(`/api/admin/quotes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this quote request?")) return;
    await fetch(`/api/admin/quotes/${id}`, { method: "DELETE" });
    setSelected(null);
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-deep-slate">Quote Requests</h1>
      <p className="mt-1 text-sm text-slate-500">
        Custom trip inquiries submitted by customers.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, destination, email..."
          className="min-h-[44px] flex-1 rounded-lg border border-border-slate bg-white px-3 text-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="min-h-[44px] rounded-lg border border-border-slate bg-white px-3 text-sm"
        >
          <option value="All">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 max-w-full overflow-x-auto rounded-lg border border-border-slate bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-slate bg-soft-mist text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2">Customer</th>
              <th className="px-3 py-2">Destination</th>
              <th className="px-3 py-2">Duration</th>
              <th className="px-3 py-2">Group</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-center text-slate-500">
                  No quote requests yet.
                </td>
              </tr>
            )}
            {filtered.map((q) => (
              <tr key={q.id} className="border-b border-border-slate last:border-0">
                <td className="px-3 py-2">
                  <p className="font-medium text-deep-slate">{q.fullName}</p>
                  <p className="text-xs text-slate-500">{q.phone}</p>
                </td>
                <td className="px-3 py-2">{q.destination}</td>
                <td className="px-3 py-2 text-xs">{q.duration}</td>
                <td className="px-3 py-2 text-xs">{q.groupSize}</td>
                <td className="px-3 py-2">
                  <select
                    value={q.status}
                    onChange={(e) => updateStatus(q.id, e.target.value as Quote["status"])}
                    className="rounded border border-border-slate px-2 py-1 text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td className="px-3 py-2">
                  <button
                    onClick={() => setSelected(q)}
                    className="rounded border border-border-slate px-2 py-1 text-xs hover:bg-soft-mist"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-deep-slate/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-deep-slate">Quote Request</h2>
              <button onClick={() => setSelected(null)} className="text-sm text-slate-500">Close</button>
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p><strong>Name:</strong> {selected.fullName}</p>
              <p><strong>Phone:</strong> {selected.phone}</p>
              <p><strong>Email:</strong> {selected.email}</p>
              <p><strong>Destination:</strong> {selected.destination}</p>
              <p><strong>Duration:</strong> {selected.duration}</p>
              <p><strong>Group size:</strong> {selected.groupSize}</p>
              <p><strong>Details:</strong> {selected.details || "None"}</p>
              <p><strong>Submitted:</strong> {new Date(selected.createdAt).toLocaleString()}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                  `Hello ${selected.fullName}, thank you for requesting a quote for ${selected.destination}. Here is your personalized quotation:`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-whatsapp px-4 py-2 text-sm font-medium text-deep-slate"
              >
                Send quotation via WhatsApp
              </a>
              <button
                onClick={() => handleDelete(selected.id)}
                className="rounded-lg border border-urgency-crimson px-4 py-2 text-sm font-medium text-urgency-crimson"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
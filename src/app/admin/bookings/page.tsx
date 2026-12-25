"use client";

import { useEffect, useMemo, useState } from "react";
import type { Booking } from "@/lib/db";

const STATUSES = ["Pending", "Confirmed", "Cancelled", "Completed"] as const;

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState<Booking | null>(null);

  async function load() {
    const res = await fetch("/api/admin/bookings");
    setBookings(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchesQuery =
        !query ||
        b.fullName.toLowerCase().includes(query.toLowerCase()) ||
        b.itemName.toLowerCase().includes(query.toLowerCase()) ||
        b.reference.toLowerCase().includes(query.toLowerCase()) ||
        b.email.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || b.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [bookings, query, statusFilter]);

  async function updateBooking(id: string, patch: Partial<Booking>) {
    await fetch(`/api/admin/bookings/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    load();
    if (selected?.id === id) {
      setSelected({ ...selected, ...patch } as Booking);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this booking?")) return;
    await fetch(`/api/admin/bookings/${id}`, { method: "DELETE" });
    setSelected(null);
    load();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-deep-slate">Bookings</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage customer bookings, statuses, and payments.
          </p>
        </div>
        <a
          href="/api/admin/bookings?format=csv"
          className="rounded-lg border border-border-slate bg-white px-4 py-2 text-sm font-medium text-deep-slate hover:bg-soft-mist"
        >
          Export CSV
        </a>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, item, reference, email..."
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
              <th className="px-3 py-2">Ref</th>
              <th className="px-3 py-2">Customer</th>
              <th className="px-3 py-2">Item</th>
              <th className="px-3 py-2">Date</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Amount</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-center text-slate-500">
                  No bookings yet.
                </td>
              </tr>
            )}
            {filtered.map((b) => (
              <tr key={b.id} className="border-b border-border-slate last:border-0">
                <td className="px-3 py-2 font-mono text-xs">{b.reference}</td>
                <td className="px-3 py-2">
                  <p className="font-medium text-deep-slate">{b.fullName}</p>
                  <p className="text-xs text-slate-500">{b.phone}</p>
                </td>
                <td className="px-3 py-2">
                  <p>{b.itemName}</p>
                  <p className="text-xs text-slate-500">{b.itemType}</p>
                </td>
                <td className="px-3 py-2 text-xs">{b.travelDate}</td>
                <td className="px-3 py-2">
                  <select
                    value={b.status}
                    onChange={(e) => updateBooking(b.id, { status: e.target.value as Booking["status"] })}
                    className="rounded border border-border-slate px-2 py-1 text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td className="px-3 py-2 text-xs">
                  ${b.amountUsd} / paid ${b.amountPaidUsd}
                </td>
                <td className="px-3 py-2">
                  <button
                    onClick={() => setSelected(b)}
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
              <h2 className="text-lg font-bold text-deep-slate">
                Booking {selected.reference}
              </h2>
              <button onClick={() => setSelected(null)} className="text-sm text-slate-500">Close</button>
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p><strong>Customer:</strong> {selected.fullName}</p>
              <p><strong>Phone:</strong> {selected.phone}</p>
              <p><strong>Email:</strong> {selected.email}</p>
              <p><strong>Item:</strong> {selected.itemName} ({selected.itemType})</p>
              <p><strong>Travel date:</strong> {selected.travelDate}</p>
              <p><strong>Travellers:</strong> {selected.travellers}</p>
              <p><strong>Requirements:</strong> {selected.requirements || "None"}</p>
              <p><strong>Created:</strong> {new Date(selected.createdAt).toLocaleString()}</p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-600">Amount (USD)</label>
                <input
                  type="number"
                  value={selected.amountUsd}
                  onChange={(e) =>
                    setSelected({ ...selected, amountUsd: Number(e.target.value) })
                  }
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Amount paid (USD)</label>
                <input
                  type="number"
                  value={selected.amountPaidUsd}
                  onChange={(e) =>
                    setSelected({ ...selected, amountPaidUsd: Number(e.target.value) })
                  }
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={() =>
                  updateBooking(selected.id, {
                    amountUsd: selected.amountUsd,
                    amountPaidUsd: selected.amountPaidUsd,
                  })
                }
                className="btn-primary-orange text-sm"
              >
                Save payment
              </button>
              <a
                href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-whatsapp px-4 py-2 text-sm font-medium text-deep-slate"
              >
                WhatsApp customer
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
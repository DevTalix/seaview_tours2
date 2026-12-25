import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function POST(req: Request) {
  const b = await req.json();
  const id = crypto.randomUUID();
  const reference = "SV-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  await pool.query(
    `INSERT INTO bookings (id, reference, item_type, item_name, full_name, phone, email, travel_date, travellers, requirements, status, amount_usd, amount_paid_usd, created_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
    [id, reference, b.itemType === "tour" ? "tour" : "car", b.itemName || "", b.fullName || "", b.phone || "", b.email || "", b.travelDate || "", Number(b.travellers) || 1, b.requirements || "", "Pending", Number(b.amountUsd) || 0, 0, new Date().toISOString()]
  );
  return NextResponse.json({ id, reference }, { status: 201 });
}
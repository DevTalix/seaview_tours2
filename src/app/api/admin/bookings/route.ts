import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const r = await pool.query("SELECT * FROM bookings ORDER BY created_at DESC");
  const bookings = r.rows.map(row => ({
    id: row.id, reference: row.reference, itemType: row.item_type, itemName: row.item_name,
    fullName: row.full_name, phone: row.phone, email: row.email, travelDate: row.travel_date,
    travellers: row.travellers, requirements: row.requirements, status: row.status,
    amountUsd: row.amount_usd, amountPaidUsd: row.amount_paid_usd, createdAt: row.created_at,
  }));

  if (searchParams.get("format") === "csv") {
    const header = "Reference,Type,Item,Full Name,Phone,Email,Travel Date,Travellers,Status,Amount USD,Paid USD,Created\n";
    const rows = bookings.map(b => [b.reference,b.itemType,b.itemName,b.fullName,b.phone,b.email,b.travelDate,b.travellers,b.status,b.amountUsd,b.amountPaidUsd,b.createdAt].map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
    return new NextResponse(header + rows, {
      headers: { "Content-Type": "text/csv", "Content-Disposition": "attachment; filename=bookings.csv" },
    });
  }
  return NextResponse.json(bookings);
}
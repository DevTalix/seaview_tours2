import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET() {
  const r = await pool.query("SELECT * FROM quotes ORDER BY created_at DESC");
  return NextResponse.json(r.rows.map(row => ({
    id: row.id, fullName: row.full_name, phone: row.phone, email: row.email,
    destination: row.destination, duration: row.duration, groupSize: row.group_size,
    details: row.details, status: row.status, createdAt: row.created_at,
  })));
}
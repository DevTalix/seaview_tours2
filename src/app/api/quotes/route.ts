import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function POST(req: Request) {
  const b = await req.json();
  const id = crypto.randomUUID();
  await pool.query(
    `INSERT INTO quotes (id, full_name, phone, email, destination, duration, group_size, details, status, created_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
    [id, b.fullName || "", b.phone || "", b.email || "", b.destination || "", b.duration || "", b.groupSize || "", b.details || "", "New", new Date().toISOString()]
  );
  return NextResponse.json({ id }, { status: 201 });
}
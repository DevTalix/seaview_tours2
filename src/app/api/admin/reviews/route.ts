import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET() {
  const r = await pool.query("SELECT * FROM reviews");
  return NextResponse.json(r.rows.map(row => ({
    id: row.id, name: row.name, image: row.image, rating: row.rating, text: row.text, approved: row.approved,
  })));
}

export async function POST(req: Request) {
  const b = await req.json();
  const id = crypto.randomUUID();
  await pool.query(
    "INSERT INTO reviews (id, name, image, rating, text, approved) VALUES ($1,$2,$3,$4,$5,$6)",
    [id, b.name || "", b.image || "", Number(b.rating) || 5, b.text || "", Boolean(b.approved)]
  );
  return NextResponse.json({ id }, { status: 201 });
}
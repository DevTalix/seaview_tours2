import { NextResponse } from "next/server";
import { pool, slugify } from "@/lib/db";

export async function GET() {
  const r = await pool.query("SELECT * FROM tours ORDER BY area");
  return NextResponse.json(r.rows.map(row => ({
    id: row.id, slug: row.slug, area: row.area, days: row.days,
    description: row.description, priceUsd: row.price_usd,
    image: row.image, itinerary: row.itinerary,
  })));
}

export async function POST(req: Request) {
  const b = await req.json();
  const id = crypto.randomUUID();
  await pool.query(
    `INSERT INTO tours (id, slug, area, days, description, price_usd, image, itinerary)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [id, slugify(b.area), b.area, Number(b.days), b.description, Number(b.priceUsd), b.image, b.itinerary]
  );
  return NextResponse.json({ id, ...b }, { status: 201 });
}
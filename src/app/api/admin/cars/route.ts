import { NextResponse } from "next/server";
import { pool, slugify } from "@/lib/db";

export async function GET() {
  const r = await pool.query("SELECT * FROM cars ORDER BY name");
  return NextResponse.json(r.rows.map(row => ({
    id: row.id, slug: row.slug, name: row.name, type: row.type,
    image: row.image, description: row.description, seats: row.seats,
    transmission: row.transmission, priceUsd: row.price_usd,
  })));
}

export async function POST(req: Request) {
  const b = await req.json();
  const id = crypto.randomUUID();
  await pool.query(
    `INSERT INTO cars (id, slug, name, type, image, description, seats, transmission, price_usd)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
    [id, slugify(b.name), b.name, b.type, b.image, b.description, Number(b.seats), b.transmission, Number(b.priceUsd)]
  );
  return NextResponse.json({ id, ...b }, { status: 201 });
}
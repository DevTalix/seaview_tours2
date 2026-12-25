import { NextResponse } from "next/server";
import { pool, slugify } from "@/lib/db";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = await req.json();
  await pool.query(
    `UPDATE tours SET slug=$1, area=$2, days=$3, description=$4, price_usd=$5, image=$6, itinerary=$7 WHERE id=$8`,
    [slugify(b.area), b.area, Number(b.days), b.description, Number(b.priceUsd), b.image, b.itinerary, id]
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await pool.query("DELETE FROM tours WHERE id=$1", [id]);
  return NextResponse.json({ ok: true });
}
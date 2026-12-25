import { NextResponse } from "next/server";
import { pool, slugify } from "@/lib/db";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = await req.json();
  await pool.query(
    `UPDATE cars SET slug=$1, name=$2, type=$3, image=$4, description=$5, seats=$6, transmission=$7, price_usd=$8 WHERE id=$9`,
    [slugify(b.name), b.name, b.type, b.image, b.description, Number(b.seats), b.transmission, Number(b.priceUsd), id]
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await pool.query("DELETE FROM cars WHERE id=$1", [id]);
  return NextResponse.json({ ok: true });
}
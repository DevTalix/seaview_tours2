import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = await req.json();
  await pool.query(
    "UPDATE reviews SET name=COALESCE($1,name), image=COALESCE($2,image), rating=COALESCE($3,rating), text=COALESCE($4,text), approved=COALESCE($5,approved) WHERE id=$6",
    [b.name, b.image, b.rating, b.text, b.approved, id]
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await pool.query("DELETE FROM reviews WHERE id=$1", [id]);
  return NextResponse.json({ ok: true });
}
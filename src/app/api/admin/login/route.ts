import { NextResponse } from "next/server";
import { verifyCredentials, setAdminCookie } from "@/lib/auth";

export async function POST(req: Request) {
  const { username, password } = await req.json();

  if (verifyCredentials(username || "", password || "")) {
    await setAdminCookie();
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ ok: false, error: "Invalid username or password" }, { status: 401 });
}
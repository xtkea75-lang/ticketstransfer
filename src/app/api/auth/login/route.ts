import { NextResponse } from "next/server";
import { signSession, setCookie } from "@/lib/auth";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Invalid" }, { status: 401 });
  }
  const token = await signSession({ email });
  setCookie(token);
  return NextResponse.json({ ok: true });
}

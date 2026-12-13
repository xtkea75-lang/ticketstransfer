import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const types = await prisma.ticketType.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json(types);
}

export async function POST(req: Request) {
  const { name, amount } = await req.json();
  if (!name) return NextResponse.json({ error: "Name required" }, { status: 400 });
  const t = await prisma.ticketType.create({ data: { name, amount: Number(amount) || 0 } });
  return NextResponse.json(t);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.ticketType.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

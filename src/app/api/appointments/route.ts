import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { appointmentCreateSchema } from "@/lib/validation";
import { getClientIp, rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rl = rateLimit(`appointments:${ip}`, 8, 10 * 60 * 1000); // 8 requests / 10 min

  if (!rl.ok) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Inténtalo más tarde." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((rl.retryAfterMs ?? 0) / 1000)) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parsed = appointmentCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos", details: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const data = parsed.data;

  const created = await prisma.appointmentRequest.create({
    data: {
      fullName: data.fullName,
      phone: data.phone,
      email: data.email || null,
      service: data.service,
      preferredDate: data.preferredDate || null,
      message: data.message || null
    },
    select: { id: true, createdAt: true }
  });

  return NextResponse.json(
    { ok: true, id: created.id, createdAt: created.createdAt },
    { status: 201 }
  );
}
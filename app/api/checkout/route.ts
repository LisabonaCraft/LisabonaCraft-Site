import { NextResponse } from "next/server";
export async function POST() {
  return NextResponse.json({ ok: true, message: "Simulação de checkout: ligar ao Stripe aqui." });
}

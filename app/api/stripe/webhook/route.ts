import { NextResponse } from "next/server";
export async function POST() {
  // Aqui validas o webhook do Stripe e aplicas perks.
  return NextResponse.json({ received: true });
}

// app/api/pix/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { customer, amount } = await req.json();

  try {
    // Envia os dados para o endpoint real que gera o PIX
    const response = await fetch("https://botgrupo.lummen-app.com/api/webhook/pix-produto-2", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer, amount }),
    });

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("❌ Erro ao gerar PIX:", error);
    return NextResponse.json({ error: "Erro ao gerar PIX" }, { status: 500 });
  }
}

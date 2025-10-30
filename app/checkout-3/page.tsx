"use client";

import { CheckoutForm } from "./componetsCheckout3/CheckoutForm";
import { CheckoutSummary } from "./componetsCheckout3/CheckoutSummary";
import { LimitedOffer } from "./componetsCheckout3/limited-offer";
import { DUMMY_CART } from "./componetsCheckout3/data/cart-data";
import SecuredPurchase from "./componetsCheckout3/SecuredPurchase"; // 👈 importa o novo componente

export default function CheckoutPage() {
  // 🧮 Cálculo do total (sem frete)
  const subtotal = DUMMY_CART.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = 0; // 🟢 Frete sempre grátis
  const total = subtotal; // 🟢 O total é apenas o subtotal

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 flex flex-col items-center gap-8">
      {/* Oferta no topo */}
      <div className="w-full max-w-3xl">
        <LimitedOffer />
      </div>

      {/* Checkout + Resumo lado a lado */}
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        <CheckoutForm total={total} onConfirm={(data) => console.log("dados:", data)} />
        <CheckoutSummary cart={DUMMY_CART} />
      </div>

      {/* 🔒 Faixa de compra segura */}
      <div className="w-full max-w-4xl">
        <SecuredPurchase />
      </div>
    </div>
  );
}

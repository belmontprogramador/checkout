"use client";

import { CheckoutForm } from "./componetsCheckout2/CheckoutForm";
import { CheckoutSummary } from "./componetsCheckout2/CheckoutSummary";
import { LimitedOffer } from "./componetsCheckout2/limited-offer";
import { DUMMY_CART } from "./componetsCheckout2/data/cart-data";
import SecuredPurchase from "./componetsCheckout2/SecuredPurchase"; // ✅ importe aqui

export default function CheckoutPage() {
  const subtotal = DUMMY_CART.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = 0;
  const total = subtotal;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 flex flex-col items-center gap-8">
      {/* Oferta no topo */}
      <div className="w-full max-w-3xl">
        <LimitedOffer />
      </div>

      {/* Checkout + Resumo */}
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        <CheckoutForm total={total} onConfirm={(data) => console.log("dados:", data)} />
        <CheckoutSummary cart={DUMMY_CART} />
      </div>

      {/* 🟢 Compra Segura */}
      <div className="w-full max-w-5xl">
        <SecuredPurchase />
      </div>
    </div>
  );
}

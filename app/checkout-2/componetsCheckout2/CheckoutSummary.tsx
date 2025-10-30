import React from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

function currencyBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  image: string;
}

interface CheckoutSummaryProps {
  cart: CartItem[];
}

export function CheckoutSummary({ cart }: CheckoutSummaryProps) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = 0; // 🟢 Frete sempre grátis
  const total = subtotal + shipping;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumo do pedido</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <img src={item.image} alt={item.name} className="w-10 h-10 rounded-md object-cover" />
              <span>{item.name} x {item.qty}</span>
            </div>
            <span>{currencyBRL(item.price * item.qty)}</span>
          </div>
        ))}

        <Separator />

        {/* 🟢 Exibe frete grátis fixo */}
        <div className="flex justify-between text-sm text-slate-600">
          <span>Frete</span>
          <span>Grátis</span>
        </div>

        <div className="flex justify-between font-semibold mt-2">
          <span>Total</span>
          <span>{currencyBRL(total)}</span>
        </div>
      </CardContent>

      <CardFooter className="text-xs text-slate-500">
        Pagamento seguro via PIX
      </CardFooter>
    </Card>
  );
}

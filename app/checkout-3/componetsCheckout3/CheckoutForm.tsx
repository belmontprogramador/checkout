"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, MapPin, User } from "lucide-react";
import { CheckoutPixModal } from "./CheckoutPixModal";

// ✅ Tipagem global para o Meta Pixel
declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    _fbq?: any;
  }
}
export {}; // evita erro TS de arquivo global

// ✅ Schema de validação
const checkoutSchema = z.object({
  firstName: z.string().min(1, "Nome é obrigatório"),
  lastName: z.string().min(1, "Sobrenome é obrigatório"),
  email: z.string().email("Email inválido"),
  address: z.string().min(5, "Endereço inválido"),
  city: z.string().min(1, "Cidade é obrigatória"),
  zip: z.string().min(4, "CEP inválido"),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

interface CheckoutFormProps {
  total: number;
  onConfirm: (data: CheckoutFormData) => void;
}

export function CheckoutForm({ total, onConfirm }: CheckoutFormProps) {
  const [showPix, setShowPix] = React.useState(false);
  const [payload, setPayload] = React.useState<string | null>(null);

  // 👇 Inicializa o Meta Pixel (executa uma vez quando o componente é montado)
  React.useEffect(() => {
    if (typeof window.fbq !== "function") {
      (function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
        if (f.fbq) return;
        n = function () {
          if ((n as any).callMethod) {
            (n as any).callMethod.apply(n, arguments);
          } else {
            (n as any).queue.push(arguments);
          }
        };
        (f as any).fbq = n;
        (f as any)._fbq = n;
        (n as any).push = n;
        (n as any).loaded = true;
        (n as any).version = "2.0";
        (n as any).queue = [];
        t = b.createElement(e);
        t.async = true;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(
        window,
        document,
        "script",
        "https://connect.facebook.net/en_US/fbevents.js"
      );
    }

    // ✅ Inicializa e envia o evento de "AddToCart"
    (window as any).fbq("init", "3537459143062343");
    (window as any).fbq("track", "AddToCart", {
      value: total,
      currency: "BRL",
    });
  }, [total]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  // ✅ Submissão do formulário
  async function onSubmit(data: CheckoutFormData) {
    try {
      const body = {
        value_cents: Math.round(total * 100), // 💰 converte para centavos
        expiration_time: 300, // ⏳ 5 minutos
      };

      const response = await fetch(
        "https://botgrupo.lummen-app.com/api/webhook/pix-produto-3",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      );

      if (!response.ok)
        throw new Error(`Erro ao gerar Pix: ${response.status}`);

      const result = await response.json();
      console.log("✅ PIX gerado com sucesso:", result);

      // 📊 Dispara evento de compra confirmada no Pixel
      (window as any).fbq("track", "Purchase", {
        value: total,
        currency: "BRL",
        content_name: "Pedido completo",
      });

      // 👉 Exibe o modal
      setPayload(result.copia_e_cola || result.payload || null);
      setShowPix(true);
    } catch (error) {
      console.error("❌ Erro ao gerar Pix:", error);
    }
  }

  return (
    <>
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" /> Dados do pedido
          </CardTitle>
          <p className="text-sm text-slate-500">
            Informações de cobrança e pagamento via PIX
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Dados pessoais */}
          <section>
            <h3 className="text-lg font-medium flex items-center gap-2">
              <User className="h-4 w-4" /> Dados pessoais
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label>Nome</Label>
                <Input {...register("firstName")} placeholder="Nome" />
                {errors.firstName && (
                  <p className="text-xs text-red-600">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              <div>
                <Label>Sobrenome</Label>
                <Input {...register("lastName")} placeholder="Sobrenome" />
                {errors.lastName && (
                  <p className="text-xs text-red-600">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
              <div className="sm:col-span-2">
                <Label>Email</Label>
                <Input {...register("email")} placeholder="email@exemplo.com" />
                {errors.email && (
                  <p className="text-xs text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          <Separator />

          {/* Endereço */}
          <section>
            <h3 className="text-lg font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Endereço de entrega
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Label>Endereço</Label>
                <Input
                  {...register("address")}
                  placeholder="Rua, número, complemento"
                />
                {errors.address && (
                  <p className="text-xs text-red-600">
                    {errors.address.message}
                  </p>
                )}
              </div>
              <div>
                <Label>Cidade</Label>
                <Input {...register("city")} placeholder="Cidade" />
                {errors.city && (
                  <p className="text-xs text-red-600">
                    {errors.city.message}
                  </p>
                )}
              </div>
              <div>
                <Label>CEP</Label>
                <Input {...register("zip")} placeholder="00000-000" />
                {errors.zip && (
                  <p className="text-xs text-red-600">{errors.zip.message}</p>
                )}
              </div>
            </div>
          </section>
        </CardContent>

        <CardFooter className="flex justify-end">
          <Button onClick={handleSubmit(onSubmit)} disabled={isSubmitting}>
            {isSubmitting
              ? "Gerando QR Code..."
              : `Pagar via PIX (${total.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })})`}
          </Button>
        </CardFooter>
      </Card>

      {/* Modal PIX */}
      <CheckoutPixModal
        open={showPix}
        onClose={() => setShowPix(false)}
        payload={payload}
        product={{
          name: "Pedido completo",
          price: total,
          image: "/images/pix.png",
        }}
      />
    </>
  );
}

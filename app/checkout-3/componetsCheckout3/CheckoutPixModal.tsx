"use client";

import React from "react";
import QRCode from "qrcode";
import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface PixModalProps {
  open: boolean;
  onClose: () => void;
  payload: string | null;
  product?: {
    name: string;
    price: number;
    image: string;
  };
}

function currencyBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function CheckoutPixModal({ open, onClose, payload, product }: PixModalProps) {
  const [qrSrc, setQrSrc] = React.useState<string>("");

  React.useEffect(() => {
    if (payload) {
      QRCode.toDataURL(payload, { width: 256, margin: 1 })
        .then(setQrSrc)
        .catch(console.error);
    } else {
      setQrSrc("");
    }
  }, [payload]);

  if (!payload) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="text-center text-lg font-semibold">
            Pagamento via PIX
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center justify-center space-y-4 mt-2">
          {/* Imagem e detalhes do produto */}
          {product && (
            <div className="flex flex-col items-center space-y-2">
              <div className="w-24 h-24 relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain rounded-md"
                />
              </div>
              <p className="font-medium text-slate-800 text-center">{product.name}</p>
              <p className="text-sm text-slate-600">{currencyBRL(product.price)}</p>
            </div>
          )}

          {/* QR Code */}
          {qrSrc ? (
            <img
              src={qrSrc}
              alt="QR Code PIX"
              className="w-52 h-52 border rounded-md shadow-sm"
            />
          ) : (
            <p className="text-sm text-slate-500">Gerando QR Code...</p>
          )}

          {/* Botão de copiar */}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              if (payload) {
                navigator.clipboard.writeText(payload);
                alert("Código PIX copiado!");
              }
            }}
          >
            Copiar código PIX
          </Button>

          <p className="text-xs text-slate-500 text-center leading-relaxed">
            Escaneie o QR Code com o app do seu banco ou cole o código PIX copiado.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

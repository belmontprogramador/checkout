"use client";

import { ShieldCheck, Lock, Smartphone, Globe } from "lucide-react";

export default function SecuredPurchase() {
  const items = [
    { icon: ShieldCheck, text: "Ambiente 100% seguro" },
    { icon: Lock, text: "Seus dados estão protegidos" },
    { icon: Smartphone, text: "Checkout rápido e mobile" },
    { icon: Globe, text: "Conexão criptografada (SSL)" },
  ];

  return (
    <div className="mt-8 border-t border-gray-200 pt-6">
      {/* Ícones de segurança */}
      <div className="flex flex-wrap justify-center gap-6 text-center text-sm text-gray-600">
        {items.map(({ icon: Icon, text }, index) => (
          <div
            key={index}
            className="flex items-center gap-2 bg-white shadow-sm rounded-2xl px-4 py-2 hover:shadow-md transition"
          >
            <Icon className="w-5 h-5 text-green-600" />
            <span>{text}</span>
          </div>
        ))}
      </div>

      {/* Logos de segurança */}
      <div className="mt-6 flex justify-center gap-6 opacity-90">
        <img
          src="/pix-logo.svg"
          alt="Pix"
          className="h-8 w-auto"
          loading="lazy"
        />
        <img
          src="/ssl-secure.png"
          alt="SSL"
          className="h-8 w-auto"
          loading="lazy"
        />
      </div>
    </div>
  );
}

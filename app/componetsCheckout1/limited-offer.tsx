"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function LimitedOffer() {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutos = 300 segundos
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      setExpired(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <Card className="bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg animate-pulse hover:animate-none">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          ⚡ Oferta Relâmpago!
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4">
        {expired ? (
          <div className="text-xl font-semibold text-gray-200">
            ⏰ Oferta Expirada
          </div>
        ) : (
          <>
            <div className="text-5xl font-mono tracking-widest">
              {formatTime(timeLeft)}
            </div>
            <p className="text-center text-sm text-white/80">
              Aproveite agora e garanta 100% de desconto no frete
              !
            </p>
            <Button
              variant="secondary"
              className="bg-white text-red-600 hover:bg-red-100 transition-all font-semibold"
            >
              Aproveitar Agora
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}

"use client";
import { useState } from "react";

const SERVER_IP = "(em breve disponível)";

export default function Page() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className="relative overflow-hidden">
      <div className="container py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-4 text-xs">
              <span className="inline-flex items-center rounded-full border px-3 py-1 font-medium">PT/EU</span>
              <span className="inline-flex items-center rounded-full border px-3 py-1 font-medium">RankUP</span>
              <span className="inline-flex items-center rounded-full border px-3 py-1 font-medium">24/7</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              LisabonaCraft — o verdadeiro espírito oldschool do RankUP.
            </h1>
            <p className="mt-4 text-lg text-neutral-700">
              Evolui de Recruta até Marechal, com economia, PvP, minas exclusivas e VIPs poderosos.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={copy} className="btn">Copiar IP: {SERVER_IP}{copied ? " ✓" : ""}</button>
              <a href="/vip" className="btn btn-primary">Ver Loja VIP</a>
            </div>
          </div>
          <div className="card">
            <div className="aspect-video w-full rounded-2xl bg-neutral-100 grid place-items-center text-neutral-400">
              <span>Banner / Gameplay</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
              <div className="card p-3">
                <div className="font-semibold">Latência</div>
                <div>PT/EU otimizada</div>
              </div>
              <div className="card p-3">
                <div className="font-semibold">Proteção</div>
                <div>Anti‑DDoS + Anti‑Cheat</div>
              </div>
              <div className="card p-3">
                <div className="font-semibold">Comunidade</div>
                <div>100% portuguesa</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

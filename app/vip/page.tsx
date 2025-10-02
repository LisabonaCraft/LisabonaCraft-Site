"use client";
const plans = [
  { id: "price_vip_infante", name: "VIP Infante", price: 5.99, perks: ["Kit Infante (Full VI)", "2 plots", "Acesso a mina Infante", "100.000€"] },
  { id: "price_vip_lusitano", name: "VIP Lusitano", price: 9.99, perks: ["Kit Lusitano (Full VIII)", "3 plots", "Minas VIP anteriores + Lusitano", "300.000€"] },
  { id: "price_vip_viriato", name: "VIP Viriato", price: 19.99, perks: ["Kit Viriato (Full X)", "4 plots", "Todas as minas (Ranks + VIPs)", "500.000€"] },
];
function checkout(id: string) {
  alert(`Simulação de checkout: ${id}. Depois ligamos ao Stripe.`);
}
export const metadata = { title: "Loja VIP — LisabonaCraft" };
export default function VIP() {
  return (
    <section className="container py-16">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">Loja VIP</h1>
      <div className="card mb-6 text-sm">
        <h3 className="font-semibold">Todos os VIPs incluem</h3>
        <ul className="list-disc list-inside mt-2 space-y-1 text-neutral-700">
          <li>✈️ <code>/fly</code> (Spawn, Plots, Minas — exceto PvP)</li>
          <li>🎨 Chat colorido</li>
          <li>⛏️ Acesso a <strong>minas</strong> e <strong>kits</strong> exclusivos</li>
          <li>🛡️ Encantamentos acima dos vanilla</li>
        </ul>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.id} className="card flex flex-col">
            <h3 className="text-xl font-bold">{p.name}</h3>
            <div className="mt-1 text-3xl font-extrabold">€{p.price.toFixed(2)}</div>
            <ul className="mt-4 space-y-2 text-neutral-700 text-sm">
              {p.perks.map((perk, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-ink" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => checkout(p.id)} className="btn btn-primary mt-6">Comprar</button>
            <p className="mt-2 text-xs text-neutral-500">
              Pagamento seguro. Recebes perks após confirmação do pagamento.
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 text-xs text-neutral-500">
        *As compras são digitais. Confirma os <a href="/faq" className="underline">termos</a>.
      </div>
    </section>
  );
}

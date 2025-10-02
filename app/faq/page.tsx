export const metadata = { title: "FAQ — LisabonaCraft" };
export default function FAQ() {
  return (
    <section className="container py-16">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">FAQ</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h4 className="font-semibold">Como funciona o pagamento?</h4>
          <p className="text-neutral-700 mt-2 text-sm">Por agora, os botões de compra são uma simulação. Em breve vamos ligar ao Stripe Checkout.</p>
        </div>
        <div className="card">
          <h4 className="font-semibold">Reembolsos?</h4>
          <p className="text-neutral-700 mt-2 text-sm">Conteúdo digital pode não ter direito a 14 dias se o acesso for iniciado com consentimento. Consulta a nossa Política de Reembolsos.</p>
        </div>
        <div className="card">
          <h4 className="font-semibold">Recebo fatura?</h4>
          <p className="text-neutral-700 mt-2 text-sm">Sim, quando ligarmos o Stripe, o recibo é enviado por e‑mail. Para fatura com NIF/IVA, vamos disponibilizar formulário.</p>
        </div>
        <div className="card">
          <h4 className="font-semibold">É P2W?</h4>
          <p className="text-neutral-700 mt-2 text-sm">Focamos perks cosméticos/qualidade de vida para manter o equilíbrio competitivo.</p>
        </div>
      </div>
    </section>
  );
}

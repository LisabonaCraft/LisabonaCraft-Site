export const metadata = { title: "Servidor — LisabonaCraft" };
export default function Servidor() {
  return (
    <section className="container py-16">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">Informações do Servidor</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="font-semibold text-lg">Tipo & Versões</h3>
          <ul className="list-disc list-inside text-neutral-700 mt-2 space-y-1 text-sm">
            <li>Tipo: <strong>RankUP</strong></li>
            <li>Versões: <strong>1.8 até 1.21.x</strong></li>
            <li>Plataforma: <strong>Java Edition</strong></li>
            <li>Comunidade: <strong>100% portuguesa</strong></li>
          </ul>
        </div>
        <div className="card">
          <h3 className="font-semibold text-lg">Como Entrar</h3>
          <p className="text-neutral-700 mt-2">IP: <em>(em breve disponível)</em>. Quando estiver online, clica em “Copiar IP” na página inicial e entra no servidor.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold text-lg">Notas Rápidas</h3>
          <ul className="list-disc list-inside text-neutral-700 mt-2 space-y-1 text-sm">
            <li>Economia equilibrada + eventos semanais</li>
            <li>PvP dedicado (mina PvP com grandes recompensas)</li>
            <li>VIPs focados em QoL e progressão</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

import { VipGrid } from "./Client";

export const metadata = { title: "Loja VIP — LisabonaCraft" };

export default function VIP() {
  return (
    <section className="container py-16">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">Loja VIP</h1>
      <VipGrid />
    </section>
  );
}

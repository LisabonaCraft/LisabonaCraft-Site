export const metadata = { title: "Eventos & Notícias — LisabonaCraft" };
const news = [
  { date: "2025-10-01", title: "Lançamento do projeto LisabonaCraft", body: "Bem-vindos! Em breve, IP e novidades." },
];
export default function Eventos() {
  return (
    <section className="container py-16">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">Eventos & Notícias</h1>
      <div className="space-y-4">
        {news.map(n => (
          <article key={n.date} className="card">
            <div className="text-xs text-neutral-500">{new Date(n.date).toLocaleDateString()}</div>
            <h3 className="text-lg font-semibold mt-1">{n.title}</h3>
            <p className="text-neutral-700 mt-1">{n.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

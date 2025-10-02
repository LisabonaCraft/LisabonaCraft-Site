import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "LisabonaCraft — RankUP PT",
  description: "Servidor português de RankUP oldschool. Economia, PvP, minas e VIPs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>
        <header className="sticky top-0 z-50 w-full backdrop-blur border-b bg-white/70">
          <nav className="container h-16 flex items-center justify-between">
            <Link href="/" className="font-black tracking-tight text-xl">LisabonaCraft</Link>
            <ul className="hidden md:flex gap-6 text-sm">
              <li><Link href="/servidor" className="hover:opacity-75">Servidor</Link></li>
              <li><Link href="/sobre-nos" className="hover:opacity-75">Sobre Nós</Link></li>
              <li><Link href="/vip" className="hover:opacity-75">Loja VIP</Link></li>
              <li><Link href="/faq" className="hover:opacity-75">FAQ</Link></li>
              <li><Link href="/eventos" className="hover:opacity-75">Eventos</Link></li>
              <li><Link href="/contacto" className="hover:opacity-75">Contacto</Link></li>
            </ul>
            <Link href="/vip" className="btn btn-primary">Comprar VIP</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="border-t py-10 mt-16">
          <div className="container text-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="text-neutral-500">© {new Date().getFullYear()} LisabonaCraft. Todos os direitos reservados.</div>
            <div className="flex gap-4">
              <Link className="hover:opacity-75" href="/termos">Termos</Link>
              <Link className="hover:opacity-75" href="/privacidade">Privacidade</Link>
              <Link className="hover:opacity-75" href="/reembolsos">Reembolsos</Link>
              <Link className="hover:opacity-75" href="/contacto">Contacto</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

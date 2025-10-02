# LisabonaCraft — Site (Next.js + Tailwind)
Cores principais: amarelo torrado (#DAA520) e branco. Estrutura em várias páginas.

## Scripts
- `npm install`
- `npm run dev` (http://localhost:3000)
- `npm run build` / `npm start`

## Deploy (Vercel)
1) Cria um repositório no GitHub e faz upload destes ficheiros.
2) No Vercel, clica em *Importar repositório* e escolhe o repositório.
3) Aceita as detecções automáticas (Next.js). Clica *Deploy*.
4) O site ficará disponível em `https://<nome>.vercel.app`.

## Próximos passos
- Substituir o IP em `app/page.tsx` (const SERVER_IP).
- Ligar Stripe no endpoint `app/api/checkout/route.ts` e webhook em `app/api/stripe/webhook/route.ts`.
- Preencher páginas legais e contacto.

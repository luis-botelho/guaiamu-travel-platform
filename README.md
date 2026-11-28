# Guaiamu

Guia náutico mobile-first para descobrir praias, passeios de lancha, guias locais e travessias em **Angra dos Reis & Ilha Grande**.

## O que está incluído

- Exploração com busca, sugestões e filtros náuticos.
- Mapa interativo com marcas de preço e painel de detalhes.
- Layout unificado: navegação inferior no celular e sidebar com rodapé editorial no desktop.
- Mascote vetorial com 10 poses, compartilhado por todas as telas.
- Páginas de experiência, guia, roteiro, travessias, feed, mensagens e perfil.
- Área do operador: reivindicação de negócio, acompanhamento do pedido e painel.
- Dados locais de demonstração para rodar sem backend.
- Integração opcional com Supabase/PostGIS e Mapbox GL JS.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Supabase (`@supabase/ssr`) com schema PostGIS em `supabase/schema.sql`
- Mapbox GL JS com pré-visualização interativa quando não há token
- lucide-react

## Como rodar

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra <http://localhost:3000>.

## Variáveis de ambiente

Todas são opcionais para a demonstração:

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Chave anônima do Supabase |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | Token público do Mapbox |

Sem Supabase, a aplicação usa os dados curados em `lib/data.ts`. Sem Mapbox, o mapa usa um mapa náutico ilustrado e interativo.

## Scripts

```bash
npm run dev        # servidor de desenvolvimento
npm run typecheck  # checagem TypeScript
npm run lint       # lint do Next.js
npm run build      # build de produção
npm run start      # servidor de produção
```

## Banco de dados

Execute `supabase/schema.sql` no SQL Editor do Supabase. O script cria:

- `profiles`, `guides`, `vessels`, `places`, `experiences` e `itineraries`
- colunas `geometry(Point, 4326)` com índices GiST para consultas PostGIS
- Row Level Security com políticas para viajantes, guias e operadores

## Estrutura principal

```
app/                  rotas e shell da aplicação
components/layout/    header, navegação mobile/desktop, rodapé e mascote flutuante
components/mascot/    mascote SVG canônico com poses
components/ui/        botões, badges, sheets, inputs e cards base
components/map/       mapa Mapbox com fallback interativo
components/filters/   filtros náuticos
lib/                  tipos, dados e clientes Supabase
public/images/        imagens usadas nas telas
supabase/schema.sql   schema PostgreSQL/PostGIS
```

## Rotas

`/`, `/map`, `/experience/[id]`, `/itinerary`, `/feed`, `/guide/[id]`, `/transport`, `/search`, `/profile`, `/messages`, `/business/claim`, `/business/claim/success`, `/business/dashboard`.

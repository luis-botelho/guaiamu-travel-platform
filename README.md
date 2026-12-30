# Guaiamu

Guia náutico mobile-first para descobrir praias, passeios de lancha, guias locais e travessias em **Angra dos Reis & Ilha Grande**.

> **Estado:** MVP demonstrável, frontend-first. Roda sem backend, sem chaves de API e sem conta externa. Posts, pacotes, avaliações e outras interações do usuário ficam no navegador (`localStorage`). Não há pagamento real, envio de e-mail nem autenticação de usuário. Veja [docs/MVP.md](docs/MVP.md) para o escopo completo e os critérios de aceite.

## O que este MVP entrega

- Next.js 16 (App Router) + TypeScript + Tailwind CSS.
- Shell unificado: navegação inferior no celular e sidebar com rodapé editorial no desktop.
- Mascote vetorial canônico com 10 poses, compartilhado pelas telas.
- Busca, filtros náuticos, mapa ilustrado interativo e painéis de detalhe.
- Conteúdo editorial: experiências, guias, histórias da comunidade, perfis de negócios e pacotes.
- Ciclo comunidade → mapa: cada história escolhe uma figurinha e um ponto no mapa.
- Feed, perfil, mensagens, roteiro, travessias e área do operador (reivindicação e painel).
- Dados curados em `lib/data.ts` como base da demonstração.
- Integrações **opcionais**: Supabase/PostGIS, Mapbox e Google Maps/Places.

## Como rodar

Pré-requisito: Node.js 20.9+ e npm.

```bash
npm install
# opcional: cp .env.example .env.local e preencher apenas o que você vai usar
npm run dev
```

Abra <http://localhost:3000>. Sem nenhuma variável de ambiente, o mapa ilustrado e todo o fluxo demonstrativo funcionam.

> Não edite `.env.example` com valores reais. Use `.env.local`, que não deve ser publicado.

## Rotas

### Navegação principal

| Rota | Conteúdo |
| --- | --- |
| `/` | Exploração, busca, categorias e destaques |
| `/map` | Mapa ilustrado com figurinhas clicáveis e modal rico |
| `/search` | Resultados e filtros |
| `/transport` | Travessias e opções de deslocamento |
| `/itinerary` | Roteiro montado pelo usuário |
| `/feed` | Feed de atualizações |
| `/profile` | Perfil do viajante e estado local |
| `/messages` | Conversas demonstrativas com guias |

### Comunidade, negócios e pacotes

| Rota | Conteúdo |
| --- | --- |
| `/community` | Histórias, filtros e compositor local de posts |
| `/post/[id]` | Artigo completo, avaliações e chamada para o mapa |
| `/business/[id]` | Perfil do estabelecimento, serviços e avaliações |
| `/packages` | Portfólio de pacotes, compositor local e sacola |

Exemplos aceitos (ambos os conjuntos de IDs funcionam): `/post/post-lopes`, `/business/pousada-vento-bom`, `/post/lagoa-azul-antes-das-onze` e `/business/rest-canto-caiçara` (também disponível como `/business/rest-canto-cai%C3%A7ara`).

### Detalhes e operador

| Rota | Conteúdo |
| --- | --- |
| `/experience/[id]` | Detalhe da experiência |
| `/guide/[id]` | Perfil do guia |
| `/business/claim` | Reivindicação de negócio (demonstração) |
| `/business/claim/success` | Protocolo gerado pela demonstração |
| `/business/dashboard` | Painel do operador |

Exemplos: `/experience/ilhas-paradisiacas`, `/guide/capitao-renan`.

## Variáveis de ambiente

**Todas são opcionais para a demonstração.** Nenhuma é necessária para `npm run dev`, `npm run typecheck` ou `npm run build`.

| Variável | Onde atua | Comportamento sem ela |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Cliente Supabase no navegador/servidor | Dados curados em `lib/data.ts` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Cliente Supabase com chave anônima | Dados curados em `lib/data.ts` |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | Mapa Mapbox GL JS | Mapa náutico ilustrado e interativo |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Camada Google Maps/Places no navegador (Advanced Markers) | Camada Google indisponível; o mapa ilustrado continua ativo |
| `GOOGLE_MAPS_SERVER_KEY` | Rotas servidoras `/api/places/details` e `/api/places/photo` | Essas rotas respondem com erro controlado (503/400); o restante do app segue funcionando |
| `NEXT_PUBLIC_SITE_URL` | URL pública base usada ativamente em canonical, metadata/Open Graph, JSON-LD, `robots.txt` e `sitemap.xml` | Usa `VERCEL_URL` como fallback e, na falta de ambos, `localhost` |

Regras para chaves:

- `NEXT_PUBLIC_*` é exposto ao navegador. Use apenas valores públicos e com restrições adequadas.
- `GOOGLE_MAPS_SERVER_KEY` é **somente servidor**. Nunca use prefixo `NEXT_PUBLIC_` nele e nunca o coloque em código cliente.
- As rotas Places aceitam apenas `GOOGLE_MAPS_SERVER_KEY`; nunca reutilize a chave pública do navegador como chave servidora.
- Nunca comite `.env.local`, tokens ou chaves.

## O que é local e o que é integração

- **Local por navegador (`localStorage`)**: salvos, roteiro, filtros, curtidas, follows, sacola, posts publicados pelo usuário, avaliações enviadas, pacotes criados, preferência de camada do mapa e mensagens (`guaiamu.messages.v1`). Esses dados sobrevivem a recarregamento no mesmo navegador e não são compartilhados entre dispositivos.
- **Demonstração sem efeito externo**: mensagens são persistidas apenas no navegador, sem envio real, e-mail ou push; a reivindicação de negócio usa `sessionStorage` somente para a prévia do protocolo; reserva/checkout de pacote e notificações mostram feedback na interface, mas não processam pagamento nem gravam em backend.
- **Integração real quando configurada**: Mapbox/Google Maps no mapa e as rotas de detalhes/foto do Places quando há chave válida. Supabase é opcional, mas os clients e os tipos gerados já existem em `lib/supabase/`; o schema versionado está em `supabase/schema.sql`.

Não há backend obrigatório neste MVP. Configurar Supabase não transforma automaticamente os fluxos locais acima em operações servidorais.

## Scripts e validação

```bash
npm run dev        # servidor de desenvolvimento
npm run typecheck  # checagem TypeScript (tsc --noEmit)
npm run lint       # ESLint standalone
npm run build      # build de produção (Next.js)
npm run start      # servidor de produção após o build
npm run smoke      # smoke HTTP bloqueante contra uma instância já em execução
npm run test:e2e   # Playwright desktop/mobile, após build
```

Validação recomendada antes de publicar qualquer mudança:

```bash
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

### Smoke test

Com a aplicação servida em `http://localhost:3000`:

```bash
npm run smoke
```

Para outro ambiente:

```bash
BASE_URL=https://meu-preview.example.com npm run smoke
```

O script usa `fetch` nativo, não lê `.env.local` e falha (`exit code 1`) se alguma rota pública não responder 200, se houver vazamento de configuração, se o selo "Demonstração" estiver ausente na landing, se o canonical apontar para `localhost` quando há URL pública configurada ou se `robots.txt`, `sitemap.xml`/`noindex` regressirem. Ver [tests/README.md](tests/README.md) para o escopo completo.

## Ativando Supabase depois

1. Crie um projeto no Supabase.
2. Execute `supabase/schema.sql` no SQL Editor do projeto. O arquivo cria tabelas, colunas `geometry(Point, 4326)` com índices GiST e políticas de Row Level Security.
3. Copie a URL do projeto e a chave anônima para `.env.local` em `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Reinicie `npm run dev`.

Sem essas variáveis, a aplicação continua usando `lib/data.ts`. `guaiamu_schema.sql` é uma referência local antiga: **não sobrescreva**. O schema versionado do projeto é `supabase/schema.sql`.

## Publicação e arquivos proibidos

Publique somente a aplicação. **Nunca** comite:

- `.ai/`, `.opencode/`, `CLAUDE.md` local e checkpoints pessoais; o `AGENTS.md` raiz é a exceção: instruções canônicas públicas do projeto;
- `.env*` (inclusive `.env.local`), tokens, chaves e credenciais;
- prompts, entrevistas e anotações de agentes;
- referências de design locais (`studio/`, `v0/`, `bloco.txt`) e `guaiamu_schema.sql`.

Use branches semânticos (`feature/`, `fix/`, `chore/`, `docs/`) e Conventional Commits. Antes de publicar, confira `git status --short` e `git check-ignore -v` para garantir que nenhum arquivo local/secretos entrou no commit.

## Estrutura principal

```
app/                    rotas, shell e rotas de API opcionais do Places
components/layout/      header, navegação mobile/desktop e rodapé
components/mascot/      mascote SVG canônico com poses
components/map/         mapa ilustrado, Mapbox e camada Google opcional
components/community/   posts, artigos, avaliações e perfis de negócio
lib/                    tipos, dados curados e clientes Supabase
public/images/          imagens usadas nas telas
supabase/schema.sql     schema PostgreSQL/PostGIS versionado
docs/MVP.md             escopo, limites e critérios de aceite do MVP
```

## Documentação

- [MVP — escopo, demonstração e critérios de aceite](docs/MVP.md)
- [Comece aqui — continuidade e qualidade](docs/COMECE-AQUI.md)
- [Plano de integração Caminhos](docs/INTEGRACAO-CAMINHOS.md)

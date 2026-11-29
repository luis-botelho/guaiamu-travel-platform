# MVP do Guaiamu — escopo, limites e aceite

Este documento descreve o que o MVP entrega **hoje**. Ele é uma descrição do comportamento observável da aplicação, não uma promessa de backend.

## 1. Objetivo

Validar, com uma aplicação navegável, o ciclo **descobrir → explorar → compartilhar → levar para o mapa → montar roteiro** em Angra dos Reis e Ilha Grande, com identidade visual própria e sem exigir infraestrutura externa para demonstrar.

A aplicação deve funcionar em dois modos:

- **Padrão (sem chaves):** dados curados, mapa ilustrado e interações locais. É o modo usado na demonstração.
- **Opcional (com chaves):** Mapbox, Google Maps/Places e Supabase adicionam capacidades específicas, sem substituir automaticamente o comportamento local dos fluxos demonstrativos.

## 2. Escopo incluído

### Navegação e descoberta

- Exploração com busca, sugestões e filtros náuticos.
- Páginas de experiência e de guia com detalhes, Avaliações e chamadas para ação.
- Travessias (Conceição, Angra e Mangaratiba) e roteiro editável pelo usuário.
- Feed e perfil com estado local do viajante.
- Mensagens com conversas e envio simulado na interface.

### Comunidade → mapa

- `/community`: compositor de história com escolha de figurinha e ponto no mapa.
- `/post/[id]`: artigo editorial com autor, avaliações, pacote relacionado e leituras seguintes.
- `/business/[id]`: perfil de restaurante, pousada ou comércio com serviços e avaliações.
- `/map`: figurinhas clicáveis, modal rico, filtros e alternância de camada quando há chave.
- `/packages`: portfólio de pacotes, compositor local e sacola.

### Operador (demonstrativo)

- `/business/claim`: formulário de reivindicação com validação de campos obrigatórios.
- `/business/claim/success`: protocolo gerado após o envio simulado.
- `/business/dashboard`: painel com dados de exemplo.

### Base técnica

- Next.js 14 (App Router), TypeScript, Tailwind CSS.
- Mascote SVG canônico com 10 poses.
- Dados curados em `lib/data.ts` e estado compartilhado em `app/providers.tsx`.
- Schema versionado em `supabase/schema.sql`, com PostGIS e RLS.

## 3. O que é real e o que é demonstração

| Área | Comportamento observável | Persistência | Efeito externo |
| --- | --- | --- | --- |
| Dados de catálogo (experiências, guias, praias, negócios, posts editoriais) | Listagens, filtros, detalhes e navegação funcionam de fato | Código/dados curados em `lib/data.ts` | Nenhum |
| Mapa ilustrado | Figurinhas clicáveis, modal, filtros e seleção funcionam sem chave | Preferência de camada em `localStorage` | Nenhum |
| Mapbox | Substitui o mapa ilustrado quando `NEXT_PUBLIC_MAPBOX_TOKEN` é válido | Preferência local | Requisições ao Mapbox |
| Google Maps/Places | Camada com Advanced Markers quando `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` é válida; detalhes/foto via rotas servidoras com `GOOGLE_MAPS_SERVER_KEY` | Preferência local | Requisições ao Google |
| Salvos, roteiro, filtros, curtidas e follows | Mutam a interface e sobrevivem a recarregamento no mesmo navegador | `localStorage` | Nenhum |
| Posts publicados pelo usuário | Aparecem na sessão do navegador e no ciclo comunidade → mapa | `localStorage` (`guaiamu.myPosts`) | Nenhum |
| Avaliações enviadas | Aparecem na sessão do navegador, com nota e critérios | `localStorage` (`guaiamu.myReviews`) | Nenhum |
| Pacotes criados e sacola | Aparecem na sessão do navegador; a reserva abre um resumo local | `localStorage` (`guaiamu.myPackages`, `guaiamu.cart`) | Nenhum |
| Reserva/checkout de pacote | Mostra preço e confirmação visual | Somente sacola local | **Sem pagamento real** |
| Mensagens | O texto enviado aparece na conversa e exibe toast de confirmação | `localStorage` (`guaiamu.messages.v1`) | **Sem envio real, sem e-mail, sem push** |
| Reivindicação de negócio | Valida campos e abre protocolo de sucesso | `sessionStorage` (somente prévia do protocolo) | **Sem envio, sem e-mail, sem análise** |
| Notificações | Painel visual com itens de exemplo | Nenhuma | **Sem push e sem backend** |
| Supabase | Schema e clientes disponíveis quando as variáveis são configuradas | Banco externo, se configurado | Não converte os fluxos locais acima em escrita servidor automática |

### Limites que devem ser ditos em voz alta

- Não há autenticação de usuário.
- Não há pagamento, gateway, cobrança ou emissão de recibo.
- Não há envio de e-mail, SMS, WhatsApp ou notificação push.
- Não há backend obrigatório: a demonstração completa roda com `npm install && npm run dev`.
- Dados criados pelo usuário são locais ao navegador: não sincronizam entre dispositivos e desaparecem se o armazenamento do site for limpo.
- As rotas `/api/places/details` e `/api/places/photo` dependem de chave de servidor; sem ela, respondem com erro controlado e o restante do app continua utilizável.

## 4. Critérios de aceite

### AC-1 — Instalação e execução sem infraestrutura

- [ ] `npm install` conclui sem variáveis de ambiente.
- [ ] `npm run dev` serve <http://localhost:3000>.
- [ ] Sem `.env.local`, `/` e `/map` carregam e o mapa ilustrado é interativo.
- [ ] Nenhuma chamada externa é necessária para navegar pela demonstração.

### AC-2 — Rotas do MVP

Todas as rotas abaixo respondem `200`:

```
/                         /community                /experience/ilhas-paradisiacas
/map                      /post/post-lopes          /guide/capitao-renan
/search                   /business/pousada-vento-bom
/transport                /packages
/itinerary                /business/claim
/feed                     /business/claim/success
/profile                  /business/dashboard
/messages
```

### AC-3 — Qualidade de entrega

- [ ] `npm run typecheck` passa sem erros.
- [ ] `npm run build` conclui sem erros.
- [ ] `npm run smoke` passa com a aplicação servida, cobrindo as rotas de AC-2 e as verificações de SEO/higiene.
- [ ] Nenhum erro de hidratação ou exceção não tratada aparece no console durante o percurso principal.

### AC-4 — Honestidade da demonstração

- [ ] Posts, pacotes e avaliações criados pelo usuário sobrevivem a recarregamento no mesmo navegador.
- [ ] Os mesmos itens **não** aparecem em outro navegador ou dispositivo.
- [ ] O resumo de reserva em `/packages` deixa explícito que não há pagamento real.
- [ ] O envio em `/messages` e a reivindicação em `/business/claim` não geram e-mail, protocolo externo ou cobrança.
- [ ] Sem chave de servidor, as rotas Places falham de forma controlada e não quebram a aplicação.

### AC-5 — Integrações opcionais

- [ ] Com `NEXT_PUBLIC_MAPBOX_TOKEN` válido, o Mapbox carrega; sem ele, há fallback ilustrado.
- [ ] Com `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` válida, a camada Google pode ser selecionada; sem ela, o app orienta o usuário a configurar a chave ou usar o mapa ilustrado.
- [ ] `GOOGLE_MAPS_SERVER_KEY` permanece apenas no servidor e nunca é exposta ao cliente.
- [ ] Com Supabase configurado e `supabase/schema.sql` aplicado, a aplicação continua inicializando; sem as variáveis, usa `lib/data.ts`.

### AC-6 — Documentação e publicação

- [ ] README lista as rotas atuais, incluindo `/community`, `/post/[id]`, `/business/[id]` e `/packages`.
- [ ] README declara explicitamente ausência de pagamento real e de envio de e-mail.
- [ ] README documenta todas as variáveis opcionais, incluindo `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, `GOOGLE_MAPS_SERVER_KEY` e `NEXT_PUBLIC_SITE_URL`.
- [ ] Nenhum arquivo de `.ai/`, `.opencode/`, `.env*`, credencial, prompt ou referência de design entra no commit.

## 5. Verificação rápida

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Em outro terminal, com o servidor ativo, rode `npm run smoke` (ou `BASE_URL=https://meu-preview.example.com npm run smoke`). O script verifica as rotas públicas, o selo de demonstração, vazamento de configuração, canonical, `robots.txt`, `sitemap.xml` e `noindex`, com `exit code 1` em caso de falha. Detalhes em [tests/README.md](../tests/README.md).

## 6. Fora de escopo do MVP

- Backend de posts, avaliações, pacotes e mensagens.
- Autenticação, perfis de operador com permissões reais e moderação.
- Checkout, webhooks de pagamento, reembolsos e invoices.
- Envio de e-mail, SMS, push ou integração com WhatsApp.
- Deploy automatizado, domínio e observabilidade em produção (a URL canônica já é gerada a partir de `NEXT_PUBLIC_SITE_URL`/`VERCEL_URL`, com fallback `localhost`).
- Migração automática dos dados de `localStorage` para Supabase.

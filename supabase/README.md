# Supabase — camada de persistência opcional

## Estado atual (MVP)

**O Supabase não é necessário no MVP; o fluxo padrão permanece local.** O app roda
em modo demo com `lib/data.ts` + estado local (`localStorage`). Os clients e os
tipos em `lib/supabase/` já existem, mas retornam `null` quando
`NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` não existem, então
**nenhuma credencial é necessária** para explorar, avaliar ou fazer build do MVP.
Não há API nova, fetch automático nem fluxo de login criado por esta camada.

`schema.sql` é uma especificação de banco pronta para o dia em que persistência
for desejada. Pode ser executada quantas vezes for necessário (idempotente).

## Como ativar depois (sem mudar o MVP)

1. Criar projeto Supabase com as extensões `postgis` e `pgcrypto`.
2. Rodar `supabase/schema.sql` no SQL Editor (ou `supabase db push`).
3. Só então definir `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   em `.env.local` (nunca versionado). A anon key é pública por design; a service
   role **nunca** vai para o browser.
4. Fazer o seed inicial via SQL Editor/service role. As policies limitam escrita
   ao próprio autor, então os dados de exemplo de `lib/data.ts` não entram
   automaticamente — isso é intencional.
5. Trocar gradualmente os getters de `lib/data.ts` (`getCreator`, `getPost`,
   `getPackage`, `getReviewsFor`, `getAchievementsFor`) por consultas tipadas com
   `createClient()`. Leitura pública já está liberada por RLS, sem exigir login.

Se as variáveis não forem definidas, nada muda: o comportamento segue idêntico ao
demo atual.

## Espelho dos tipos locais (`lib/types.ts`)

| Tipo local | Tabela | Observações de mapeamento |
| --- | --- | --- |
| `Creator` | `creators` | `avatar` → `avatar_url`, `cover` → `cover_url`, `reviews` → `reviews_count`, `coordinates` → `lat`/`lng`, `placeId` → `place_id`. `kind` inclui `operador`. |
| `CommunityPost` | `community_posts` | `authorId`/`authorName`/`authorAvatar`/`authorKind` → `author_*`; `publishedAt` → `published_at`; `readMinutes` → `read_minutes`; `coordinates` → `lat`/`lng`; `placeId` → `place_id`. `linked_package_id` é extra (reserva futura). |
| `ServicePackage` | `service_packages` | `creatorId` → `creator_id` (FK), `groupSize` → `group_size`, `coordinates` → `lat`/`lng`. `active` é extra para arquivamento. |
| `Review` | `reviews` | `targetId`/`targetType` → `target_*`; `verifiedPurchase` → `verified_purchase`; `criteria` e `response` são `jsonb`. `author_id` é extra e vira dono da linha no RLS. |
| `MapSticker` | `map_stickers` | `coordinates` → `lat`/`lng`, `placeId` → `place_id`, `targetId` → `target_id`. `active` é extra. |
| `Achievement` | `achievements` | `earnedBy` → `earned_by` (`text[]`, indexado com GIN). |

`lib/supabase/database.types.ts` repete as unions (`CreatorKind`, `PostCategory`,
`MapStickerId`, `ReviewTargetType`) para manter o cliente tipado sem importar a
camada de UI. Colunas opcionais no banco que são obrigatórias no TS recebem
fallback no getter quando a persistência for ligada.

## RLS e desempenho

- Leitura pública para conteúdo (`creators`, `community_posts`, `service_packages`
  ativos, `reviews`, `map_stickers` ativos, `achievements`).
- Escrita de histórias e pacotes restrita ao autor/operador via `owner_id` /
  `author_id` igual a `auth.uid()::text`.
- Reviews exigem usuário autenticado e `author_id` igual ao UID (o default da
  coluna já preenche o UID). A regra antiga permitia insert anônimo com
  `author_id is null`; foi corrigida.
- Figurinhas e conquistas são curadoria: sem política de escrita para
  `anon`/`authenticated`; service role e SQL Editor continuam podendo gravar.
- Índices para os padrões de consulta do mapa/feed: `creator_id` /
  `author_id`, `target_id` e `created_at` (combinados e isolados), além de GIN em
  `earned_by` e GiST nos pontos PostGIS.

## Segurança

- Nunca commitar `.env*`, tokens, service role key, prompts ou referências de
  design.
- A anon key pode estar no browser **apenas** porque o RLS é a autoridade; não
  relaxar policies para "facilitar" o demo.
- Rodar `schema.sql` novamente após atualizar este arquivo para aplicar as
  constraints nomeadas e os novos índices em projetos já criados.

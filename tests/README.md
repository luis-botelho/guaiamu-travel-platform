# Testes do Guaiamu

## Smoke HTTP das rotas públicas

O script `scripts/smoke.mjs` usa apenas o `fetch` nativo do Node (sem novas dependências) e valida uma instância já em execução. Ele não inicia servidor, não lê `.env.local` e nunca imprime valores de chaves.

### Como executar

Com a aplicação rodando em `http://localhost:3000`:

```bash
npm run smoke
```

Contra outro ambiente (produção, preview ou porta diferente):

```bash
BASE_URL=https://meu-preview.example.com npm run smoke
```

O timeout padrão de cada requisição é 10 segundos. Para ambientes mais lentos:

```bash
SMOKE_TIMEOUT_MS=20000 npm run smoke
```

Requisito: Node 18 ou superior (`fetch` e `AbortSignal.timeout` nativos). No CI, o smoke roda depois do build com `BASE_URL=http://127.0.0.1:3000` e é **bloqueante**.

### O que é verificado

1. **Rotas públicas — HTTP 200:** `/`, `/map`, `/community`, `/packages`, `/feed`, `/itinerary`, `/search`, `/transport`, `/profile`, `/messages`, `/business/claim`, `/guide/capitao-renan`, `/post/lagoa-azul-antes-das-onze`, `/business/rest-canto-caiçara`, `/business/rest-canto-cai%C3%A7ara` (variante explicitamente codificada) e `/experience/ilhas-paradisiacas`, além de confirmação/painel de parceiro, privacidade e termos.
2. **Configuração vazada:** o HTML de todas essas rotas é verificado quanto às strings literais `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` e `.env.local`. Qualquer ocorrência falha o smoke; somente o rótulo do problema é exibido, nunca o corpo da resposta.
3. **SEO (já implementado):** `/robots.txt` e `/sitemap.xml` devem responder 200; `/profile`, `/messages`, `/business/claim`, `/business/claim/success`, `/business/dashboard`, `/search`, `/feed` e `/itinerary` devem conter `noindex` no HTML (`<meta name="robots|googlebot">`) ou no header `X-Robots-Tag`. Esses recursos **já existem**: 404, status inesperado ou ausência de `noindex` são falhas (regressão), não pendência.
4. **Canonical:** quando `NEXT_PUBLIC_SITE_URL` ou `VERCEL_URL` está definido, um `<link rel="canonical">` apontando para `localhost` falha o smoke; canonical ausente falha em páginas indexáveis; telas noindex não exigem canonical. Sem nenhuma variável, o fallback `localhost` gera aviso informativo na landing.
5. **Honestidade da demo:** a landing deve conter o selo visível "Demonstração" (scripts, styles e comentários são ignorados na busca). Sua ausência falha o smoke.

### Resultado

- `Smoke: PASSOU` e `exit code 0`: todas as rotas públicas responderam 200 e nenhuma checagem bloqueante falhou.
- `Smoke: FALHOU` e `exit code 1`: rota pública sem 200, erro de rede/timeout, vazamento de configuração, selo ausente, canonical ausente ou localhost em páginas indexáveis, `robots.txt`/`sitemap.xml`/`noindex` ausentes ou status inesperado.
- Avisos (`warn`) não alteram o exit code. Eles indicam **regressão ou configuração de ambiente** (por exemplo, nenhuma URL pública configurada em um ambiente que não seja localhost), e não itens pendentes de implementação. Em CI, com `NEXT_PUBLIC_SITE_URL` definido, não são esperados.

Exemplo de saída resumida:

```text
Smoke Guaiamu — base http://localhost:3000/ — timeout 10000ms
...
Resumo: 20/20 rotas públicas com 200; 0 falha(s); 1 aviso(s).
Smoke: PASSOU
```

### Escopo

Este é um smoke de disponibilidade, higiene de configuração e SEO, não uma suíte E2E de navegador. Ele não cobre interações (cliques, formulários, hidratação); os fluxos de reivindicação são cobertos separadamente com Playwright.

## E2E de navegador (Chromium desktop e mobile)

Execute após npm run build: npm run test:e2e. Instale o navegador com npx playwright install chromium (CI usa --with-deps). O servidor local usa porta 3100 e as integrações externas ficam desativadas. Dados fictícios apenas. Cinco cenários por projeto: URL direta sem prévia, submissão e recarga preservando protocolo/consentimentos sem PII, migração legada, armazenamento bloqueado, formulário inválido sem navegação. Não constitui certificação de Safari/iOS real nem de todos os fluxos.

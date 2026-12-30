# Migração Next.js 16 — decisão de segurança em revisão
     
A política oficial https://nextjs.org/support-policy (consultada em 30/12/2026) classifica Next 14 como fora de suporte; 15 está em manutenção somente até 31/01/2027; 16 é Active LTS. O audit de runtime da base Next 14.2.35 apontou Next crítico e PostCSS alto. Next 15.5.31 ainda fixa PostCSS 8.4.31; a versão 16.5.3 usa PostCSS 8.5.23. A atualização isolada fixa Next 16.5.3, React 19.3.1 e versões compatíveis de ESLint, tipos. Npm audit --omit=dev local reportou 0 vulnerabilidades naquele instante, não garantia futura.

Mudanças: params/cookies assíncronos, proxy, OpenGraph runtime Node, typegen e ESLint CLI. Export estático exclui rotas de servidor e proxy apenas da cópia descartável de CI/deploy Pages, preservando código no projeto; robots/sitemap estáticos; noindex em HTML. Headers do servidor não são aplicáveis a Pages. Nenhuma publicação real.

A regra React set-state-in-effect nova identifica nove avisos em oito arquivos legados, principalmente hidratação e sincronização de UI externa. Somente esses arquivos mantêm a regra como aviso, nunca desativada. Acesso a ref durante render foi corrigido. Refatorar esses efeitos com testes dedicados (mapa, mensagens, busca, overlays) antes de alegar lint sem avisos; não mascarar problemas de segurança. A migração é revisão separada, sem mudanças deliberadas nos fluxos de demonstração.

Gates: typegen/typecheck, lint (avisos legados explícitos), runtime audit, build normal, smoke HTTP, 10 cenários Playwright desktop/mobile e build estático não publicado. Revisar os checks do commit exato. A cobertura não comprova Safari/iOS real, integrações de mapas ou autenticação real.

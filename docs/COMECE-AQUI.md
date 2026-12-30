# Comece aqui

1. Leia AGENTS.md, ESTADO-ATUAL.md, HANDOFF.md e INTEGRACAO-CAMINHOS.md conforme missão.
2. START: git status --short --branch; git log -5 --oneline; confira branch e mudanças locais. Não descarte trabalho.
3. WORK: escopo pequeno, sem segredos, mudanças isoladas, integração opcional sem chaves.
4. CHECKPOINT: anote estado, revisão, comandos, resultados, riscos e próxima ação. Notas pessoais ficam fora do Git.
5. HANDOFF: revise diff, testes, riscos e PR. Só alterar main/publicar sob autorização explícita.

## Comandos

```sh
npm ci
npm run typecheck
npm run build
npm run start
# outro terminal: npm run smoke
```

Lint standalone usa ESLint 9.39.5 e eslint-config-next 16.5.3, compatíveis com o Next.js 16. A regra set-state-in-effect continua em erro por padrão e em aviso explícito somente nos oito arquivos legados de sincronização listados na configuração; são dívida de migração, não certificados como sem avisos. CI cobre lint, typecheck, build, smoke HTTP e Playwright desktop/mobile em Chromium. Execute npm run test:e2e depois do build e com Chromium Playwright instalado. CI também valida o build estático seguindo o workflow de GitHub Pages, sem publicar.

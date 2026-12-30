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

O script lint já existe, mas o repositório não contém configuração ESLint nem dependências ESLint declaradas. Não aceitar prompt interativo nem instalar sem escopo. CI atualmente cobre typecheck, build e smoke HTTP; navegador é uma etapa diferente. CI também valida o build estático seguindo o workflow de GitHub Pages, sem publicar.

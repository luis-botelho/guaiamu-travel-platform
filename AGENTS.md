# Guaiamu — instruções canônicas para agentes

Este arquivo é público, neutro em relação a CLI/modelo. Comece por docs/COMECE-AQUI.md e docs/ESTADO-ATUAL.md. Leia somente os arquivos da missão. Preserve o mascote, identidade visual e mobile-first.

- Mantenha modo demonstrativo sem backend/chaves; nunca simule confirmação real de pagamento, cadastro, reserva ou envio.
- Sem custos, provisionamento, instalação global, acesso a produção, chaves, dados de pessoas, merge ou deploy sem autorização específica. Use dados fictícios e branch de revisão; não altere main.
- Não versionar .env.local, tokens, .ai/, .opencode/, logs, prompts privados e notas pessoais. Documentação pública só com informações técnicas não sensíveis.
- Faça checkpoint de branch, revisão, comandos/testes e bloqueios. Ao trocar de CLI, confira git status e diff; preserve mudanças preexistentes. Não use reset/clean destrutivo.
- Valide npm ci, npm run typecheck, npm run build e npm run smoke com servidor local. Registre limitações do lint e teste de navegador sem declarar cobertura inexistente.
- Não adicione dependência runtime de Caminhos nesta fase. Integração futura via contrato público, aprovação e links IDs estáveis.

# Estado atual

- Guaiamu é frontend-first. Catálogo, mapa ilustrado, comunidade, roteiros, pacotes e perfis demonstrativos rodam sem backend.
- Favoritos, mensagens, avaliações, posts e roteiro são locais por navegador. Nenhum pagamento, envio, autenticação ou reserva real.
- Mapbox, Google Maps/Places e Supabase opcionais; não ativar sem aprovação e análise de custo/LGPD.
- Revisão noturna: confirmação de reivindicação não inventa protocolo ao abrir URL nem retém nome; consentimentos usam campos consistentes; smoke inclui mais rotas e noindex.
- Baseline principal e97d693. Consulte git log; CI é fonte de verdade, não assuma testes concluídos em outro computador.

P0: revisar PR de segurança Next16 após #12, audit de runtime e gates de build/browser/export estático. Revisão técnica posterior dos avisos React de sincronização/hidratação já registrados. Não publicar ambiente com servidor até validar segurança. P1: contrato editorial Caminhos sem dependência runtime; dados de catálogo confirmados; testes de persistência local. P2: backend real, moderação, acesso e pagamentos somente em projeto aprovado.

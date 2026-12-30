# Integração com Caminhos de Mambucaba — proposta, não implementada

Caminhos é portal territorial de Mambucaba; Guaiamu guia de descoberta náutica regional. Não fundir aplicações e não criar dependência runtime. Caminhos permanece funcional sem Guaiamu e vice-versa.

## Contrato editorial v1 (proposto)

Dados públicos e revisados podem ser exportados como JSON versionado ou curados manualmente em cada repo. Cada item: source (caminhos|guaiamu), sourceId, tipo (lugar|experiencia|negocio), slug, título, resumo, URL pública canônica HTTPS, categoria, localização pública aprovada, status (demonstrativo|em-validacao|validado), updatedAt e versão de schema. Identificador composto source:sourceId estável; não derivar de título. Excluir coordenadas sensíveis, preços não verificados, documentos, contatos privados, cadastros, mensagens, avaliações locais e tokens. Itens não confirmados não são publicados como ofertas reais.

Fase 1: inventariar itens correspondentes e atribuições; aprovar IDs e URLs públicas em ambos. Fase 2: link editorial explícito para experiência específica, sem query de dados pessoais ou login federado. Fase 3: importação em build de snapshot validado com cache local; falha não impede site, último snapshot válido permanece. Se necessário, decidir separadamente API, sincronização e custos. Nenhuma reserva ou pagamento nesta integração.

Aceite: links retornam rota esperada, slugs codificados, status visível, ausência de PII, builds sem internet/sem chaves e sem outro app ativo, fallback funcional quando link externo indisponível.

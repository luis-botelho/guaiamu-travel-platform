import nextVitals from "eslint-config-next/core-web-vitals";
const config = [
  ...nextVitals,
  { ignores: [".next/**", "out/**", "next-env.d.ts", "test-results/**", "playwright-report/**"] },
  // Dívida de migração React: efeitos existentes de hidratação e sincronização de UI.
  // Mantém a regra em erro para todos os demais arquivos; os avisos destes arquivos
  // permanecem visíveis até refatoração com testes de fluxo dedicados.
  {
    files: [
      "app/business/claim/success/page.tsx", "app/messages/page.tsx", "app/providers.tsx",
      "components/community/PostArticleClient.tsx", "components/layout/BottomNav.tsx",
      "components/map/GoogleMapLayer.tsx", "components/search/SearchBar.tsx",
      "components/social/ShareSheet.tsx",
    ],
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
];
export default config;

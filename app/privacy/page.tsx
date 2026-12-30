import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/components/seo/JsonLd";
import { ArrowRight, Database, FileText, Info, Lock, ShieldCheck, Trash2, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacidade",
  alternates: { canonical: absoluteUrl("/privacy") },
  description:
    "Como o Guaiamu trata dados nesta prévia: o que fica no navegador, quando serviços externos podem ser acessados e quais são seus direitos.",
  openGraph: {
    title: "Privacidade | Guaiamu",
    description:
      "Como o Guaiamu trata dados nesta prévia: o que fica no navegador, quando serviços externos podem ser acessados e quais são seus direitos.",
    url: "/privacy",
  },
};

const SECTIONS = [
  {
    icon: Info,
    title: "Aviso principal: demonstração local",
    paragraphs: [
      "Este aplicativo é uma prévia funcional. Ele roda principalmente no seu navegador e não possui backend ativo para contas, reservas ou atendimento. O que você digita em formulários, avaliações e mensagens não é enviado a um servidor do Guaiamu.",
      "O protocolo mostrado após uma reivindicação é gerado no próprio dispositivo e serve apenas para identificar a prévia na sessão. Ele não comprova recebimento, análise, reserva ou cadastro em qualquer sistema externo.",
    ],
  },
  {
    icon: Database,
    title: "Dados que ficam no seu dispositivo",
    paragraphs: [
      "Preferências de navegação (favoritos, roteiro, filtros, curtidas, seguidos, sacola, posts, avaliações, pacotes, mensagens e camada do mapa) são guardadas em localStorage para que a demonstração continue funcional entre recarregamentos. As mensagens desta prévia ficam apenas no seu navegador e não são entregues a outras pessoas.",
      "No fluxo Parceiro Guaiamu, somente o protocolo, o horário do registro e as duas opções de consentimento ficam em sessionStorage. Esse espaço é apagado quando a aba do navegador é fechada.",
    ],
  },
  {
    icon: FileText,
    title: "Dados digitados no formulário",
    paragraphs: [
      "Nome, e-mail, telefone, razão social, CPF/CNPJ e arquivos selecionados são usados apenas para validação em memória nesta página. Nome, e-mail, telefone, documento e anexos não são gravados nem transmitidos. Use apenas dados e arquivos fictícios.",
      "Nenhum arquivo é carregado. Selecionar um documento apenas mostra o nome do arquivo na tela; não há upload, varredura, homologação ou encaminhamento.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Base legal (LGPD)",
    paragraphs: [
      "Preferências locais necessárias ao funcionamento da prévia: legítimo interesse (art. 7º, IX da LGPD), limitado ao que o próprio navegador guarda, sem comunicação a terceiros.",
      "Contato sobre a solicitação e recebimento de novidades: consentimento (art. 7º, I da LGPD), manifestado por caixas separadas, desmarcadas por padrão. Negar ou retirar o consentimento não impede o uso do aplicativo.",
      "Como não há tratamento em servidor nesta demonstração, as hipóteses acima descrevem o desenho do fluxo para uma eventual versão publicada, não uma operação real de dados.",
    ],
  },
  {
    icon: Lock,
    title: "Prazo de retenção",
    paragraphs: [
      "sessionStorage: até você fechar a aba ou limpar os dados do site. localStorage: até você apagar manualmente os dados do site nas configurações do navegador.",
      "Não há banco de dados, backup, fila de processamento nem política de retenção em servidor nesta prévia.",
    ],
  },
  {
    icon: Users,
    title: "Titular: seus direitos e o opt-out",
    paragraphs: [
      "Você é o titular dos dados que digita. A LGPD prevê direitos de confirmação, acesso, correção, anonimização, portabilidade, eliminação, informação sobre compartilhamento e revogação do consentimento (art. 18).",
      "Nesta demonstração, você exerce esses direitos diretamente no navegador: desmarque as opções de contato/novidades e apague os dados do site para remover o registro local. Enquanto o app for apenas uma prévia, não há operador de tratamento recebendo pedidos formais por canal externo.",
      "Seu e-mail nunca é transformado em lista de marketing. A opção de novidades é independente, opcional e não gera disparos nesta versão.",
    ],
  },
  {
    icon: Trash2,
    title: "Quando serviços externos podem ser acessados",
    paragraphs: [
      "No modo padrão desta prévia, sem integrações ativas, o Guaiamu não envia o conteúdo dos seus formulários, avaliações ou mensagens a servidores próprios. Também não usamos cookies de rastreamento, pixels de publicidade ou analytics.",
      "Se você ativar camadas de mapa externas ou usar chaves do Google Maps/Places no seu ambiente, o navegador pode acessar esses serviços para exibir mapa e lugares. Quando as rotas /api/places estiverem configuradas, o servidor da aplicação consulta o Google para buscar detalhes e fotos. Nesses casos, o provedor pode tratar IP, dados técnicos e a consulta realizada conforme suas próprias políticas.",
      "Ao usar Compartilhar, o navegador abre o serviço escolhido por você (como WhatsApp, X, LinkedIn ou e-mail) com o título e o link da página. O Guaiamu não envia mensagens por você e não recebe o conteúdo que você escreve nesses serviços.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="animate-fade-up px-4 pb-10 pt-5 md:px-8 md:pt-7">
      <div className="mx-auto max-w-3xl">
        <span className="guaiamu-kicker">Privacidade · Guaiamu</span>
        <h1 className="mt-1 font-display text-headline-lg font-extrabold text-deep-navy md:text-headline-hero">
          Privacidade nesta prévia
        </h1>
        <p className="mt-2 max-w-2xl text-body-md leading-snug text-deep-navy/65">
          Transparência sobre o que fica no seu navegador, quando algum serviço externo pode ser acessado e como você
          pode retirar seu consentimento.
        </p>

        <section className="mt-5 rounded-card bg-warm-sand p-4 ring-1 ring-coral/20">
          <p className="flex items-start gap-2 font-display text-label-lg font-bold text-deep-navy">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-coral-ink" />
            Resumo em uma frase
          </p>
          <p className="mt-2 text-body-md leading-snug text-deep-navy/80">
            No modo padrão, esta prévia guarda seus dados no navegador e não envia formulários, avaliações ou mensagens a
            servidores do Guaiamu; ao ativar mapa externo ou compartilhar, o navegador acessa o serviço que você
            escolher.
          </p>
        </section>

        <div className="mt-5 space-y-3">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <section key={section.title} className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h2 className="font-display text-headline-sm font-bold text-deep-navy">{section.title}</h2>
                </div>
                <div className="mt-3 space-y-2">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-body-sm leading-relaxed text-deep-navy/70">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <section className="mt-5 rounded-card bg-coastal-mist p-4">
          <h2 className="font-display text-headline-sm font-bold text-deep-navy">Contato e atualização</h2>
          <p className="mt-2 text-body-sm leading-snug text-deep-navy/70">
            O atendimento em uma versão publicada será feito pelo Suporte Guaiamu. Enquanto esta for apenas a prévia
            local, não há canal externo nem destinatário para solicitações de dados.
          </p>
          <p className="mt-2 text-label-sm text-deep-navy/65">
            Última atualização: 29 de novembro de 2026. Este texto descreve a demonstração e não substitui a política de
            privacidade de um produto em produção.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 font-display text-label-md font-bold text-guaiamu-blue">
            <Link href="/terms" className="underline">
              Termos de uso
            </Link>
            <Link href="/business/claim" className="inline-flex items-center gap-1 underline">
              Fluxo Parceiro Guaiamu
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

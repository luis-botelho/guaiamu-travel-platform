import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/components/seo/JsonLd";
import { ArrowRight, FileText, Info, Scale, ShieldCheck, Sparkles, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Termos de uso",
  alternates: { canonical: absoluteUrl("/terms") },
  description:
    "Termos da prévia do Guaiamu: demonstração sem reservas reais, sem pagamentos e com conteúdo de exemplo.",
  openGraph: {
    title: "Termos de uso | Guaiamu",
    description:
      "Termos da prévia do Guaiamu: demonstração sem reservas reais, sem pagamentos e com conteúdo de exemplo.",
    url: "/terms",
  },
};

const SECTIONS = [
  {
    icon: Info,
    title: "1. Aceitação e escopo",
    paragraphs: [
      "Ao navegar por esta prévia, você aceita estas regras. Elas valem somente para a demonstração local do Guaiamu e não criam vínculo contratual com operador de turismo, agência, transportadora ou estabelecimento.",
      "Se você não concordar, basta parar de usar o aplicativo. Nenhum dado seu foi enviado para concordar ou discordar.",
    ],
  },
  {
    icon: Sparkles,
    title: "2. Natureza demonstrativa",
    paragraphs: [
      "Esta é uma amostra funcional da interface. Não realizamos reservas, não vendemos passeios, não processamos pagamentos, não emitimos bilhetes e não confirmamos disponibilidade de embarcações ou guias.",
      "Preços, horários, avaliações, fotos, mensagens e descrições exibidos são ilustrativos. Avaliações e conteúdos criados nesta prévia não representam compra verificada, contratação confirmada nem moderação automática ou humana por uma equipe do Guaiamu.",
      "O protocolo gerado no fluxo de reivindicação é criado no seu dispositivo, com data e hora locais. Ele não é recebido, registrado, analisado ou auditado pelo Guaiamu e não possui validade fora desta prévia.",
    ],
  },
  {
    icon: Users,
    title: "3. Parceiro Guaiamu e mensagens",
    paragraphs: [
      "O fluxo Parceiro Guaiamu permite experimentar como um operador poderia reivindicar um perfil. O formulário começa vazio, valida e-mail e telefone no navegador e não envia nada. Preencher o formulário não transfere titularidade, não concede selo Cadastur, não inicia homologação, não gera prazo de resposta e não autoriza publicação em nome de terceiros.",
      "Anexos selecionados permanecem no dispositivo. Nenhum documento é recebido pela central, analisado ou compartilhado nesta demonstração.",
      "A área de mensagens também é demonstrativa: as conversas ficam no navegador desta prévia, sem envio, recebimento, moderação ou resposta por parte do Guaiamu ou de parceiros.",
    ],
  },
  {
    icon: FileText,
    title: "4. Conteúdo e propriedade intelectual",
    paragraphs: [
      "Textos, ícones, figurinhas, identidade visual e organização das telas pertencem ao Guaiamu ou são usados para ilustrar a prévia. É permitido navegar e compartilhar links para demonstrar o projeto.",
      "Você não deve copiar a identidade, apresentar o protótipo como serviço real nem usar logotipos, nomes ou conteúdo de terceiros exibidos na interface como se fossem seus.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "5. Responsabilidades e limitações",
    paragraphs: [
      "Você é responsável pelas informações que digita nesta prévia. Não insira dados pessoais sensíveis, dados de terceiros ou informações reais que você não queira manter no seu próprio navegador.",
      "O conteúdo criado localmente por você ou exibido como exemplo não passa por verificação de identidade, compra verificada ou moderação automática. O Guaiamu não garante disponibilidade contínua, exatidão de conteúdo ilustrativo, funcionamento em todos os navegadores ou qualquer resultado prático decorrente do uso da demonstração.",
      "Na medida permitida pela lei aplicável, o uso desta prévia é feito por sua conta e risco. Nada aqui afasta direitos que não podem ser renunciados.",
    ],
  },
  {
    icon: Scale,
    title: "6. Privacidade, alterações e contato",
    paragraphs: [
      "O tratamento de informações nesta demonstração é descrito na Política de Privacidade. Resumindo: no modo padrão, os dados ficam no navegador; se você ativar integrações de mapa ou usar Compartilhar, o navegador acessa o serviço externo escolhido; não há lista de marketing nem disparos automáticos.",
      "Estes termos podem ser atualizados para refletir mudanças na prévia. A data da última revisão é mantida no final desta página.",
      "Em uma versão publicada, dúvidas serão atendidas pelo Suporte Guaiamu. Nesta prévia não há canal externo de atendimento operado pelo Guaiamu. Aplica-se a legislação brasileira, com busca de solução amigável antes de qualquer medida formal.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="animate-fade-up px-4 pb-10 pt-5 md:px-8 md:pt-7">
      <div className="mx-auto max-w-3xl">
        <span className="guaiamu-kicker">Termos de uso · Guaiamu</span>
        <h1 className="mt-1 font-display text-headline-lg font-extrabold text-deep-navy md:text-headline-hero">
          Termos de uso da prévia
        </h1>
        <p className="mt-2 max-w-2xl text-body-md leading-snug text-deep-navy/65">
          Regras claras para usar a demonstração sem confundi-la com um serviço real de viagens.
        </p>

        <section className="mt-5 rounded-card bg-warm-sand p-4 ring-1 ring-coral/20">
          <p className="flex items-start gap-2 font-display text-label-lg font-bold text-deep-navy">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-coral-ink" />
            Antes de continuar
          </p>
          <p className="mt-2 text-body-md leading-snug text-deep-navy/80">
            Este app é uma demonstração local: não faz reservas, não cobra valores e não envia seus formulários,
            avaliações ou mensagens a servidores do Guaiamu. Se você usar Compartilhar ou ativar mapa externo, o
            navegador acessa o serviço escolhido.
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
          <h2 className="font-display text-headline-sm font-bold text-deep-navy">Suporte Guaiamu</h2>
          <p className="mt-2 text-body-sm leading-snug text-deep-navy/70">
            O atendimento está previsto para a versão publicada. Nesta prévia, não há canal externo operado pelo
            Guaiamu. O botão Compartilhar apenas abre o serviço escolhido por você, com o título e o link da página; não
            enviamos mensagens por WhatsApp, e-mail ou qualquer outro serviço.
          </p>
          <p className="mt-2 text-label-sm text-deep-navy/65">Última atualização: 29 de novembro de 2026.</p>
          <div className="mt-3 flex flex-wrap gap-3 font-display text-label-md font-bold text-guaiamu-blue">
            <Link href="/privacy" className="underline">
              Política de Privacidade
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

import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const STEPS = [
  {
    icon: CheckCircle2,
    title: "Documentos enviados",
    status: "Concluído",
    detail: "CNH Náutica e Registro Cadastur/TIE recebidos pela central.",
    tone: "green" as const,
    current: false,
  },
  {
    icon: Clock,
    title: "Validação pela Capitania Guaiamu",
    status: "Em curso",
    detail: "Verificação de conformidade náutica e vínculo local em Angra dos Reis.",
    tone: "blue" as const,
    current: true,
  },
  {
    icon: Lock,
    title: "Liberação do Painel do Operador",
    status: "Prazo estimado: até 24h úteis",
    detail: "Acesso total para publicar novas experiências marítimas, gerenciar vagas e receber reservas.",
    tone: "sand" as const,
    current: false,
  },
];

export default function ClaimSuccessPage() {
  return (
    <div className="animate-fade-up pb-6">
      <section className="bg-coastal-gradient px-4 pb-6 pt-6 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white shadow-float backdrop-blur-md">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <Badge tone="sand" className="mt-3 bg-white/90">
          Solicitação Recebida
        </Badge>
        <h1 className="mt-3 font-display text-headline-hero font-extrabold text-white">Seu pedido foi enviado.</h1>
        <p className="mx-auto mt-2 max-w-sm text-body-md leading-snug text-white/85">
          Nossa equipe vai revisar suas informações e avisar quando seu perfil estiver liberado.
        </p>
      </section>

      <div className="px-4 pt-4">
        <section className="overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
          <div className="flex items-center justify-between gap-2 bg-primary-soft px-4 py-3">
            <div>
              <span className="block font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">
                Número de Protocolo
              </span>
              <span className="font-display text-headline-md font-extrabold text-deep-navy">#GUA-2025-8849</span>
            </div>
            <Badge tone="blue" icon={<Sparkles className="h-3 w-3" />}>
              Análise Prioritária
            </Badge>
          </div>
          <div className="space-y-3 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coastal-mist text-guaiamu-blue">
                <Anchor className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-label-sm text-deep-navy/50">Negócio Solicitado</span>
                <span className="font-display text-label-lg font-bold text-deep-navy">
                  Lancha Guaiamu Blue &amp; Expedições
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coastal-mist text-guaiamu-blue">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-label-sm text-deep-navy/50">Titular</span>
                <span className="font-display text-label-lg font-bold text-deep-navy">Capitão Renan Silva</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coastal-mist text-guaiamu-blue">
                <CalendarDays className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-label-sm text-deep-navy/50">Data de Envio</span>
                <span className="font-display text-label-lg font-bold text-deep-navy">Hoje, às 14:32</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
              <FileText className="h-4 w-4" />
            </span>
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">O que acontece agora?</h2>
          </div>
          <ol className="mt-4 space-y-0">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative flex gap-3 pb-5 last:pb-0">
                {index < STEPS.length - 1 ? (
                  <span className="absolute left-[19px] top-10 h-[calc(100%-2rem)] w-0.5 bg-coastal-line" />
                ) : null}
                <span
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    step.tone === "green"
                      ? "bg-mangrove-green text-white"
                      : step.tone === "blue"
                        ? "bg-guaiamu-blue text-white"
                        : "bg-coastal-line text-deep-navy/60"
                  }`}
                >
                  <step.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-label-lg font-bold text-deep-navy">{step.title}</p>
                    <span
                      className={`font-display text-label-sm font-bold ${
                        step.current ? "text-coral" : step.tone === "green" ? "text-mangrove-green" : "text-deep-navy/50"
                      }`}
                    >
                      {step.status}
                    </span>
                  </div>
                  <p className="mt-1 text-body-sm leading-snug text-deep-navy/65">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-4 flex gap-3 rounded-card bg-warm-sand p-4 ring-1 ring-coral/15">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-coral shadow-sm">
            <MessageCircle className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Fique atento aos seus canais</h2>
            <p className="mt-1 text-body-sm leading-snug text-deep-navy/75">
              Enviaremos atualizações no WhatsApp <strong className="font-display font-bold">(24) 99882-1234</strong> e
              no e-mail <strong className="font-display font-bold">contato@lanchaguaiamu.com.br</strong>.
            </p>
          </div>
        </section>

        <div className="mt-5 space-y-2">
          <Link href="/" className="guaiamu-primary w-full">
            <Compass className="h-5 w-5" />
            Explorar o app enquanto espera
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/business/dashboard" className="guaiamu-secondary w-full">
            <ShieldCheck className="h-5 w-5" />
            Acessar Painel (Modo Prévia)
          </Link>
        </div>

        <section className="mt-5 flex items-center gap-3 rounded-2xl bg-coastal-mist p-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-guaiamu-blue shadow-sm">
            <Phone className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-label-lg font-bold text-deep-navy">Dúvidas ou urgência com a embarcação?</p>
            <p className="text-body-sm text-deep-navy/60">Fale com a Capitania Guaiamu no WhatsApp</p>
          </div>
          <a
            href="https://wa.me/5524998821234"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com a Capitania Guaiamu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-guaiamu-blue text-white"
          >
            <Check className="h-4 w-4" />
          </a>
        </section>
      </div>
    </div>
  );
}

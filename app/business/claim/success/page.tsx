"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Info,
  Lock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const STORAGE_KEY = "guaiamu.claim.preview";

type PreviewRecord = {
  protocol: string;
  registeredAt: string;
  contactConsent: boolean;
  newsConsent: boolean;
};

const STEPS = [
  {
    icon: FileText,
    title: "Prévia registrada neste navegador",
    status: "Registrado nesta prévia",
    detail: "Nenhum documento foi recebido e nenhum envio foi feito a qualquer servidor.",
    tone: "green" as const,
    current: true,
  },
  {
    icon: Clock,
    title: "Revisão pelo time Parceiro Guaiamu",
    status: "Não iniciada",
    detail: "Só existiria em uma versão conectada a um serviço real. Aqui nada sai do seu dispositivo.",
    tone: "blue" as const,
    current: false,
  },
  {
    icon: Lock,
    title: "Liberação do Painel do Operador",
    status: "Sem prazo nesta prévia",
    detail: "Não prometemos prazo nem acesso real: esta é uma demonstração local.",
    tone: "sand" as const,
    current: false,
  },
];

function readPreview(): PreviewRecord | null {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null") as (Partial<PreviewRecord> & { consentContact?: boolean; consentNews?: boolean }) | null;
    if (!stored || typeof stored.protocol !== "string" || !/^GUA-\d{8}-\d{4}$/.test(stored.protocol) ||
        typeof stored.registeredAt !== "string" || Number.isNaN(new Date(stored.registeredAt).getTime())) {
      return null;
    }
    // Normaliza o formato antigo e elimina qualquer nome que tenha sido persistido anteriormente.
    const record: PreviewRecord = {
      protocol: stored.protocol,
      registeredAt: stored.registeredAt,
      contactConsent: (stored.contactConsent ?? stored.consentContact) === true,
      newsConsent: (stored.newsConsent ?? stored.consentNews) === true,
    };
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(record)); } catch { /* leitura já concluída */ }
    return record;
  } catch {
    return null;
  }
}

function formatRegisteredAt(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Horário indisponível nesta prévia";
  const day = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long" }).format(date);
  const time = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(date);
  return `${day}, às ${time}`;
}

export default function ClaimSuccessPage() {
  const [preview, setPreview] = React.useState<PreviewRecord | null | undefined>(undefined);

  React.useEffect(() => {
    setPreview(readPreview());
  }, []);

  if (preview === undefined) return <p role="status" className="p-4">Verificando a prévia neste navegador...</p>;
  if (preview === null) return (
    <section className="mx-4 mt-6 rounded-card bg-white p-4 shadow-card">
      <h1 className="font-display text-headline-sm font-bold">Nenhuma prévia registrada</h1>
      <p className="mt-2 text-body-sm">Nenhum protocolo foi encontrado nesta sessão. Preencha o formulário com dados fictícios para iniciar uma demonstração local.</p>
      <Link href="/business/claim" className="guaiamu-primary mt-4 w-full">Iniciar demonstração</Link>
    </section>
  );

  return (
    <div className="animate-fade-up pb-6">
      <section className="bg-coastal-gradient px-4 pb-6 pt-6 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white shadow-float backdrop-blur-md">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <Badge tone="sand" className="mt-3 bg-white/90">
          Registrado nesta prévia
        </Badge>
        <h1 className="mt-3 font-display text-headline-hero font-extrabold text-white">Prévia registrada no seu navegador.</h1>
        <p className="mx-auto mt-2 max-w-sm text-body-md leading-snug text-white/85">
          Nenhuma solicitação foi enviada e nenhum documento foi recebido. O registro existe apenas nesta demonstração
          local.
        </p>
      </section>

      <div className="px-4 pt-4">
        <section className="overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
          <div className="flex items-center justify-between gap-2 bg-primary-soft px-4 py-3">
            <div>
              <span className="block font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">
                Protocolo local
              </span>
              <span className="font-display text-headline-md font-extrabold text-deep-navy" aria-live="polite">
                {preview ? preview.protocol : "Gerando no dispositivo..."}
              </span>
            </div>
            <Badge tone="sand">Sem envio</Badge>
          </div>
          <div className="space-y-3 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coastal-mist text-guaiamu-blue">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-label-sm text-deep-navy/65">Perfil em prévia</span>
                <span className="font-display text-label-lg font-bold text-deep-navy">Selecionado na demonstração</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coastal-mist text-guaiamu-blue">
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-label-sm text-deep-navy/65">Titular</span>
                <span className="font-display text-label-lg font-bold text-deep-navy">
                  Dados não armazenados
                </span>
                <span className="block text-label-sm text-deep-navy/65"> Não armazenamos nome, e-mail, telefone ou documentos.</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coastal-mist text-guaiamu-blue">
                <CalendarDays className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-label-sm text-deep-navy/65">Registrado em</span>
                <span className="font-display text-label-lg font-bold text-deep-navy">
                  {preview ? formatRegisteredAt(preview.registeredAt) : "Horário do seu dispositivo"}
                </span>
              </div>
            </div>
            <p className="rounded-2xl bg-coastal-mist p-3 text-body-sm leading-snug text-deep-navy/70">
              Estado: <strong className="font-display font-bold">registrado nesta prévia</strong>. O horário acima é gerado
              no cliente e não comprova recebimento por nenhuma central.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-label-sm text-deep-navy/60">
              <span>Contato sobre a solicitação: {preview?.contactConsent ? "autorizado nesta prévia" : "não autorizado"}</span>
              <span>Novidades: {preview?.newsConsent ? "interesse registrado nesta prévia" : "sem interesse"}</span>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
              <Info className="h-4 w-4" />
            </span>
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Como funciona esta prévia?</h2>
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
                        step.current
                          ? "text-coral-ink"
                          : step.tone === "green"
                            ? "text-green-ink"
                            : "text-deep-navy/65"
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
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-coral-ink shadow-sm">
            <MessageCircle className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Nenhuma mensagem foi enviada</h2>
            <p className="mt-1 text-body-sm leading-snug text-deep-navy/75">
              Não enviamos WhatsApp, e-mail nem atualizações. Se você marcou autorização de contato, ela ficou apenas nesta
              sessão do navegador e não gera lista de marketing. Em uma versão publicada, o atendimento será feito pelo
              Suporte Guaiamu.
            </p>
            <div className="mt-2 flex flex-wrap gap-3 font-display text-label-md font-bold text-guaiamu-blue">
              <Link href="/privacy" className="underline">
                Privacidade
              </Link>
              <Link href="/terms" className="underline">
                Termos de uso
              </Link>
            </div>
          </div>
        </section>

        <div className="mt-5 space-y-2">
          <Link href="/" className="guaiamu-primary w-full">
            <Compass className="h-5 w-5" />
            Voltar a explorar o Guaiamu
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/business/dashboard" className="guaiamu-secondary w-full">
            <ShieldCheck className="h-5 w-5" />
            Acessar Painel (Modo Prévia)
          </Link>
        </div>

        <section className="mt-5 flex items-center gap-3 rounded-2xl bg-coastal-mist p-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-guaiamu-blue shadow-sm">
            <MessageCircle className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-label-lg font-bold text-deep-navy">Suporte Guaiamu</p>
            <p className="text-body-sm text-deep-navy/60">
              Atendimento previsto para a versão publicada; nenhum contato externo é usado nesta prévia.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

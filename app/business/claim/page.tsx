"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Anchor,
  ArrowRight,
  BadgeCheck,
  Camera,
  CheckCircle2,
  CreditCard,
  FileText,
  Lock,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { IMG } from "@/lib/data";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { useApp } from "@/app/providers";
import { cn } from "@/lib/utils";

const RELATIONS = [
  "Proprietário / Comandante",
  "Sócio Administrador",
  "Gerente de Operações",
  "Agente Autorizado",
] as const;

const INITIAL_FORM = {
  name: "Capitão Renan Silva",
  email: "contato@lanchaguaiamu.com.br",
  phone: "(24) 99882-1234",
  company: "Lancha Guaiamu Blue Turismo Náutico ME",
  document: "19.482.012/0001-90",
};

export default function ClaimPage() {
  const router = useRouter();
  const { showToast } = useApp();
  const [form, setForm] = React.useState(INITIAL_FORM);
  const [relation, setRelation] = React.useState<string>(RELATIONS[0]);
  const [files, setFiles] = React.useState<string[]>([
    "CNH_Renan_Capitao_CostaVerde.pdf (1.8 MB)",
    "TIE_Embarcacao_Guaiamu_2024.jpg (3.2 MB)",
    "",
  ]);

  const attachedCount = files.filter(Boolean).length;

  function update(field: keyof typeof INITIAL_FORM, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function attach(index: number, event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const size = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    setFiles((current) => current.map((item, position) => (position === index ? `${file.name} (${size})` : item)));
    showToast("Documento anexado com sucesso.");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.company || !form.document) {
      showToast("Confira os dados do titular antes de enviar.");
      return;
    }
    showToast("Solicitação enviada! Abrindo o protocolo...");
    router.push("/business/claim/success");
  }

  return (
    <div className="animate-fade-up pb-6">
      <section className="bg-coastal-gradient px-4 pb-5 pt-4">
        <div className="flex items-center gap-2 text-label-sm font-bold uppercase tracking-[0.14em] text-white/80">
          <BadgeCheck className="h-3.5 w-3.5" />
          Guaiamu Partner · Verificação de Negócio
        </div>
        <span className="mt-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-md">
          <ShieldCheck className="h-6 w-6" />
        </span>
        <h1 className="mt-3 font-display text-headline-hero font-extrabold text-white">Este negócio é seu?</h1>
        <p className="mt-2 max-w-sm text-body-md leading-snug text-white/85">
          Reivindique seu perfil no Guaiamu para atualizar suas informações, publicar experiências e se conectar com
          viajantes.
        </p>
        <Badge tone="sand" className="mt-3 bg-white/90">
          Verificação Oficial
        </Badge>
      </section>

      <div className="px-4 pt-4">
        <section className="overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
          <div className="relative h-36 bg-coastal-mist">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.guaiamuBlue} alt="Lancha Guaiamu Blue" className="h-full w-full object-cover" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-display text-label-sm font-bold text-deep-navy shadow-sm backdrop-blur-md">
              <Camera className="h-3.5 w-3.5" />
              14 fotos
            </span>
            <span className="absolute right-3 top-3">
              <Badge tone="coral">Aguardando Titularidade</Badge>
            </span>
          </div>
          <div className="p-4">
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">
              Lancha Guaiamu Blue &amp; Expedições
            </h2>
            <p className="mt-1 flex items-center gap-1 text-body-sm text-deep-navy/60">
              <Anchor className="h-3.5 w-3.5 shrink-0 text-guaiamu-blue" />
              Cais de Santa Luzia &amp; Enseada do Abraão, Angra
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-coral text-coral" />
              <span className="font-display text-label-lg font-bold text-deep-navy">4.9</span>
              <span className="text-label-sm text-deep-navy/55">(128 avaliações)</span>
            </div>
            <div className="mt-3 border-t border-coastal-line pt-3">
              <span className="block font-display text-label-sm font-bold uppercase tracking-wide text-deep-navy/50">
                Tipo de Operação:
              </span>
              <span className="text-body-sm text-deep-navy/80">
                Passeios Náuticos Privativos &amp; Roteiros
              </span>
            </div>
          </div>
        </section>

        <section className="mt-4 flex items-center gap-3 rounded-card bg-warm-sand p-3 ring-1 ring-coral/15">
          <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.mascotCaptain} alt="Capitão Guaiamu" className="h-full w-full object-cover" />
          </span>
          <div className="min-w-0">
            <span className="flex items-center gap-1 font-display text-label-sm font-bold uppercase tracking-wide text-coral">
              <Sparkles className="h-3.5 w-3.5" />
              Dica do Capitão Guaiamu
            </span>
            <p className="mt-1 text-body-sm leading-snug text-deep-navy/75">
              Comprovando sua identidade e vínculo com o negócio, você ganha o selo oficial Cadastur Verificado e
              gerencia passeios, horários e reservas direto pelo app!
            </p>
          </div>
        </section>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <section className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                <Users className="h-4 w-4" />
              </span>
              <h2 className="font-display text-headline-sm font-bold text-deep-navy">Dados do Titular</h2>
            </div>
            <div className="mt-4 space-y-3">
              <Input
                id="holder-name"
                label="Nome completo do responsável"
                icon={<Users className="h-4 w-4" />}
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Ex: Capitão Renan Silva"
                autoComplete="name"
              />
              <Input
                id="holder-email"
                type="email"
                label="E-mail corporativo ou de contato"
                icon={<FileText className="h-4 w-4" />}
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="contato@lanchaguaiamu.com.br"
                autoComplete="email"
              />
              <Input
                id="holder-phone"
                type="tel"
                label="Telefone / WhatsApp com DDD"
                icon={<Phone className="h-4 w-4" />}
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
                placeholder="(24) 99882-1234"
                autoComplete="tel"
              />
              <Input
                id="holder-company"
                label="Razão Social ou Nome Fantasia"
                icon={<Anchor className="h-4 w-4" />}
                value={form.company}
                onChange={(event) => update("company", event.target.value)}
                placeholder="Lancha Guaiamu Blue Turismo Náutico ME"
              />
              <Input
                id="holder-document"
                label="CNPJ ou CPF do operador marítimo"
                icon={<CreditCard className="h-4 w-4" />}
                value={form.document}
                onChange={(event) => update("document", event.target.value)}
                placeholder="19.482.012/0001-90"
              />
              <div>
                <label htmlFor="holder-relation" className="mb-1.5 block font-display text-label-md font-bold text-deep-navy">
                  Relação com o negócio
                </label>
                <select
                  id="holder-relation"
                  className="guaiamu-input"
                  value={relation}
                  onChange={(event) => setRelation(event.target.value)}
                >
                  {RELATIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                  <FileText className="h-4 w-4" />
                </span>
                <h2 className="font-display text-headline-sm font-bold text-deep-navy">Comprovações e Licenças</h2>
              </div>
              <span className="shrink-0 font-display text-label-md font-bold text-guaiamu-blue">
                {attachedCount} de 3 anexados
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {[
                { title: "Documento de Identidade", icon: BadgeCheck },
                { title: "Cadastur PJ ou TIE Marinha", icon: ShieldCheck },
              ].map((document, index) => (
                <div key={document.title} className="rounded-2xl border border-coastal-line bg-coastal-mist p-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-guaiamu-blue shadow-sm">
                      <document.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-label-lg font-bold text-deep-navy">{document.title}</p>
                      <p className="truncate text-label-sm text-deep-navy/55">{files[index]}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 border-t border-coastal-line pt-2">
                    <span className="flex items-center gap-1 text-label-sm font-bold text-mangrove-green">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Pronto para validação
                    </span>
                    <label
                      htmlFor={`doc-${index}`}
                      className="cursor-pointer font-display text-label-md font-bold text-guaiamu-blue hover:underline"
                    >
                      Substituir
                    </label>
                    <input
                      id={`doc-${index}`}
                      type="file"
                      accept=".pdf,image/*"
                      className="sr-only"
                      onChange={(event) => attach(index, event)}
                    />
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-dashed border-guaiamu-blue/35 bg-primary-soft/40 p-3 text-center">
                <FileText className="mx-auto h-6 w-6 text-guaiamu-blue" />
                <p className="mt-1 font-display text-label-lg font-bold text-deep-navy">
                  Cartão CNPJ ou Comprovante de Endereço
                </p>
                <p className="mt-0.5 text-label-sm text-deep-navy/55">
                  {files[2] || "Toque para selecionar imagem ou PDF (máx. 10MB)"}
                </p>
                <label
                  htmlFor="doc-2"
                  className={cn(
                    "mt-2 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 font-display text-label-md font-bold text-guaiamu-blue shadow-sm",
                    files[2] && "bg-mangrove-green text-white",
                  )}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {files[2] ? "Documento anexado" : "Adicionar documento"}
                </label>
                <input
                  id="doc-2"
                  type="file"
                  accept=".pdf,image/*"
                  className="sr-only"
                  onChange={(event) => attach(2, event)}
                />
              </div>
            </div>
          </section>

          <button type="submit" className="guaiamu-primary w-full">
            <ShieldCheck className="h-5 w-5" />
            Reivindicar este perfil
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => showToast("Cadastro de novo negócio disponível em breve.")}
            className="guaiamu-secondary w-full"
          >
            <Anchor className="h-5 w-5" />
            Cadastrar um novo negócio
          </button>
        </form>

        <section className="mt-4 rounded-card bg-coastal-mist p-4">
          <p className="flex items-center gap-2 font-display text-label-lg font-bold text-deep-navy">
            <Lock className="h-4 w-4 text-guaiamu-blue" />
            Ambiente Seguro e Homologado
          </p>
          <p className="mt-1 text-body-sm leading-snug text-deep-navy/65">
            Seus dados estão protegidos. A validação leva até 24h úteis pela equipe local de homologação caiçara de
            Angra dos Reis.
          </p>
          <a
            href="https://wa.me/5524998821234?text=Preciso%20de%20aux%C3%ADlio%20mar%C3%ADtimo%20com%20a%20reivindica%C3%A7%C3%A3o"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-display text-label-md font-bold text-guaiamu-blue"
          >
            <Phone className="h-4 w-4" />
            Precisa de auxílio marítimo? Fale com a capitania Guaiamu
          </a>
        </section>
      </div>
    </div>
  );
}

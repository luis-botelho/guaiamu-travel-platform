"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Anchor,
  ArrowRight,
  BadgeCheck,
  CreditCard,
  FileText,
  Info,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { useApp } from "@/app/providers";

const RELATIONS = [
  "Proprietário / Comandante",
  "Sócio Administrador",
  "Gerente de Operações",
  "Agente Autorizado",
] as const;

const STORAGE_KEY = "guaiamu.claim.preview";

type FormField = "name" | "email" | "phone" | "company" | "document";
type FormState = Record<FormField, string>;
type FormErrors = Partial<Record<FormField | "relation" | "files", string>>;

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  document: "",
};

const DOCUMENTS = [
  { title: "Documento de Identidade", icon: BadgeCheck },
  { title: "Cadastur PJ ou TIE Marinha", icon: ShieldCheck },
  { title: "Cartão CNPJ ou Comprovante de Endereço", icon: FileText },
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function createProtocol(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const randomSource =
    typeof window !== "undefined" && window.crypto?.getRandomValues
      ? window.crypto.getRandomValues(new Uint32Array(1))[0]
      : Math.floor(Math.random() * 10000);
  const sequence = String(randomSource % 10000).padStart(4, "0");
  return `GUA-${year}${month}${day}-${sequence}`;
}

function validate(form: FormState, relation: string): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Informe o nome do responsável.";
  if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Informe um e-mail válido, como nome@empresa.com.br.";
  const phone = onlyDigits(form.phone);
  if (phone.length < 10 || phone.length > 11) errors.phone = "Informe telefone com DDD (10 ou 11 dígitos).";
  if (!form.company.trim()) errors.company = "Informe o nome do negócio.";
  const document = onlyDigits(form.document);
  if (document.length !== 11 && document.length !== 14) errors.document = "Informe CPF (11 dígitos) ou CNPJ (14 dígitos).";
  if (!relation) errors.relation = "Selecione sua relação com o negócio.";
  return errors;
}

export default function ClaimPage() {
  const router = useRouter();
  const { showToast } = useApp();
  const [form, setForm] = React.useState<FormState>(EMPTY_FORM);
  const [relation, setRelation] = React.useState("");
  const [fileNames, setFileNames] = React.useState<Array<string | null>>([null, null, null]);
  const [consentContact, setConsentContact] = React.useState(false);
  const [consentNews, setConsentNews] = React.useState(false);
  const [errors, setErrors] = React.useState<FormErrors>({});

  const attachedCount = fileNames.filter(Boolean).length;
  const hasErrors = Object.values(errors).some(Boolean);

  function update(field: FormField, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
  }

  function attach(index: number, event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setErrors((current) => ({ ...current, files: "O arquivo deve ter no máximo 10 MB." }));
      event.target.value = "";
      return;
    }
    const size = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    setFileNames((current) => current.map((item, position) => (position === index ? `${file.name} (${size})` : item)));
    setErrors((current) => ({ ...current, files: undefined }));
    showToast("Arquivo selecionado nesta prévia. Nenhum upload foi feito.");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const foundErrors = validate(form, relation);
    setErrors(foundErrors);
    const firstInvalid = (["name", "email", "phone", "company", "document", "relation"] as const).find(
      (field) => foundErrors[field],
    );
    if (firstInvalid) {
      document.getElementById(`holder-${firstInvalid}`)?.focus();
      return;
    }

    const now = new Date();
    const record = {
      protocol: createProtocol(now),
      registeredAt: now.toISOString(),
      holderName: form.name.trim(),
      consentContact,
      consentNews,
    };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // A prévia continua funcionando mesmo se o navegador bloquear sessionStorage.
    }
    showToast("Prévia registrada no seu navegador. Nada foi enviado.");
    router.push("/business/claim/success");
  }

  return (
    <div className="animate-fade-up pb-6">
      <section className="bg-coastal-gradient px-4 pb-5 pt-4">
        <div className="flex items-center gap-2 text-label-sm font-bold uppercase tracking-[0.14em] text-white/80">
          <BadgeCheck className="h-3.5 w-3.5" />
          Parceiro Guaiamu · Verificação de Negócio
        </div>
        <span className="mt-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-md">
          <ShieldCheck className="h-6 w-6" />
        </span>
        <h1 className="mt-3 font-display text-headline-hero font-extrabold text-white">Este negócio é seu?</h1>
        <p className="mt-2 max-w-sm text-body-md leading-snug text-white/85">
          Reivindique seu perfil no Guaiamu para atualizar informações e publicar experiências. Esta é uma demonstração
          local: nada é enviado a servidores.
        </p>
        <Badge tone="sand" className="mt-3 bg-white/90">
          Fluxo de demonstração
        </Badge>
      </section>

      <div className="px-4 pt-4">
        <section className="overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
          <div className="relative flex h-28 items-center justify-center bg-coastal-mist">
            <ShieldCheck className="h-12 w-12 text-guaiamu-blue/70" aria-hidden="true" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-display text-label-sm font-bold text-deep-navy shadow-sm backdrop-blur-md">
              <Info className="h-3.5 w-3.5" />
              Perfil em prévia
            </span>
            <span className="absolute right-3 top-3">
              <Badge tone="sand">Aguardando titularidade</Badge>
            </span>
          </div>
          <div className="p-4">
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Perfil selecionado nesta prévia</h2>
            <p className="mt-1 text-body-sm leading-snug text-deep-navy/65">
              Nenhum dado de terceiro vem preenchido. Preencha abaixo apenas as suas informações.
            </p>
            <div className="mt-3 border-t border-coastal-line pt-3">
              <span className="block font-display text-label-sm font-bold uppercase tracking-wide text-deep-navy/65">
                Tipo de operação
              </span>
              <span className="text-body-sm text-deep-navy/80">Passeios náuticos e roteiros locais</span>
            </div>
          </div>
        </section>

        <section className="mt-4 flex items-center gap-3 rounded-card bg-warm-sand p-3 ring-1 ring-coral/15">
          <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white/70">
            <GuaiamuMascot pose="local_guide" size={56} label="Guaiamu" />
          </span>
          <div className="min-w-0">
            <span className="flex items-center gap-1 font-display text-label-sm font-bold uppercase tracking-wide text-coral-ink">
              <Sparkles className="h-3.5 w-3.5" />
              Dica do Guaiamu
            </span>
            <p className="mt-1 text-body-sm leading-snug text-deep-navy/75">
              Em uma versão conectada a um serviço real, a comprovação de vínculo permitiria gerenciar passeios e
              horários. Aqui nada é enviado e nenhum selo é concedido.
            </p>
          </div>
        </section>

        <form onSubmit={submit} noValidate className="mt-5 space-y-4">
          {hasErrors ? (
            <div role="alert" className="rounded-2xl bg-coral/10 p-3 text-body-sm font-bold text-coral-ink">
              Nada foi enviado. Revise os campos destacados antes de registrar a prévia.
            </div>
          ) : null}

          <section className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                <Users className="h-4 w-4" />
              </span>
              <h2 className="font-display text-headline-sm font-bold text-deep-navy">Dados do Titular</h2>
            </div>
            <p className="mt-2 text-body-sm text-deep-navy/65">
              O formulário começa vazio. E-mail, telefone e documentos são usados apenas para validar nesta página e não
              são gravados.
            </p>
            <div className="mt-4 space-y-3">
              <Input
                id="holder-name"
                label="Nome completo do responsável"
                icon={<Users className="h-4 w-4" />}
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Seu nome completo"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "holder-name-error" : undefined}
              />
              {errors.name ? (
                <p id="holder-name-error" className="text-label-sm font-bold text-coral-ink">
                  {errors.name}
                </p>
              ) : null}

              <Input
                id="holder-email"
                type="email"
                label="E-mail de contato"
                icon={<FileText className="h-4 w-4" />}
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="seu@email.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "holder-email-error" : undefined}
              />
              {errors.email ? (
                <p id="holder-email-error" className="text-label-sm font-bold text-coral-ink">
                  {errors.email}
                </p>
              ) : null}

              <Input
                id="holder-phone"
                type="tel"
                label="Telefone com DDD"
                icon={<MessageCircle className="h-4 w-4" />}
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
                placeholder="(00) 00000-0000"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "holder-phone-error" : undefined}
              />
              {errors.phone ? (
                <p id="holder-phone-error" className="text-label-sm font-bold text-coral-ink">
                  {errors.phone}
                </p>
              ) : null}

              <Input
                id="holder-company"
                label="Razão Social ou Nome Fantasia"
                icon={<Anchor className="h-4 w-4" />}
                value={form.company}
                onChange={(event) => update("company", event.target.value)}
                placeholder="Nome do seu negócio"
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? "holder-company-error" : undefined}
              />
              {errors.company ? (
                <p id="holder-company-error" className="text-label-sm font-bold text-coral-ink">
                  {errors.company}
                </p>
              ) : null}

              <Input
                id="holder-document"
                label="CNPJ ou CPF do operador marítimo"
                icon={<CreditCard className="h-4 w-4" />}
                value={form.document}
                onChange={(event) => update("document", event.target.value)}
                placeholder="00.000.000/0001-00"
                aria-invalid={Boolean(errors.document)}
                aria-describedby={errors.document ? "holder-document-error" : undefined}
              />
              {errors.document ? (
                <p id="holder-document-error" className="text-label-sm font-bold text-coral-ink">
                  {errors.document}
                </p>
              ) : null}

              <div>
                <label htmlFor="holder-relation" className="mb-1.5 block font-display text-label-md font-bold text-deep-navy">
                  Relação com o negócio
                </label>
                <select
                  id="holder-relation"
                  className="guaiamu-input"
                  value={relation}
                  onChange={(event) => {
                    setRelation(event.target.value);
                    setErrors((current) => ({ ...current, relation: undefined }));
                  }}
                  aria-invalid={Boolean(errors.relation)}
                  aria-describedby={errors.relation ? "holder-relation-error" : undefined}
                >
                  <option value="">Selecione sua relação</option>
                  {RELATIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.relation ? (
                  <p id="holder-relation-error" className="mt-1.5 text-label-sm font-bold text-coral-ink">
                    {errors.relation}
                  </p>
                ) : null}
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
                {attachedCount} de 3 selecionados
              </span>
            </div>
            <p className="mt-2 text-body-sm leading-snug text-deep-navy/65">
              Os arquivos ficam apenas no seu dispositivo. Nenhum documento é recebido, analisado ou enviado nesta prévia.
            </p>

            <div className="mt-4 space-y-2">
              {DOCUMENTS.map((document, index) => {
                const Icon = document.icon;
                const fileName = fileNames[index];
                return (
                  <div key={document.title} className="rounded-2xl border border-coastal-line bg-coastal-mist p-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-guaiamu-blue shadow-sm">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-label-lg font-bold text-deep-navy">{document.title}</p>
                        <p className="truncate text-label-sm text-deep-navy/65">
                          {fileName ?? "Nenhum arquivo selecionado"}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 border-t border-coastal-line pt-2">
                      <span className="flex items-center gap-1 text-label-sm font-bold text-deep-navy/65">
                        <Info className="h-3.5 w-3.5" />
                        {fileName ? "Selecionado localmente" : "Opcional nesta prévia"}
                      </span>
                      <label
                        htmlFor={`doc-${index}`}
                        className="cursor-pointer font-display text-label-md font-bold text-guaiamu-blue hover:underline"
                      >
                        {fileName ? "Trocar" : "Selecionar"}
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
                );
              })}
              {errors.files ? (
                <p role="alert" className="text-label-sm font-bold text-coral-ink">
                  {errors.files}
                </p>
              ) : null}
            </div>
          </section>

          <section className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                <Lock className="h-4 w-4" />
              </span>
              <h2 className="font-display text-headline-sm font-bold text-deep-navy">Privacidade e contato</h2>
            </div>
            <p className="mt-2 text-body-sm leading-snug text-deep-navy/65">
              As duas opções abaixo estão desmarcadas. Nenhuma delas inscreve seu e-mail em lista de marketing nesta
              demonstração.
            </p>

            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-coastal-line p-3">
                <input
                  id="consent-contact"
                  type="checkbox"
                  checked={consentContact}
                  onChange={(event) => setConsentContact(event.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#0969DA]"
                />
                <div className="min-w-0">
                  <label htmlFor="consent-contact" className="block cursor-pointer text-body-sm leading-snug text-deep-navy/80">
                    Autorizo ser contatado exclusivamente sobre esta solicitação, caso este fluxo seja conectado a um
                    serviço real no futuro.
                  </label>
                  <Link href="/privacy" className="mt-1 inline-block font-display text-label-md font-bold text-guaiamu-blue underline">
                    Entenda como seus dados seriam usados
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-coastal-line p-3">
                <input
                  id="consent-news"
                  type="checkbox"
                  checked={consentNews}
                  onChange={(event) => setConsentNews(event.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#0969DA]"
                />
                <div className="min-w-0">
                  <label htmlFor="consent-news" className="block cursor-pointer text-body-sm leading-snug text-deep-navy/80">
                    Quero receber novidades do Guaiamu (opcional). Nesta prévia isso não cadastra lista nem envia e-mails.
                  </label>
                  <p className="mt-1 text-label-sm text-deep-navy/65">
                    Você pode retirar o consentimento a qualquer momento. Consulte a{" "}
                    <Link href="/privacy" className="font-bold text-guaiamu-blue underline">
                      Política de Privacidade
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          <button type="submit" className="guaiamu-primary w-full">
            <ShieldCheck className="h-5 w-5" />
            Registrar prévia de reivindicação
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => showToast("Cadastro de novo negócio disponível apenas em versão futura; nada foi criado.")}
            className="guaiamu-secondary w-full"
          >
            <Anchor className="h-5 w-5" />
            Cadastrar um novo negócio
          </button>
        </form>

        <section className="mt-4 rounded-card bg-coastal-mist p-4">
          <p className="flex items-center gap-2 font-display text-label-lg font-bold text-deep-navy">
            <Lock className="h-4 w-4 text-guaiamu-blue" />
            Prévia local, sem envio de dados
          </p>
          <p className="mt-1 text-body-sm leading-snug text-deep-navy/65">
            Seus dados não saem deste navegador. Não há homologação, recebimento de documentos, prazo de resposta nem
            protocolo com validade externa. O protocolo exibido a seguir é gerado apenas no seu dispositivo.
          </p>
          <p className="mt-2 flex items-center gap-1.5 font-display text-label-md font-bold text-guaiamu-blue">
            <MessageCircle className="h-4 w-4" />
            Suporte Guaiamu
          </p>
          <p className="mt-1 text-label-sm text-deep-navy/65">
            Canal de atendimento previsto para a versão publicada. Nenhum link externo ou contato de terceiro é usado
            nesta prévia.
          </p>
          <div className="mt-2 flex flex-wrap gap-3 font-display text-label-md font-bold text-guaiamu-blue">
            <Link href="/privacy" className="underline">
              Privacidade
            </Link>
            <Link href="/terms" className="underline">
              Termos de uso
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

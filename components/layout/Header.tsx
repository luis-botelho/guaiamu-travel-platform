"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Anchor, Bell, ChevronDown, ChevronLeft, MapPin, MessageCircle, Search, ShieldCheck, Sparkles, Waves } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { IMG } from "@/lib/data";
import { useApp } from "@/app/providers";
import { cn } from "@/lib/utils";

const REGIONS = [
  { label: "Angra dos Reis & Ilha Grande", note: "365 ilhas para viver" },
  { label: "Ilha Grande · Vila do Abraão", note: "Trilhas, praias e cais" },
  { label: "Conceição de Jacareí", note: "Travessia mais rápida" },
  { label: "Mangaratiba", note: "Barca tradicional" },
];

const ALERTS = [
  { icon: Waves, title: "Mar calmo na Lagoa Azul", note: "0,4 m · visibilidade ótima", tone: "text-guaiamu-blue bg-primary-soft" },
  { icon: Anchor, title: "Embarque amanhã às 09:30", note: "Cais de Santa Luzia · Lancha Guaiamu Blue", tone: "text-coral-ink bg-coral/10" },
  { icon: ShieldCheck, title: "Cadastur do seu guia validada", note: "Capitão Renan Silva · documentação ativa", tone: "text-green-ink bg-mangrove-green/10" },
];

// Volta sempre para uma rota-pai conhecida: não depende do histórico do navegador.
const PARENT_ROUTES = [
  { match: (path: string) => path.startsWith("/post/"), href: "/community", label: "Comunidade" },
  { match: (path: string) => path.startsWith("/business/claim"), href: "/business/dashboard", label: "Área do operador" },
  { match: (path: string) => path.startsWith("/business/"), href: "/map", label: "Mapa" },
  { match: (path: string) => path.startsWith("/guide/"), href: "/", label: "Explorar" },
  { match: (path: string) => path.startsWith("/experience/"), href: "/", label: "Explorar" },
];

function safeParent(pathname: string) {
  return PARENT_ROUTES.find((route) => route.match(pathname)) ?? { href: "/", label: "Explorar" };
}

export function Header() {
  const pathname = usePathname();
  const { showToast } = useApp();
  const [regionOpen, setRegionOpen] = React.useState(false);
  const [alertsOpen, setAlertsOpen] = React.useState(false);
  const [region, setRegion] = React.useState(REGIONS[0].label);

  const isStack = /^\/(experience|guide|business|post)\//.test(pathname);
  const stackTitle = pathname.startsWith("/experience/")
    ? "Detalhes da experiência"
    : pathname.startsWith("/guide/")
      ? "Perfil do guia"
      : pathname.startsWith("/post/")
        ? "História da comunidade"
        : pathname.includes("claim")
          ? "Verificação de negócio"
          : pathname.startsWith("/business/")
            ? "Perfil do estabelecimento"
            : "Painel do operador";
  const parent = safeParent(pathname);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-deep-navy/5 bg-white/85 pt-safe backdrop-blur-xl">
        <div className="flex h-16 items-center gap-2.5 px-4 md:px-8">
          {isStack ? (
            <Link
              href={parent.href}
              aria-label={`Voltar para ${parent.label}`}
              title={`Voltar para ${parent.label}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-deep-navy transition hover:bg-coastal-mist focus-visible:ring-2 focus-visible:ring-guaiamu-blue"
            >
              <ChevronLeft className="h-5 w-5" />
            </Link>
          ) : null}

          <Link href="/" aria-label="Guaiamu — início" className="relative h-9 w-9 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.logo} alt="Guaiamu Crab Logo" className="h-9 w-9 rounded-full object-cover" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-ocean-blue" />
          </Link>

          {isStack ? (
            <div className="min-w-0 flex-1 text-center" aria-live="polite">
              <span className="block font-display text-[10px] font-extrabold uppercase tracking-[0.18em] text-guaiamu-blue">Guaiamu</span>
              <p className="truncate font-display text-label-lg font-bold text-deep-navy" aria-current="page">{stackTitle}</p>
            </div>
          ) : (
            <button onClick={() => setRegionOpen(true)} className="min-h-11 min-w-0 flex-1 text-left md:flex-none">
              <span className="block font-display text-[10px] font-extrabold uppercase tracking-[0.18em] text-guaiamu-blue">Guaiamu</span>
              <span className="flex items-center gap-1 truncate font-display text-label-lg font-bold text-deep-navy">
                <span className="truncate">{region}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-guaiamu-blue" />
              </span>
            </button>
          )}

          <Link
            href="/search"
            className="hidden h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-coastal-line bg-coastal-mist/70 px-4 text-body-sm text-deep-navy/65 transition hover:border-guaiamu-blue/30 hover:bg-primary-soft md:flex"
          >
            <Search className="h-4 w-4 text-guaiamu-blue" />
            Buscar praias, passeios e guias...
          </Link>

          <div className="flex shrink-0 items-center gap-1.5">
            <Link
              href="/messages"
              aria-label="Mensagens"
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-deep-navy transition hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-guaiamu-blue"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full border border-white bg-guaiamu-blue" />
            </Link>
            <button
              aria-label="Notificações"
              onClick={() => setAlertsOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-deep-navy transition hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-guaiamu-blue"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full border border-white bg-coral" />
            </button>
            <Link href="/profile" aria-label="Perfil" className="h-11 w-11 overflow-hidden rounded-full ring-2 ring-guaiamu-blue/20 focus-visible:ring-2 focus-visible:ring-guaiamu-blue">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG.avatar} alt="Profile" className="h-full w-full object-cover" />
            </Link>
          </div>
        </div>
        <p className="border-t border-deep-navy/10 bg-warm-sand px-4 py-1 text-[11px] leading-snug text-deep-navy/70 md:px-8 md:text-label-sm">
          Demonstração pública — dados de exemplo; não há reserva, pagamento nem verificação oficial.
        </p>
      </header>

      <Drawer open={regionOpen} onClose={() => setRegionOpen(false)} title="Onde você vai explorar?">
        <p className="mb-4 text-body-sm text-deep-navy/65">Escolha a região para encontrar passeios, guias e marés por perto.</p>
        <div className="space-y-2">
          {REGIONS.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setRegion(item.label);
                setRegionOpen(false);
                showToast(`Região alterada: ${item.label}`);
              }}
              className={cn(
                "flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition",
                region === item.label ? "border-guaiamu-blue bg-primary-soft" : "border-coastal-line bg-white hover:bg-coastal-mist",
              )}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-guaiamu-blue shadow-sm">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-label-lg font-bold text-deep-navy">{item.label}</span>
                <span className="block text-label-sm text-deep-navy/65">{item.note}</span>
              </span>
              {region === item.label ? <Sparkles className="h-4 w-4 text-guaiamu-blue" /> : null}
            </button>
          ))}
        </div>
      </Drawer>

      <Drawer open={alertsOpen} onClose={() => setAlertsOpen(false)} title="Avisos de exemplo">
        <p className="mb-4 rounded-2xl border border-coral/20 bg-warm-sand p-3 text-body-sm leading-snug text-deep-navy/70">
          Avisos ilustrativos para planejar a viagem: horários, marés e embarques abaixo são exemplos, não dados em tempo real.
        </p>
        <div className="mb-4 flex items-center gap-3">
          <GuaiamuMascot pose="navigator" size={48} label="Guaiamu navegador" />
          <p className="text-body-sm font-medium text-deep-navy">“Olha só os exemplos de avisos para escolher seu passeio com calma!”</p>
        </div>
        <div className="space-y-2">
          {ALERTS.map((alert) => (
            <div key={alert.title} className="flex gap-3 rounded-2xl border border-coastal-line bg-white p-3.5">
              <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", alert.tone)}>
                <alert.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-label-lg font-bold text-deep-navy">{alert.title}</p>
                <p className="text-body-sm text-deep-navy/65">{alert.note}</p>
              </div>
              <span className="shrink-0 self-start rounded-full bg-warm-sand px-2 py-1 font-display text-[10px] font-bold uppercase tracking-[0.1em] text-deep-navy/65">
                Exemplo
              </span>
            </div>
          ))}
        </div>
      </Drawer>
    </>
  );
}

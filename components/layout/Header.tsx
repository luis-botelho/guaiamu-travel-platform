"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronDown, ChevronLeft, MapPin, Waves, Anchor, ShieldCheck, Sparkles } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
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
  { icon: Waves, title: "Mar calmo na Lagoa Azul", note: "0,4 m · visibilidade ótima", time: "08:15", tone: "text-guaiamu-blue bg-primary-soft" },
  { icon: Anchor, title: "Embarque amanhã às 09:30", note: "Cais de Santa Luzia · Lancha Guaiamu Blue", time: "Ontem", tone: "text-coral bg-coral/10" },
  { icon: ShieldCheck, title: "Cadastur do seu guia validada", note: "Capitão Renan Silva · documentação ativa", time: "3 dias", tone: "text-mangrove-green bg-mangrove-green/10" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useApp();
  const [regionOpen, setRegionOpen] = React.useState(false);
  const [alertsOpen, setAlertsOpen] = React.useState(false);
  const [region, setRegion] = React.useState(REGIONS[0].label);

  const isStack = /^\/(experience|guide|business)\//.test(pathname);
  const stackTitle = pathname.startsWith("/experience/")
    ? "Detalhes da experiência"
    : pathname.startsWith("/guide/")
      ? "Perfil do guia"
      : pathname.includes("claim")
        ? "Verificação de negócio"
        : "Painel do operador";

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-deep-navy/5 bg-white/85 pt-safe backdrop-blur-xl">
        <div className="flex h-16 items-center gap-2.5 px-4">
          {isStack ? (
            <button
              aria-label="Voltar"
              onClick={() => router.back()}
              className="flex h-9 w-9 items-center justify-center rounded-full text-deep-navy transition hover:bg-coastal-mist"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : null}

          <Link href="/" aria-label="Guaiamu — início" className="relative h-9 w-9 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.logo} alt="Guaiamu Crab Logo" className="h-9 w-9 rounded-full object-cover" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-ocean-blue" />
          </Link>

          {isStack ? (
            <div className="min-w-0 flex-1 text-center">
              <span className="block font-display text-[10px] font-extrabold uppercase tracking-[0.18em] text-guaiamu-blue">Guaiamu</span>
              <h1 className="truncate font-display text-label-lg font-bold text-deep-navy">{stackTitle}</h1>
            </div>
          ) : (
            <button onClick={() => setRegionOpen(true)} className="min-w-0 flex-1 text-left">
              <span className="block font-display text-[10px] font-extrabold uppercase tracking-[0.18em] text-guaiamu-blue">Guaiamu</span>
              <span className="flex items-center gap-1 truncate font-display text-label-lg font-bold text-deep-navy">
                <span className="truncate">{region}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-guaiamu-blue" />
              </span>
            </button>
          )}

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              aria-label="Notificações"
              onClick={() => setAlertsOpen(true)}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-deep-navy transition hover:bg-primary-soft"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full border border-white bg-coral" />
            </button>
            <Link href="/profile" aria-label="Perfil" className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-guaiamu-blue/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG.avatar} alt="Profile" className="h-full w-full object-cover" />
            </Link>
          </div>
        </div>
      </header>

      <Drawer open={regionOpen} onClose={() => setRegionOpen(false)} title="Onde você vai explorar?">
        <p className="mb-4 text-body-sm text-deep-navy/60">Escolha a região para encontrar passeios, guias e marés por perto.</p>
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
                <span className="block text-label-sm text-deep-navy/55">{item.note}</span>
              </span>
              {region === item.label ? <Sparkles className="h-4 w-4 text-guaiamu-blue" /> : null}
            </button>
          ))}
        </div>
      </Drawer>

      <Drawer open={alertsOpen} onClose={() => setAlertsOpen(false)} title="Avisos do Guaiamu">
        <div className="mb-4 flex items-center gap-3 rounded-2xl bg-warm-sand p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG.mascot} alt="Guaiamu" className="h-12 w-12 object-contain" />
          <p className="text-body-sm font-medium text-deep-navy">“Olha só o que tá acontecendo na baía enquanto você planeja!”</p>
        </div>
        <div className="space-y-2">
          {ALERTS.map((alert) => (
            <div key={alert.title} className="flex gap-3 rounded-2xl border border-coastal-line bg-white p-3.5">
              <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", alert.tone)}>
                <alert.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-label-lg font-bold text-deep-navy">{alert.title}</p>
                <p className="text-body-sm text-deep-navy/60">{alert.note}</p>
              </div>
              <span className="shrink-0 text-label-sm text-deep-navy/40">{alert.time}</span>
            </div>
          ))}
        </div>
      </Drawer>
    </>
  );
}

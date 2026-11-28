"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Luggage,
  MapPin,
  Plus,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { useApp } from "@/app/providers";
import { CREATORS, PACKAGES, getCreator } from "@/lib/data";
import type { ServicePackage } from "@/lib/types";
import { Stars } from "@/components/community/Stars";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { cn } from "@/lib/utils";

export default function PackagesPage() {
  const { cart, addToCart, myPackages, publishPackage, showToast } = useApp();
  const [checkout, setCheckout] = React.useState<ServicePackage | null>(null);
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [creatorId, setCreatorId] = React.useState("guia-renan");
  const [title, setTitle] = React.useState("");
  const [summary, setSummary] = React.useState("");
  const [price, setPrice] = React.useState("180");

  const allPackages = React.useMemo(() => [...myPackages, ...PACKAGES], [myPackages]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (title.trim().length < 5 || summary.trim().length < 10) {
      showToast("Preencha título e descrição do pacote.");
      return;
    }
    const creator = getCreator(creatorId);
    if (!creator) return;

    publishPackage({
      id: `pkg-${Date.now()}`,
      creatorId,
      title: title.trim(),
      summary: summary.trim(),
      price: Number(price) || 100,
      duration: "4h",
      groupSize: "até 6 pessoas",
      includes: ["Guia local", "Equipamentos básicos", "Água"],
      highlights: ["Publicado pela comunidade", "Roteiro personalizado"],
      image: creator.cover,
      coordinates: creator.coordinates,
      rating: 5,
      reviews: 0,
      badge: "Novo pacote",
    });

    setTitle("");
    setSummary("");
    setComposerOpen(false);
  }

  return (
    <div className="px-4 pb-8 pt-5 md:px-8 md:pt-7">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="guaiamu-kicker">Portfólio vivo dos guias</span>
          <h1 className="mt-1 font-display text-headline-lg font-extrabold text-deep-navy md:text-headline-hero">Pacotes da comunidade</h1>
          <p className="mt-1 max-w-2xl text-body-sm text-deep-navy/60">
            Cada pacote é uma oferta real de quem conhece a baía. Reserve com contexto, avalie depois e leve a história para o mapa.
          </p>
        </div>
        <GuaiamuMascot pose="traveler" size={76} animate label="Guaiamu viajante com mochila" className="hidden shrink-0 md:block" />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={() => setComposerOpen(true)}><Plus className="h-4 w-4" /> Publicar meu pacote</Button>
        <Link href="/map" className="guaiamu-secondary"><Compass className="h-4 w-4" /> Ver pontos no mapa</Link>
        {cart.length > 0 ? (
          <span className="guaiamu-chip border border-guaiamu-blue bg-primary-soft text-guaiamu-blue">
            <Luggage className="h-3.5 w-3.5" /> {cart.length} na sacola
          </span>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {allPackages.map((pkg) => {
          const creator = getCreator(pkg.creatorId);
          const inCart = cart.includes(pkg.id);
          return (
            <article key={pkg.id} id={pkg.id} className="overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pkg.image} alt={pkg.title} className="h-40 w-full object-cover" />
                {pkg.badge ? (
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-display text-label-sm font-bold text-guaiamu-blue backdrop-blur-sm">
                    {pkg.badge}
                  </span>
                ) : null}
                <Link href={`/map#${pkg.id}`} className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-guaiamu-blue shadow-card" aria-label="Ver no mapa">
                  <MapPin className="h-4 w-4" />
                </Link>
              </div>
              <div className="p-4">
                <p className="truncate font-display text-label-sm font-bold uppercase tracking-wide text-coral">{creator?.name ?? "Guia da comunidade"}</p>
                <h2 className="mt-1 font-display text-label-lg font-bold text-deep-navy">{pkg.title}</h2>
                <p className="mt-1 line-clamp-2 text-body-sm leading-relaxed text-deep-navy/65">{pkg.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {pkg.includes.slice(0, 3).map((item) => (
                    <span key={item} className="guaiamu-chip border border-coastal-line bg-coastal-mist text-deep-navy/60"><Check className="h-3 w-3" /> {item}</span>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-3 text-label-sm text-deep-navy/55">
                  <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-coral text-coral" /> {pkg.rating.toFixed(1)} ({pkg.reviews})</span>
                  <span>{pkg.duration}</span>
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {pkg.groupSize}</span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="block text-label-sm text-deep-navy/50">a partir de</span>
                    <strong className="font-display text-headline-sm font-extrabold text-guaiamu-blue">R$ {pkg.price.toFixed(2).replace(".", ",")}</strong>
                  </div>
                  <Button size="sm" onClick={() => setCheckout(pkg)} variant={inCart ? "soft" : "primary"}>
                    {inCart ? "Na sacola" : "Reservar"} <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <BottomSheet open={Boolean(checkout)} onClose={() => setCheckout(null)} title={checkout?.title ?? "Pacote"} subtitle="Reserva local de demonstração — sem pagamento real.">
        {checkout ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-xl bg-coastal-mist p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={checkout.image} alt={checkout.title} className="h-16 w-16 rounded-xl object-cover" />
              <div>
                <p className="font-display text-label-md font-bold text-deep-navy">{checkout.title}</p>
                <Stars value={checkout.rating} showValue />
              </div>
            </div>
            <p className="text-body-sm text-deep-navy/65">{checkout.summary}</p>
            <div className="rounded-xl bg-secondary-container p-3 text-label-sm text-on-secondary-container">
              <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Guia verificado e cancelamento flexível até 48h antes.</p>
            </div>
            <div className="flex items-end justify-between">
              <strong className="font-display text-headline-sm font-extrabold text-guaiamu-blue">R$ {checkout.price.toFixed(2).replace(".", ",")}</strong>
              <span className="text-label-sm text-deep-navy/50">por pessoa</span>
            </div>
            <Button fullWidth onClick={() => { addToCart(checkout.id); setCheckout(null); }}>
              Adicionar à sacola <Luggage className="h-4 w-4" />
            </Button>
            <Link href="/messages" className="guaiamu-secondary w-full">Prefiro conversar com o guia <ArrowRight className="h-4 w-4" /></Link>
          </div>
        ) : null}
      </BottomSheet>

      <BottomSheet open={composerOpen} onClose={() => setComposerOpen(false)} title="Publicar pacote" subtitle="Seu pacote entra no portfólio e no mapa da comunidade.">
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="font-display text-label-md font-bold text-deep-navy">Quem está publicando?</span>
            <select value={creatorId} onChange={(event) => setCreatorId(event.target.value)} className="guaiamu-input mt-1">
              {CREATORS.map((creator) => (
                <option key={creator.id} value={creator.id}>{creator.name} · {creator.kind}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="font-display text-label-md font-bold text-deep-navy">Título do pacote</span>
            <input value={title} onChange={(event) => setTitle(event.target.value)} className="guaiamu-input mt-1" placeholder="Ex.: Snorkel ao amanhecer" />
          </label>
          <label className="block">
            <span className="font-display text-label-md font-bold text-deep-navy">Descrição curta</span>
            <textarea value={summary} onChange={(event) => setSummary(event.target.value)} rows={3} className="guaiamu-input mt-1 h-auto !py-3" />
          </label>
          <label className="block">
            <span className="font-display text-label-md font-bold text-deep-navy">Preço por pessoa (R$)</span>
            <input type="number" min="1" value={price} onChange={(event) => setPrice(event.target.value)} className="guaiamu-input mt-1" />
          </label>
          <Button type="submit" fullWidth>Publicar no mapa <MapPin className="h-4 w-4" /></Button>
        </form>
      </BottomSheet>
    </div>
  );
}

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
  Users,
} from "lucide-react";
import { useApp } from "@/app/providers";
import {
  IMG,
  LOCAL_AUTHOR,
  LOCAL_GENERAL_COORDINATES,
  PACKAGES,
  createLocalId,
  getCreator,
  normalizeLocalPackage,
} from "@/lib/data";
import type { ServicePackage } from "@/lib/types";
import { Stars } from "@/components/community/Stars";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";

function ratingFor(pkg: ServicePackage, myReviews: ReturnType<typeof useApp>["myReviews"]) {
  if (pkg.creatorId === LOCAL_AUTHOR.id) {
    const localReviews = myReviews.filter((review) => review.targetId === pkg.id);
    if (localReviews.length === 0) return { value: 0, count: 0 };
    const sum = localReviews.reduce((total, review) => total + review.rating, 0);
    return { value: sum / localReviews.length, count: localReviews.length };
  }
  return { value: pkg.rating, count: pkg.reviews };
}

export default function PackagesPage() {
  const { cart, addToCart, myPackages, publishPackage, myReviews, showToast } = useApp();
  const [checkout, setCheckout] = React.useState<ServicePackage | null>(null);
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [summary, setSummary] = React.useState("");
  const [price, setPrice] = React.useState("180");
  const [lastPublished, setLastPublished] = React.useState<{ id: string; title: string } | null>(null);

  const localPackages = React.useMemo(
    () => myPackages.map(normalizeLocalPackage).filter((pkg): pkg is ServicePackage => pkg !== null),
    [myPackages],
  );

  const allPackages = React.useMemo(() => {
    const localIds = new Set(localPackages.map((pkg) => pkg.id));
    return [...localPackages, ...PACKAGES.filter((pkg) => !localIds.has(pkg.id))];
  }, [localPackages]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (title.trim().length < 5 || summary.trim().length < 10) {
      showToast("Preencha título e descrição do pacote.");
      return;
    }

    const id = createLocalId("pkg");
    const pkg: ServicePackage = {
      id,
      creatorId: LOCAL_AUTHOR.id,
      title: title.trim(),
      summary: summary.trim(),
      price: Number(price) || 100,
      duration: "4h",
      groupSize: "até 6 pessoas",
      includes: ["Roteiro combinado com o autor", "Equipamentos básicos", "Água"],
      highlights: ["Anotado neste navegador", "Roteiro personalizado"],
      image: IMG.hiddenCove,
      // Ponto amplo da baía: nenhuma coordenada de outro guia é reaproveitada.
      coordinates: LOCAL_GENERAL_COORDINATES,
      rating: 0,
      reviews: 0,
      badge: "Só neste navegador",
    };

    publishPackage(pkg);
    setLastPublished({ id, title: pkg.title });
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
          <p className="mt-1 max-w-2xl text-body-sm text-deep-navy/70">
            Cada pacote é uma vitrine de demonstração: preços, guias e disponibilidade são ilustrativos. Anote seu interesse, avalie depois e leve a história para o mapa.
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
      <p className="mt-2 text-label-sm text-deep-navy/70">
        Seus pacotes ficam salvos neste navegador. Sem backend, nada é enviado a um servidor nesta demonstração.
      </p>

      {lastPublished ? (
        <div className="mt-4 rounded-card bg-primary-soft p-4 ring-1 ring-guaiamu-blue/10" role="status">
          <p className="font-display text-label-lg font-bold text-deep-navy">{lastPublished.title}</p>
          <p className="mt-1 text-body-sm leading-relaxed text-deep-navy/70">
            Anotei seu pacote no caderno deste dispositivo. Ele já aparece no portfólio e no mapa aqui. Sem backend, fica salvo neste navegador — nada foi enviado a um servidor.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/packages#${encodeURIComponent(lastPublished.id)}`} className="guaiamu-primary">Ver meu pacote</Link>
            <Link href={`/map?place=${encodeURIComponent(lastPublished.id)}`} className="guaiamu-secondary">
              <MapPin className="h-4 w-4" /> Ver no mapa
            </Link>
            <button
              type="button"
              onClick={() => setLastPublished(null)}
              className="flex min-h-11 items-center rounded-full px-3 font-display text-label-sm font-bold text-deep-navy/70 hover:bg-white/70"
            >
              Fechar aviso
            </button>
          </div>
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {allPackages.map((pkg) => {
          const creator = getCreator(pkg.creatorId);
          const isLocal = pkg.creatorId === LOCAL_AUTHOR.id;
          const inCart = cart.includes(pkg.id);
          const rating = ratingFor(pkg, myReviews);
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
                <Link
                  href={`/map?place=${encodeURIComponent(pkg.id)}`}
                  className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-guaiamu-blue shadow-card"
                  aria-label="Ver no mapa"
                >
                  <MapPin className="h-4 w-4" />
                </Link>
              </div>
              <div className="p-4">
                <p className="truncate font-display text-label-sm font-bold uppercase tracking-wide text-coral-ink">
                  {isLocal ? `${LOCAL_AUTHOR.name} · neste navegador` : creator?.name ?? "Criador da comunidade"}
                </p>
                <h2 className="mt-1 font-display text-label-lg font-bold text-deep-navy">{pkg.title}</h2>
                <p className="mt-1 line-clamp-2 text-body-sm leading-relaxed text-deep-navy/65">{pkg.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {pkg.includes.slice(0, 3).map((item) => (
                    <span key={item} className="guaiamu-chip border border-coastal-line bg-coastal-mist text-deep-navy/70"><Check className="h-3 w-3" /> {item}</span>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-label-sm text-deep-navy/70">
                  {rating.count > 0 ? (
                    <span className="flex items-center gap-1"><Stars value={rating.value} size={13} showValue /> ({rating.count})</span>
                  ) : (
                    <span>Sem avaliações ainda</span>
                  )}
                  <span>{pkg.duration}</span>
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {pkg.groupSize}</span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="block text-label-sm text-deep-navy/70">a partir de</span>
                    <strong className="font-display text-headline-sm font-extrabold text-guaiamu-blue">R$ {pkg.price.toFixed(2).replace(".", ",")}</strong>
                  </div>
                  <Button size="sm" className="h-11" onClick={() => setCheckout(pkg)} variant={inCart ? "soft" : "primary"}>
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
                {ratingFor(checkout, myReviews).count > 0 ? (
                  <Stars value={ratingFor(checkout, myReviews).value} showValue />
                ) : (
                  <span className="text-label-sm text-deep-navy/70">Sem avaliações ainda</span>
                )}
              </div>
            </div>
            <p className="text-body-sm text-deep-navy/65">{checkout.summary}</p>
            <div className="rounded-xl bg-secondary-container p-3 text-label-sm text-on-secondary-container">
              {checkout.creatorId === LOCAL_AUTHOR.id ? (
                <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Demonstração local: sem guia verificado, sem pagamento e sem reserva real. Combine os detalhes diretamente com o autor.</p>
              ) : (
                <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Guia do caderno; sem reserva, pagamento ou prazo contratual nesta demonstração.</p>
              )}
            </div>
            <div className="flex items-end justify-between">
              <strong className="font-display text-headline-sm font-extrabold text-guaiamu-blue">R$ {checkout.price.toFixed(2).replace(".", ",")}</strong>
              <span className="text-label-sm text-deep-navy/70">por pessoa</span>
            </div>
            <Button fullWidth onClick={() => { addToCart(checkout.id); setCheckout(null); }}>
              Adicionar à sacola <Luggage className="h-4 w-4" />
            </Button>
            <Link href="/messages" className="guaiamu-secondary w-full">Prefiro conversar com o guia <ArrowRight className="h-4 w-4" /></Link>
          </div>
        ) : null}
      </BottomSheet>

      <BottomSheet open={composerOpen} onClose={() => setComposerOpen(false)} title="Publicar pacote" subtitle="Fica neste navegador e entra no mapa desta demonstração.">
        <form onSubmit={submit} className="space-y-4">
          <div className="rounded-xl bg-coastal-mist px-3 py-2 text-body-sm text-deep-navy/70">
            Publicando como <strong>{LOCAL_AUTHOR.name}</strong> ({LOCAL_AUTHOR.handle}) · neste navegador, sem perfil verificado.
          </div>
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
          <p className="text-label-sm text-deep-navy/70">
            O pacote usa um ponto aproximado na baía. Nenhuma coordenada de outro guia é reaproveitada.
          </p>
          <Button type="submit" fullWidth>
            Anotar neste navegador <MapPin className="h-4 w-4" />
          </Button>
        </form>
      </BottomSheet>
    </div>
  );
}

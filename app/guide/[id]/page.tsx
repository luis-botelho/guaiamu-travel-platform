import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Anchor,
  Award,
  Camera,
  Check,
  ChevronRight,
  Compass,
  Info,
  MapPin,
  MessageCircle,
  Pencil,
  Share2,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { CREATORS, EXPERIENCES, GUIDES, PACKAGES, POSTS, getExperience, getGuide } from "@/lib/data";
import { JsonLd, absoluteUrl, breadcrumbNode, guideNode, websiteNode } from "@/components/seo/JsonLd";
import { PostCard as BlogPostCard } from "@/components/community/PostCard";
import { cn, formatBRL, formatNumber } from "@/lib/utils";

// A vitrine estática (GitHub Pages) não pode depender de searchParams no servidor.
export const dynamic = process.env.STATIC_EXPORT === "1" ? "force-static" : "auto";

type Tab = "experiencias" | "fotos" | "dicas" | "avaliacoes";

const TABS: Array<{ id: Tab; label: string }> = [
  { id: "experiencias", label: "Experiências" },
  { id: "fotos", label: "Fotos" },
  { id: "dicas", label: "Dicas" },
  { id: "avaliacoes", label: "Avaliações" },
];

const CAPTAIN_TIPS = [
  {
    title: "Melhor horário para a Gruta do Acaiá",
    body: "O fenômeno da luz neon fluorescente ocorre com intensidade máxima entre 10h30 e 13h00, quando o sol incide perpendicularmente na fenda submarina. Prefira dias de maré baixa para entrada suave.",
    icon: Sparkles,
  },
  {
    title: "Vento Sudoeste & Navegação",
    body: "Se a bandeira do Abraão indicar vento sul acima de 14 nós, optamos pela costa protegida de Enseada das Estrelas e Saco do Céu. Água sem ondulação garantida mesmo no inverno.",
    icon: Compass,
  },
  {
    title: "Onde comer o autêntico Peixe com Banana",
    body: "Evite armadilhas de píer grande. Paramos no quiosque da Dona Cida na Praia Vermelha: comida servida na brasa por nativos de terceira geração.",
    icon: MapPin,
  },
] as const;

const REVIEWS = [
  {
    initials: "ML",
    name: "Mariana Lacerda",
    place: "Rio de Janeiro, RJ · exemplo",
    quote:
      "“O Capitão Renan conhece cada centímetro da Baía de Ilha Grande. Nos levou na Fenda da Gipóia num momento sem nenhum outro barco. Parecia uma lagoa particular! Experiência inesquecível.”",
  },
  {
    initials: "TF",
    name: "Thiago Fernandes",
    place: "São Paulo, SP · exemplo",
    quote:
      "“Barco impecável, coletes novos, marinheiro pontual e com conhecimento profundo de biologia marinha. Vimos tartarugas e golfinhos. Vale cada centavo!”",
  },
] as const;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ id: guide.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const guide = getGuide(params.id);
  if (!guide) return { title: "Guia não encontrado", robots: { index: false, follow: false } };

  const url = absoluteUrl(`/guide/${encodeURIComponent(guide.id)}`);
  const description = `${guide.name} — ${guide.role} em ${guide.location}. ${guide.specialty}. Cadastur: número de exemplo — não validado.`;

  return {
    title: guide.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: guide.name,
      description,
      url,
      type: "profile",
      images: [absoluteUrl(guide.image)],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.name,
      description,
      images: [absoluteUrl(guide.image)],
    },
  };
}

export default function GuidePage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams?: { tab?: string | string[] };
}) {
  const guide = getGuide(params.id);
  if (!guide) notFound();

  const requestedTab = Array.isArray(searchParams?.tab) ? searchParams?.tab[0] : searchParams?.tab;
  const activeTab: Tab = TABS.some((item) => item.id === requestedTab)
    ? (requestedTab as Tab)
    : "experiencias";

  const featured = guide.id === "capitao-renan" ? getExperience("ilhas-paradisiacas") : undefined;
  const experiences = [
    ...(featured ? [featured] : []),
    ...EXPERIENCES.filter((experience) => experience.guideId === guide.id),
  ].filter((experience, index, all) => all.findIndex((item) => item.id === experience.id) === index);
  const gallery = experiences.flatMap((experience) => experience.gallery).filter((_, index) => index < 8);
  const guidePosts = POSTS.filter((post) => post.linkedGuideId === guide.id);
  const creatorId = CREATORS.find((item) => item.guideId === guide.id)?.id;
  const guidePackages = PACKAGES.filter((pkg) => pkg.creatorId === guide.id || pkg.creatorId === creatorId);

  return (
    <div className="animate-fade-up pb-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            websiteNode(),
            breadcrumbNode([
              { name: "Início", path: "/" },
              { name: "Comunidade", path: "/community" },
              { name: guide.name },
            ]),
            guideNode(guide),
          ],
        }}
      />
      <section className="relative overflow-hidden bg-deep-navy px-4 pb-5 pt-1">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-ocean-blue/20" />
        <div className="pointer-events-none absolute -bottom-20 -left-12 h-52 w-52 rounded-full bg-guaiamu-blue/25" />

        <div className="relative flex flex-wrap gap-2 pt-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 font-display text-label-sm font-bold text-white backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-ocean-blue" />
            {guide.badges[0]}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ocean-blue/20 px-2.5 py-1 font-display text-label-sm font-bold text-white backdrop-blur-md">
            <Anchor className="h-3.5 w-3.5" />
            {guide.years} anos no mar
          </span>
        </div>

        <div className="relative mt-4 flex items-center gap-4">
          <span className="h-24 w-24 shrink-0 overflow-hidden rounded-full bg-coastal-mist ring-4 ring-white/25">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={guide.image} alt={guide.name} className="h-full w-full object-cover" />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-headline-md font-extrabold text-white">{guide.name}</h1>
            <p className="mt-1 text-body-sm leading-snug text-white/80">{guide.role}</p>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-display text-label-sm font-bold text-deep-navy">
              <Star className="h-3.5 w-3.5 fill-coral-ink text-coral-ink" />
              {guide.rating.toFixed(2)}
              <span className="font-medium text-deep-navy/65">({formatNumber(guide.reviews)} avaliações de exemplo)</span>
            </span>
          </div>
        </div>

        <div className="relative mt-4 space-y-2 rounded-2xl bg-white/10 p-3 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-ocean-blue" />
            <span className="text-body-sm text-white/90">
              <strong className="font-display font-bold">Cadastur</strong> · número de exemplo — não validado
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Anchor className="h-4 w-4 shrink-0 text-ocean-blue" />
            <span className="text-body-sm text-white/90">
              <strong className="font-display font-bold">Embarcação</strong> · selo de exemplo — não validado
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-ocean-blue" />
            <span className="text-body-sm text-white/80">Fala {guide.languages.join(", ")}</span>
          </div>
        </div>

        <div className="relative mt-4 grid grid-cols-[1fr_auto_auto] gap-2">
          <button
            type="button"
            disabled
            aria-label="Contato de exemplo — não validado"
            title="Contato de exemplo — não validado"
            className="guaiamu-primary h-11 px-3 text-label-md"
          >
            <MessageCircle className="h-4 w-4" />
            Contato de exemplo
          </button>
          <input id={`follow-${guide.id}`} type="checkbox" className="peer sr-only" aria-label="Seguir guia" />
          <label
            htmlFor={`follow-${guide.id}`}
            className="flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 font-display text-label-md font-bold text-white transition hover:bg-white/20 peer-checked:hidden"
          >
            <Users className="h-4 w-4" />
            Seguir
          </label>
          <label
            htmlFor={`follow-${guide.id}`}
            className="hidden h-11 cursor-pointer items-center gap-1.5 rounded-full bg-ocean-blue px-3.5 font-display text-label-md font-bold text-deep-navy transition peer-checked:flex"
          >
            <Check className="h-4 w-4" />
            Seguindo
          </label>
          <a
            href={`mailto:?subject=${encodeURIComponent(`Conheça ${guide.name} no Guaiamu`)}&body=${encodeURIComponent(`Confira as experiências de ${guide.name} no Guaiamu: ${guide.specialty}.`)}`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Compartilhar perfil do guia"
          >
            <Share2 className="h-4 w-4" />
          </a>
        </div>
      </section>

      <div className="px-4 pt-4">
        <section className="flex items-start gap-3 rounded-card bg-warm-sand p-3 ring-1 ring-coral/15">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-coral-ink shadow-sm">
            <Award className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Selo ilustrativo Guaiamu</h2>
            <p className="mt-0.5 text-body-sm leading-snug text-deep-navy/70">
              Selo de demonstração — não representa certificação, pontualidade ou segurança validada.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
          <h2 className="font-display text-headline-sm font-bold text-deep-navy">Sobre o Guia Nativo</h2>
          <p className="mt-2 text-body-md leading-relaxed text-deep-navy/75">{guide.bio}</p>
        </section>

        <section className="mt-4 grid grid-cols-3 gap-2">
          {[
            { value: formatNumber(guide.reviews), label: "Avaliações (exemplo)" },
            { value: "1.4k", label: "Viajantes" },
            { value: String(experiences.length), label: "Roteiros" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-card bg-white p-3 text-center shadow-card ring-1 ring-deep-navy/5">
              <span className="block font-display text-headline-sm font-extrabold text-guaiamu-blue">{stat.value}</span>
              <span className="block text-label-sm text-deep-navy/65">{stat.label}</span>
            </div>
          ))}
        </section>
      </div>

      <div className="mt-5 flex gap-1 overflow-x-auto border-b border-coastal-line px-4 no-scrollbar" role="tablist" aria-label="Seções do guia">
        {TABS.map((tab) => (
          <Link
            key={tab.id}
            href={`/guide/${guide.id}?tab=${tab.id}`}
            scroll={false}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={cn(
              "relative shrink-0 px-3 pb-3 font-display text-label-md font-bold transition-colors",
              activeTab === tab.id ? "text-guaiamu-blue" : "text-deep-navy/65 hover:text-deep-navy/70",
            )}
          >
            {tab.label}
            {tab.id === "experiencias" ? ` (${experiences.length})` : null}
            {activeTab === tab.id ? <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-guaiamu-blue" /> : null}
          </Link>
        ))}
      </div>

      <section className="px-4 pt-4" role="tabpanel">
        {activeTab === "experiencias" ? (
          <div className="space-y-3">
            {experiences.map((experience) => (
              <article key={experience.id} className="overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
                <div className="relative aspect-[16/9] bg-coastal-mist">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={experience.image} alt={experience.title} className="h-full w-full object-cover" loading="lazy" />
                  {experience.badge ? (
                    <span className="absolute left-3 top-3 rounded-full bg-guaiamu-blue px-2.5 py-1 font-display text-label-sm font-bold text-white">
                      {experience.badge}
                    </span>
                  ) : null}
                </div>
                <div className="p-3.5">
                  <div className="flex flex-wrap items-center gap-2 text-label-sm font-semibold text-deep-navy/65">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-1 text-guaiamu-blue">
                      <Anchor className="h-3.5 w-3.5" />
                      {experience.vessel.feet} pés
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-coastal-mist px-2 py-1">
                      <Compass className="h-3.5 w-3.5" />
                      {experience.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-coastal-mist px-2 py-1">
                      <Users className="h-3.5 w-3.5" />
                      Até {experience.vessel.capacity} pessoas
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-headline-sm font-bold leading-snug text-deep-navy">
                    {experience.title}
                  </h3>
                  <p className="mt-1 text-body-sm leading-snug text-deep-navy/65">{experience.kicker}</p>
                  <div className="mt-3 flex items-end justify-between gap-3 border-t border-coastal-line pt-3">
                    <div>
                      <span className="block font-display text-headline-sm font-extrabold text-guaiamu-blue">
                        {formatBRL(experience.price)}
                      </span>
                      <span className="text-label-sm text-deep-navy/65">/ pessoa</span>
                    </div>
                    <Link
                      href={`/experience/${experience.id}`}
                      className="guaiamu-primary h-11 px-4 text-label-md"
                      aria-label={`Ver passeio de exemplo: ${experience.title}`}
                    >
                      Ver passeio
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {activeTab === "fotos" ? (
          <div>
            <div className="grid grid-cols-2 gap-2">
              {gallery.map((image, index) => (
                <div key={`${image}-${index}`} className="aspect-square overflow-hidden rounded-xl bg-coastal-mist">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt={`Foto ${index + 1} dos passeios de ${guide.shortName}`} className="h-full w-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
            <Link
              href="/experience/expedicao-ilhas-secretas"
              className="guaiamu-secondary mt-4 w-full text-label-md"
            >
              <Camera className="h-4 w-4" />
              Ver fotos da expedição
            </Link>
          </div>
        ) : null}

        {activeTab === "dicas" ? (
          <div className="space-y-3">
            {CAPTAIN_TIPS.map((tip) => (
              <article key={tip.title} className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                    <tip.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-headline-sm font-bold text-deep-navy">{tip.title}</h3>
                    <p className="mt-1 text-body-sm leading-relaxed text-deep-navy/70">{tip.body}</p>
                  </div>
                </div>
              </article>
            ))}
            <div className="flex items-center gap-2 rounded-2xl bg-warm-sand p-3 text-body-sm text-deep-navy/75">
              <Info className="h-4 w-4 shrink-0 text-green-ink" />
              Dicas de demonstração — sem validação externa.
            </div>

            {guidePosts.length > 0 ? (
              <section className="pt-3">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <span className="guaiamu-kicker">Caderno de bordo</span>
                    <h3 className="mt-0.5 font-display text-label-lg font-bold text-deep-navy">Histórias de {guide.name.split(" ")[0]}</h3>
                  </div>
                  <Link href="/community" className="inline-flex items-center gap-1 font-display text-label-sm font-bold text-guaiamu-blue">
                    Comunidade <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {guidePosts.map((post) => <BlogPostCard key={post.id} post={post} />)}
                </div>
              </section>
            ) : null}

            {guidePackages.length > 0 ? (
              <Link
                href="/packages"
                className="flex items-center justify-between gap-3 rounded-2xl bg-primary-soft p-4 text-deep-navy transition hover:bg-[#dbe8ff]"
              >
                <span>
                  <span className="guaiamu-kicker">Portfólio do guia</span>
                  <span className="mt-1 block font-display text-label-lg font-bold">
                    {guidePackages.length} pacote(s) de exemplo
                  </span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-guaiamu-blue" />
              </Link>
            ) : null}
          </div>
        ) : null}

        {activeTab === "avaliacoes" ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-2xl bg-primary-soft p-3">
              <span className="flex items-center gap-2 font-display text-headline-sm font-extrabold text-deep-navy">
                <Star className="h-5 w-5 fill-coral-ink text-coral-ink" />
                {guide.rating.toFixed(2)}
              </span>
              <span className="text-body-sm text-deep-navy/65">{formatNumber(guide.reviews)} avaliações de exemplo</span>
            </div>
            <p className="text-body-sm text-deep-navy/65">
              Depoimentos ilustrativos: sem validação oficial e sem comprovação de reservas reais.
            </p>
            {REVIEWS.map((review) => (
              <article key={review.initials} className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-coastal-gradient font-display text-label-md font-bold text-white">
                    {review.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-label-lg font-bold text-deep-navy">{review.name}</p>
                    <p className="text-label-sm text-deep-navy/65">{review.place}</p>
                  </div>
                  <span className="flex text-coral-ink">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-3 w-3 fill-current" />
                    ))}
                  </span>
                </div>
                <p className="mt-3 text-body-sm leading-relaxed text-deep-navy/75">{review.quote}</p>
              </article>
            ))}
            <div className="flex items-center gap-2 rounded-2xl bg-coastal-mist p-3 text-body-sm text-deep-navy/65">
              <Pencil className="h-4 w-4 shrink-0 text-guaiamu-blue" />
              Avaliações nesta vitrine são exemplos ilustrativos. Nenhuma reserva real foi concluída.
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}

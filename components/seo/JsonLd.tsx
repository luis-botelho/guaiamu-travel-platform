import type { Creator, Experience, Guide } from "@/lib/types";
import { siteUrl } from "@/lib/routeParams";

/** URL canônica configurável; mesma base usada por metadata, robots e sitemap. */
export const SITE_URL = siteUrl();

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  // IMG já traz o basePath no build estático; SITE_URL também. Evita duplicar.
  const basePath = process.env.STATIC_EXPORT === "1" ? "/guaiamu-travel-platform" : "";
  const relative = basePath && path.startsWith(`${basePath}/`) ? path.slice(basePath.length) : path;
  return `${SITE_URL}${relative.startsWith("/") ? relative : `/${relative}`}`;
}

/**
 * Emite JSON-LD no HTML do servidor. O escape de "<" evita fechar a tag script
 * caso algum texto venha de dados editáveis no futuro.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Nó WebSite com SearchAction apontando para a busca real da aplicação. */
export function websiteNode(): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "Guaiamu",
    inLanguage: "pt-BR",
    description:
      "Guia náutico de Angra dos Reis e Ilha Grande: passeios, guias locais, travessias e histórias da comunidade caiçara.",
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Guaiamu",
      url: `${SITE_URL}/`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbNode(items: Array<{ name: string; path?: string }>): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function guideNode(guide: Guide): Record<string, unknown> {
  const url = absoluteUrl(`/guide/${encodeURIComponent(guide.id)}`);
  return {
    "@type": "Person",
    "@id": `${url}#guide`,
    name: guide.name,
    jobTitle: guide.role,
    description: guide.bio,
    url,
    image: absoluteUrl(guide.image),
    disambiguatingDescription: "Cadastur: número de exemplo — não validado",
    knowsAbout: [guide.specialty, guide.role],
    workLocation: { "@type": "Place", name: guide.location },
  };
}

const BUSINESS_TYPES: Record<Creator["kind"], string> = {
  guia: "LocalBusiness",
  restaurante: "Restaurant",
  pousada: "LodgingBusiness",
  comercio: "Store",
  operador: "TravelAgency",
};

export function businessNode(creator: Creator): Record<string, unknown> {
  const url = absoluteUrl(`/business/${encodeURIComponent(creator.id)}`);
  return {
    "@type": BUSINESS_TYPES[creator.kind],
    "@id": `${url}#business`,
    name: creator.name,
    description: creator.bio,
    disambiguatingDescription: "Dados de demonstração — credenciais e selos não validados",
    url,
    image: [absoluteUrl(creator.cover), absoluteUrl(creator.avatar)],
    areaServed: { "@type": "Place", name: creator.location },
    geo: {
      "@type": "GeoCoordinates",
      latitude: creator.coordinates[1],
      longitude: creator.coordinates[0],
    },
  };
}

export function touristTripNode(experience: Experience, guide?: Guide): Record<string, unknown> {
  const url = absoluteUrl(`/experience/${encodeURIComponent(experience.id)}`);
  const guideUrl = guide ? absoluteUrl(`/guide/${encodeURIComponent(guide.id)}`) : undefined;
  return {
    "@type": "TouristTrip",
    "@id": `${url}#trip`,
    name: experience.title,
    description: `${experience.kicker}. ${experience.location}. Saída: ${experience.departure}. Duração: ${experience.duration}.`,
    disambiguatingDescription: "Dados de demonstração — certificações e disponibilidade não validadas",
    url,
    image: experience.gallery.slice(0, 4).map((image) => absoluteUrl(image)),
    itinerary: {
      "@type": "ItemList",
      itemListElement: experience.itinerary.map((stop, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: stop.title,
        description: stop.description,
      })),
    },
    ...(guide
      ? {
          provider: {
            "@type": "Person",
            "@id": `${guideUrl}#guide`,
            name: guide.name,
            url: guideUrl,
          },
        }
      : {}),
    // Sem nó Offer: preço/vendedor da demo não devem virar oferta vinculante para crawlers.
  };
}

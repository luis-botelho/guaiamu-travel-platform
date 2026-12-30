import type { MetadataRoute } from "next";
import { CREATORS, EXPERIENCES, GUIDES, POSTS } from "@/lib/data";
import { siteUrl } from "@/lib/routeParams";

/** Data do instantâneo do conteúdo curado versionado nesta aplicação. */
const SNAPSHOT = "2026-11-29";

type SitemapEntry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  lastModified: string,
  changeFrequency: SitemapEntry["changeFrequency"],
  priority: number,
): SitemapEntry {
  const suffix = process.env.STATIC_EXPORT === "1" && path !== "/" ? "/" : "";
  return { url: `${siteUrl()}${path}${suffix}`, lastModified, changeFrequency, priority };
}

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", SNAPSHOT, "daily", 1),
    entry("/map", SNAPSHOT, "weekly", 0.9),
    entry("/community", SNAPSHOT, "daily", 0.9),
    entry("/packages", SNAPSHOT, "weekly", 0.8),
    entry("/transport", SNAPSHOT, "weekly", 0.8),
    entry("/privacy", SNAPSHOT, "yearly", 0.3),
    entry("/terms", SNAPSHOT, "yearly", 0.3),

    ...POSTS.map((post) =>
      entry(`/post/${encodeURIComponent(post.id)}`, post.publishedAt, "monthly", 0.7),
    ),
    ...GUIDES.map((guide) =>
      entry(`/guide/${encodeURIComponent(guide.id)}`, SNAPSHOT, "monthly", 0.7),
    ),
    ...CREATORS.filter((creator) => creator.kind !== "guia").map((creator) =>
      entry(`/business/${encodeURIComponent(creator.id)}`, SNAPSHOT, "monthly", 0.6),
    ),
    ...EXPERIENCES.map((experience) =>
      entry(`/experience/${encodeURIComponent(experience.id)}`, SNAPSHOT, "weekly", 0.8),
    ),
  ];
}

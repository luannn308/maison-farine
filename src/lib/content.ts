import fs from "node:fs/promises";
import path from "node:path";
import type { CafeLocation, CategoryCard, MenuItem } from "@/data/bakery";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient, SITE_CONTENT_GROQ } from "@/sanity/lib/client";

export interface StoryCard {
  step: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface SiteContent {
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineAccent: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    bakeStatus: string;
    videoUrl: string;
    posterUrl: string;
  };
  story: {
    eyebrow: string;
    headlineLine1: string;
    headlineAccent: string;
    body: string;
    cards: StoryCard[];
  };
  bakeryCategories: CategoryCard[];
  beverageCategories: CategoryCard[];
  menuItems: MenuItem[];
  locations: CafeLocation[];
}

const CONTENT_FILE = path.join(process.cwd(), "content", "site-content.json");

function optimizeSanityUrl(url?: string, width = 1200): string | undefined {
  if (!url) return undefined;
  return `${url}?auto=format&q=85&w=${width}`;
}

async function readLocalContent(): Promise<SiteContent> {
  const raw = await fs.readFile(CONTENT_FILE, "utf8");
  return JSON.parse(raw) as SiteContent;
}

/**
 * Unified Data Access Layer:
 * - When NEXT_PUBLIC_SANITY_PROJECT_ID is set, fetches live text & Sanity CDN images via GROQ
 *   and merges cleanly with local defaults so empty CMS fields never break the layout.
 * - Otherwise reads directly from `content/site-content.json`.
 */
export async function getSiteContent(): Promise<SiteContent> {
  const fallback = await readLocalContent();

  if (!isSanityConfigured || !sanityClient) {
    return fallback;
  }

  try {
    const data = await sanityClient.fetch<{
      settings?: {
        seoTitle?: string;
        seoDescription?: string;
        heroEyebrow?: string;
        heroHeadlineLine1?: string;
        heroHeadlineAccent?: string;
        heroSubline?: string;
        heroBakeStatus?: string;
        storyHeadlineLine1?: string;
        storyHeadlineAccent?: string;
        storyBody?: string;
        heroVideoUrl?: string;
        heroPosterUrl?: string;
        storyImage1Url?: string;
        storyImage2Url?: string;
        storyImage3Url?: string;
        bakeryPastryUrl?: string;
        bakeryBreadUrl?: string;
        bakeryCakeUrl?: string;
        beverageCoffeeUrl?: string;
        beverageTeaUrl?: string;
        beverageBlendedUrl?: string;
      };
      menuItems?: MenuItem[];
      locations?: CafeLocation[];
    }>(SITE_CONTENT_GROQ, {}, { cache: "no-store" });

    const s = data?.settings;
    const heroPoster = optimizeSanityUrl(s?.heroPosterUrl, 1600) || fallback.hero.posterUrl;

    const storyCards = fallback.story.cards.map((card, idx) => {
      const override =
        idx === 0
          ? optimizeSanityUrl(s?.storyImage1Url, 1000)
          : idx === 1
          ? optimizeSanityUrl(s?.storyImage2Url, 1000)
          : optimizeSanityUrl(s?.storyImage3Url, 1000);
      return override ? { ...card, image: override } : card;
    });

    const bakeryMap: Record<string, string | undefined> = {
      pastries: optimizeSanityUrl(s?.bakeryPastryUrl, 1200),
      bread: optimizeSanityUrl(s?.bakeryBreadUrl, 1000),
      cakes: optimizeSanityUrl(s?.bakeryCakeUrl, 1000),
    };

    const beverageMap: Record<string, string | undefined> = {
      coffee: optimizeSanityUrl(s?.beverageCoffeeUrl, 1000),
      tea: optimizeSanityUrl(s?.beverageTeaUrl, 1000),
      blended: optimizeSanityUrl(s?.beverageBlendedUrl, 1000),
    };

    return {
      ...fallback,
      seo: {
        ...fallback.seo,
        title: s?.seoTitle || fallback.seo.title,
        description: s?.seoDescription || fallback.seo.description,
        ogImage: heroPoster,
      },
      hero: {
        ...fallback.hero,
        eyebrow: s?.heroEyebrow || fallback.hero.eyebrow,
        headlineLine1: s?.heroHeadlineLine1 || fallback.hero.headlineLine1,
        headlineAccent: s?.heroHeadlineAccent || fallback.hero.headlineAccent,
        subline: s?.heroSubline || fallback.hero.subline,
        bakeStatus: s?.heroBakeStatus || fallback.hero.bakeStatus,
        videoUrl: s?.heroVideoUrl || fallback.hero.videoUrl,
        posterUrl: heroPoster,
      },
      story: {
        ...fallback.story,
        headlineLine1: s?.storyHeadlineLine1 || fallback.story.headlineLine1,
        headlineAccent: s?.storyHeadlineAccent || fallback.story.headlineAccent,
        body: s?.storyBody || fallback.story.body,
        cards: storyCards,
      },
      bakeryCategories: fallback.bakeryCategories.map((cat) =>
        bakeryMap[cat.id] ? { ...cat, image: bakeryMap[cat.id]! } : cat
      ),
      beverageCategories: fallback.beverageCategories.map((cat) =>
        beverageMap[cat.id] ? { ...cat, image: beverageMap[cat.id]! } : cat
      ),
      menuItems:
        data?.menuItems && data.menuItems.length > 0
          ? data.menuItems
          : fallback.menuItems,
      locations:
        data?.locations && data.locations.length > 0
          ? data.locations
          : fallback.locations,
    };
  } catch {
    return fallback;
  }
}

export async function saveSiteContent(nextContent: SiteContent): Promise<void> {
  await fs.writeFile(
    CONTENT_FILE,
    JSON.stringify(nextContent, null, 2) + "\n",
    "utf8"
  );
}

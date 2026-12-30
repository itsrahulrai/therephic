import type { SEOData, PageSEO } from "./types";
import { seoDefaults } from "@/lib/data/seo-defaults";

async function fetchFromAPI(): Promise<SEOData | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/seo`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getSEOData(slug: string): Promise<PageSEO | null> {
  const remote = await fetchFromAPI();
  return remote?.[slug] ?? seoDefaults[slug] ?? null;
}

export async function getAllSEOData(): Promise<SEOData> {
  const remote = await fetchFromAPI();
  return { ...seoDefaults, ...remote };
}

export function getDefaultSEOData(slug: string): PageSEO | null {
  return seoDefaults[slug] ?? null;
}

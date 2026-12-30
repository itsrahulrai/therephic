import type { Metadata } from "next";
import { getSEOData } from "@/lib/seo/read";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSEOData("services");
  if (!seo) return {};
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.ogTitle,
      description: seo.ogDescription,
      url: seo.canonicalUrl,
      images: [{ url: seo.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      title: seo.twitterTitle,
      description: seo.twitterDescription,
      images: [seo.twitterImage],
    },
    alternates: { canonical: seo.canonicalUrl },
    robots: seo.robots,
  };
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

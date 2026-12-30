import type { Metadata } from "next";
import { getSEOData } from "@/lib/seo/read";

export function generateStaticParams() {
  return [
    { slug: "stroke-rehabilitation" },
    { slug: "post-fracture-stiffness" },
    { slug: "post-joint-replacement-rehab" },
    { slug: "cupping-therapy" },
    { slug: "dry-needling" },
    { slug: "pain-management" },
  ];
}

type Props = {
  params: Promise<{ slug: string }>
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const seo = await getSEOData(`services/${slug}`);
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

export default function ServiceDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}

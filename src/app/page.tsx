import type { Metadata } from "next";
import { getSEOData } from "@/lib/seo/read";
import PageTransition from "@/components/motion/PageTransition";
import Hero from "@/components/sections/Hero";
import ValueProps from "@/components/sections/ValueProps";
import ServiceGrid from "@/components/sections/ServiceGrid";
import TreatmentGallery from "@/components/sections/TreatmentGallery";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import CTABanner from "@/components/sections/CTABanner";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSEOData("home");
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

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <ValueProps />
      <ServiceGrid featured />
      <TreatmentGallery />
      <TestimonialSlider />
      <CTABanner variant="accent" />
    </PageTransition>
  );
}

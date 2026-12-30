import type { SEOData, PageSEO } from "@/lib/seo/types";

const siteName = "THEREPHIC Physiotherapy Centre";
const siteUrl = "https://therephic.com";
const defaultOgImage = "/og-image.jpg";
const clinicDescription = "Expert physiotherapy care in Shakarpur, Delhi. Pain relief, sports injury rehabilitation, posture correction, and mobility restoration.";

const baseJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Physiotherapy",
  name: siteName,
  description: clinicDescription,
  url: siteUrl,
  telephone: "+919870350011",
  email: "info@therephic.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "H-40, Ground Floor, Gali No. 05, Main Market, Shakarpur",
    addressLocality: "Delhi",
    addressRegion: "Delhi",
    postalCode: "110092",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:00", closes: "20:00" },
  ],
});

export const seoDefaults: SEOData = {
  home: {
    title: "THEREPHIC Physiotherapy Centre | Healing Lives, Restoring Faith",
    description: clinicDescription,
    keywords: ["physiotherapy", "physical therapy", "pain relief", "rehabilitation", "sports injury", "Delhi", "Shakarpur"],
    ogTitle: "THEREPHIC Physiotherapy Centre | Healing Lives, Restoring Faith",
    ogDescription: clinicDescription,
    ogImage: defaultOgImage,
    twitterTitle: "THEREPHIC Physiotherapy Centre",
    twitterDescription: clinicDescription,
    twitterImage: defaultOgImage,
    canonicalUrl: siteUrl,
    robots: "index, follow",
    jsonLd: baseJsonLd,
  },
  about: {
    title: "About Us | THEREPHIC Physiotherapy Centre",
    description: "Learn about THEREPHIC Physiotherapy Centre's story, our core values of compassion, excellence, and trust, and our commitment to transforming lives through exceptional physiotherapy care in Shakarpur, Delhi.",
    keywords: ["about us", "physiotherapy clinic Delhi", "THEREPHIC story", "physiotherapy team", "Shakarpur"],
    ogTitle: "About THEREPHIC Physiotherapy Centre | Healing Lives, Restoring Faith",
    ogDescription: "Learn about our story, values, and commitment to transforming lives through exceptional physiotherapy care.",
    ogImage: defaultOgImage,
    twitterTitle: "About THEREPHIC Physiotherapy Centre",
    twitterDescription: "Learn about our story, values, and commitment to transforming lives through exceptional physiotherapy care.",
    twitterImage: defaultOgImage,
    canonicalUrl: `${siteUrl}/about`,
    robots: "index, follow",
    jsonLd: null,
  },
  services: {
    title: "Our Services | THEREPHIC Physiotherapy Centre",
    description: "Explore comprehensive physiotherapy services at THEREPHIC in Shakarpur, Delhi. Specialized care including stroke rehabilitation, pain management, cupping therapy, dry needling, and more.",
    keywords: ["physiotherapy services", "stroke rehabilitation", "pain management", "cupping therapy", "dry needling", "joint replacement rehab", "Delhi"],
    ogTitle: "Physiotherapy Services | THEREPHIC Physiotherapy Centre",
    ogDescription: "Comprehensive physiotherapy services in Shakarpur, Delhi: stroke rehab, pain management, cupping, dry needling, and more.",
    ogImage: defaultOgImage,
    twitterTitle: "Physiotherapy Services | THEREPHIC",
    twitterDescription: "Comprehensive physiotherapy services in Shakarpur, Delhi.",
    twitterImage: defaultOgImage,
    canonicalUrl: `${siteUrl}/services`,
    robots: "index, follow",
    jsonLd: null,
  },
  contact: {
    title: "Contact Us | THEREPHIC Physiotherapy Centre",
    description: "Get in touch with THEREPHIC Physiotherapy Centre in Shakarpur, Delhi. Call +91 9870350011, email info@therephic.com, or visit our clinic for expert physiotherapy care.",
    keywords: ["contact", "physiotherapy clinic Delhi", "book appointment", "Shakarpur", "physiotherapy near me"],
    ogTitle: "Contact THEREPHIC Physiotherapy Centre",
    ogDescription: "Visit or call THEREPHIC Physiotherapy Centre in Shakarpur, Delhi. We are here to help with all your physiotherapy needs.",
    ogImage: defaultOgImage,
    twitterTitle: "Contact THEREPHIC Physiotherapy Centre",
    twitterDescription: "Visit or call us in Shakarpur, Delhi for expert physiotherapy care.",
    twitterImage: defaultOgImage,
    canonicalUrl: `${siteUrl}/contact`,
    robots: "index, follow",
    jsonLd: null,
  },
  book: {
    title: "Book an Appointment | THEREPHIC Physiotherapy Centre",
    description: "Schedule your physiotherapy appointment online at THEREPHIC in Shakarpur, Delhi. Choose your preferred date and time for expert care.",
    keywords: ["book appointment", "physiotherapy appointment", "online booking", "schedule visit", "Shakarpur", "Delhi"],
    ogTitle: "Book an Appointment | THEREPHIC Physiotherapy Centre",
    ogDescription: "Schedule your physiotherapy appointment online. Choose your preferred date and time for expert care at THEREPHIC.",
    ogImage: defaultOgImage,
    twitterTitle: "Book an Appointment | THEREPHIC",
    twitterDescription: "Schedule your physiotherapy appointment online at THEREPHIC.",
    twitterImage: defaultOgImage,
    canonicalUrl: `${siteUrl}/book`,
    robots: "index, follow",
    jsonLd: null,
  },
};

function makeServiceSEO(service: { slug: string; title: string; shortDescription: string; fullDescription: string }): [string, PageSEO] {
  return [`services/${service.slug}`, {
    title: `${service.title} | THEREPHIC Physiotherapy Centre`,
    description: service.shortDescription,
    keywords: [service.title.toLowerCase(), "physiotherapy", "treatment", "Delhi", "Shakarpur"],
    ogTitle: `${service.title} | THEREPHIC Physiotherapy Centre`,
    ogDescription: service.shortDescription,
    ogImage: defaultOgImage,
    twitterTitle: service.title,
    twitterDescription: service.shortDescription,
    twitterImage: defaultOgImage,
    canonicalUrl: `${siteUrl}/services/${service.slug}`,
    robots: "index, follow",
    jsonLd: null,
  }];
}

const serviceList = [
  { slug: "stroke-rehabilitation", title: "Stroke Rehabilitation", shortDescription: "Specialized neuro-rehabilitation to restore function and independence after stroke.", fullDescription: "" },
  { slug: "post-fracture-stiffness", title: "Post Fracture Stiffness", shortDescription: "Targeted therapy to restore joint mobility and function after fracture healing.", fullDescription: "" },
  { slug: "post-joint-replacement-rehab", title: "Post Knee/Hip Replacement Rehabilitation", shortDescription: "Accelerated recovery protocols for total knee and hip arthroplasty patients.", fullDescription: "" },
  { slug: "cupping-therapy", title: "Cupping Therapy", shortDescription: "Traditional myofascial decompression therapy for pain relief and tissue mobility.", fullDescription: "" },
  { slug: "dry-needling", title: "Dry Needling", shortDescription: "Intramuscular stimulation for myofascial trigger point release and pain modulation.", fullDescription: "" },
  { slug: "pain-management", title: "Pain Management", shortDescription: "Multimodal, evidence-based approach to acute and chronic pain conditions.", fullDescription: "" },
];

serviceList.forEach((s) => {
  const [key, value] = makeServiceSEO(s);
  seoDefaults[key] = value;
});


export interface PageSEO {
  title: string
  description: string
  keywords: string[]
  ogTitle: string
  ogDescription: string
  ogImage: string
  twitterTitle: string
  twitterDescription: string
  twitterImage: string
  canonicalUrl: string
  robots: string
  jsonLd: string | null
}

export interface SEOData {
  [slug: string]: PageSEO
}

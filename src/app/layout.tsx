import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono, Montserrat } from "next/font/google";
import LayoutWrapper from "@/components/layout/LayoutWrapper";
import { clinicInfo } from "@/lib/data/clinic";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00338d",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://therephic.com"),
  title: {
    template: "%s | THEREPHIC Physiotherapy Centre",
    default: "THEREPHIC Physiotherapy Centre | Healing Lives, Restoring Faith",
  },
  description: "Expert physiotherapy care in Shakarpur, Delhi. Pain relief, sports injury rehabilitation, posture correction, and mobility restoration.",
  keywords: ["physiotherapy", "physical therapy", "pain relief", "rehabilitation", "sports injury", "Delhi", "Shakarpur"],
  authors: [{ name: "THEREPHIC Physiotherapy Centre" }],
  creator: "THEREPHIC Physiotherapy Centre",
  publisher: "THEREPHIC Physiotherapy Centre",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://therephic.com",
    siteName: "THEREPHIC Physiotherapy Centre",
    title: "THEREPHIC Physiotherapy Centre | Healing Lives, Restoring Faith",
    description: "Expert physiotherapy care in Shakarpur, Delhi. Pain relief, sports injury rehabilitation, posture correction, and mobility restoration.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "THEREPHIC Physiotherapy Centre",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "THEREPHIC Physiotherapy Centre",
    description: "Expert physiotherapy care in Shakarpur, Delhi.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/logo.png", sizes: "16x16", type: "image/png" },
      { url: "/logo.png", sizes: "32x32", type: "image/png" },
      { url: "/logo.png", sizes: "48x48", type: "image/png" },
      { url: "/logo.png", sizes: "96x96", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  manifest: "/site.webmanifest",
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Physiotherapy",
  name: clinicInfo.name,
  description: "Expert physiotherapy care in Shakarpur, Delhi. Pain relief, sports injury rehabilitation, posture correction, and mobility restoration.",
  url: "https://therephic.com",
  telephone: clinicInfo.phone,
  email: clinicInfo.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: clinicInfo.address.street,
    addressLocality: clinicInfo.address.city,
    addressRegion: clinicInfo.address.state,
    postalCode: clinicInfo.address.pincode,
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:00", closes: "20:00" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${geistMono.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-JXS1PQ2FCH" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-JXS1PQ2FCH');
            `,
          }}
        />
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '899347109900523');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=899347109900523&ev=PageView&noscript=1"
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}

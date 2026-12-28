import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import {
  ADDRESS,
  ALLOW_INDEXING,
  EMAIL,
  FAQ,
  INSTAGRAM_URL,
  MAPS_URL,
  SERVICE_ROWS,
  SITE_NAME,
  SITE_URL,
} from "./data";

// Variable Inter with its optical-size axis: letterforms redraw themselves per size.
const font = Inter({
  variable: "--font-text",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const TITLE = "Photo Studio in Ghatkopar, Mumbai";
const DESCRIPTION =
  "Wedding, pre-wedding, maternity and family photographers in Ghatkopar, Mumbai since 1984. Visa photos, brand reels, car delivery shoots and Photocart gifts.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${TITLE} | ${SITE_NAME}`, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "photo studio Ghatkopar",
    "wedding photographer Mumbai",
    "pre-wedding shoot Mumbai",
    "maternity photoshoot Mumbai",
    "baby and kids photography Mumbai",
    "visa photo Ghatkopar",
    "car delivery photography Mumbai",
    "Photocart personalised gifts Mumbai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: "/",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
  // Off until the studio approves the site: set NEXT_PUBLIC_ALLOW_INDEXING=true at launch.
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
  colorScheme: "dark",
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "PhotographyBusiness",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      description: DESCRIPTION,
      image: `${SITE_URL}/opengraph-image`,
      logo: `${SITE_URL}/img/logo-horizontal.png`,
      telephone: "+91 97020 00084",
      email: EMAIL,
      foundingDate: "1984",
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS.street,
        addressLocality: ADDRESS.city,
        postalCode: ADDRESS.postalCode,
        addressCountry: "IN",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "10:00",
          closes: "21:00",
        },
      ],
      areaServed: ["Ghatkopar", "Mumbai", "India"],
      sameAs: [INSTAGRAM_URL, MAPS_URL],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Photography services",
        itemListElement: SERVICE_ROWS.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.detail },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={font.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}

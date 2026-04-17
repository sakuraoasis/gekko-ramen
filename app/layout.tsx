import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-noto",
  display: "swap",
});

const SITE_URL = "https://gekko-ramen.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gekkō Ramen 月光ラーメン — Halal Ramen Shinjuku Tokyo",
    template: "%s | Gekkō Ramen — Halal Shinjuku",
  },
  description:
    "Halal-certified ramen restaurant in Shinjuku, Tokyo. Rich broths, hand-pulled noodles — welcoming Muslim visitors in English, Japanese, Arabic and Indonesian.",
  keywords: [
    "halal ramen", "halal ramen Tokyo", "halal ramen Shinjuku",
    "muslim friendly restaurant Tokyo", "halal food Shinjuku",
    "ハラル ラーメン 新宿", "ハラル 新宿", "halal Japanese food",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Gekkō Ramen",
    title: "Gekkō Ramen 月光ラーメン — Halal Ramen Shinjuku Tokyo",
    description:
      "Halal-certified ramen restaurant in Shinjuku, Tokyo. Rich broths, hand-pulled noodles — welcoming Muslim visitors in four languages.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "A steaming bowl of halal ramen at Gekkō",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gekkō Ramen — Halal Ramen Shinjuku Tokyo",
    description: "Halal-certified ramen in Shinjuku. Hand-pulled noodles, rich broths, 4-language welcome.",
    images: ["https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80"],
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Gekkō Ramen",
  alternateName: "月光ラーメン",
  description:
    "Halal-certified ramen restaurant in Shinjuku, Tokyo. Rich broths, hand-pulled noodles, welcoming Muslim visitors in English, Japanese, Arabic and Indonesian.",
  url: SITE_URL,
  telephone: "+81-3-3354-8765",
  email: "info@gekko-ramen.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1-3-5 Okubo",
    addressLocality: "Shinjuku-ku",
    addressRegion: "Tokyo",
    postalCode: "169-0073",
    addressCountry: "JP",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.6938,
    longitude: 139.7013,
  },
  servesCuisine: ["Japanese", "Ramen", "Halal"],
  priceRange: "¥¥",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "11:00",
      closes: "22:00",
    },
  ],
  hasMenu: `${SITE_URL}/menu`,
  image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80",
  currenciesAccepted: "JPY",
  paymentAccepted: "Cash, Credit Card",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Halal Certified", value: true },
    { "@type": "LocationFeatureSpecification", name: "Multilingual Menu", value: true },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${notoSansJP.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-cream-50 text-ink-900 flex flex-col min-h-screen">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1"><PageTransition>{children}</PageTransition></main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

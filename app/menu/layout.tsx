import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Full halal-certified ramen menu at Gekkō in Shinjuku. Soy, miso, tantanmen, and more — all ingredients halal verified. Prices in JPY.",
  openGraph: {
    title: "Menu | Gekkō Ramen — Halal Shinjuku",
    description:
      "Explore our halal-certified ramen menu. Rich broths, hand-pulled noodles, toppings and sides — all halal verified.",
    url: "https://gekko-ramen.vercel.app/menu",
  },
  alternates: {
    canonical: "https://gekko-ramen.vercel.app/menu",
  },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

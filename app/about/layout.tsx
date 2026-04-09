import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn about Gekkō Ramen — a halal-certified ramen restaurant in Shinjuku, Tokyo. Our story, our commitment to halal cooking, and our welcome to Muslim visitors.",
  openGraph: {
    title: "Our Story | Gekkō Ramen — Halal Shinjuku",
    description:
      "The story behind Gekkō Ramen — halal-certified, craft ramen in Shinjuku, Tokyo. A warm welcome for every guest.",
    url: "https://gekko-ramen.vercel.app/about",
  },
  alternates: {
    canonical: "https://gekko-ramen.vercel.app/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

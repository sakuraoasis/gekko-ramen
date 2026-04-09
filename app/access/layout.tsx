import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Access & Hours",
  description:
    "How to reach Gekkō Ramen in Shinjuku, Tokyo. 3 minutes walk from Shinjuku Station. Address, opening hours, phone, and Google Maps.",
  openGraph: {
    title: "Access & Hours | Gekkō Ramen — Halal Shinjuku",
    description:
      "Gekkō Ramen is 3 minutes from Shinjuku Station. Open 11:00–22:00, closed Tuesdays. 1-3-5 Okubo, Shinjuku-ku, Tokyo.",
    url: "https://gekko-ramen.vercel.app/access",
  },
  alternates: {
    canonical: "https://gekko-ramen.vercel.app/access",
  },
};

export default function AccessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

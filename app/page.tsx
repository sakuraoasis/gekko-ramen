"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { home, nav, type Lang } from "@/lib/i18n";

const bowls = [
  {
    name: "Soy Sauce Ramen",
    ja: "醤油ラーメン",
    description: "Clear, golden chicken-kombu broth seasoned with aged soy. Clean and deeply satisfying.",
    price: "¥1,200",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Tantanmen",
    ja: "担々麺",
    description: "Sesame-rich broth with ground halal lamb, Sichuan pepper, and fresh chilli oil. Bold and warming.",
    price: "¥1,400",
    image: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Miso Ramen",
    ja: "味噌ラーメン",
    description: "Sapporo-style blended miso with halal chicken chashu, corn, and butter. Rich and comforting.",
    price: "¥1,300",
    image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Home() {
  const { tr } = useLanguage();

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative h-screen flex items-end md:items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1800&q=85"
          alt="A steaming bowl of halal ramen at Gekkō"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/50 to-ink-950/30" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-20 md:pb-0">
          {/* Halal mark in hero — prominent typographic treatment */}
          <div className="animate-fade-up flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-halal-600/60 flex-shrink-0" />
            <p className="text-xs tracking-[0.28em] uppercase text-halal-500 font-medium whitespace-nowrap">
              {tr(nav.halalBadge)} &nbsp;&middot;&nbsp; Independent Body
            </p>
            <div className="h-px w-8 bg-halal-600/60 flex-shrink-0" />
          </div>
          <p className="animate-fade-up text-[10px] tracking-[0.2em] uppercase text-cream-50/40 mb-4">
            {tr(home.heroTag)}
          </p>
          <h1 className="animate-fade-up-1 font-serif text-6xl sm:text-8xl md:text-9xl text-cream-50 tracking-widest leading-none mb-2">
            月光
          </h1>
          <p className="animate-fade-up-1 font-serif text-2xl md:text-3xl text-cream-50/70 tracking-[0.18em] mb-5">
            {tr(home.heroName)}
          </p>
          <p className="animate-fade-up-2 text-sm text-cream-50/55 tracking-wide max-w-sm leading-relaxed mb-10">
            {tr(home.heroSub)}
          </p>
          <div className="animate-fade-up-3 flex flex-col sm:flex-row gap-4">
            <Link
              href="/menu"
              className="px-8 py-3.5 bg-crimson-700 text-cream-50 text-xs tracking-[0.2em] uppercase hover:bg-crimson-600 transition-colors duration-300"
            >
              {tr(home.heroCta1)}
            </Link>
            <Link
              href="/access"
              className="px-8 py-3.5 border border-cream-50/35 text-cream-50 text-xs tracking-[0.2em] uppercase hover:border-cream-50/80 transition-colors duration-300"
            >
              {tr(home.heroCta2)}
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 animate-fade-up-3">
          <span className="text-[10px] tracking-[0.25em] uppercase text-cream-50/30">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-cream-50/30 to-transparent" />
        </div>
      </section>

      {/* ── Info strip ── */}
      <section className="border-y border-cream-200 bg-cream-100 py-5">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            [tr(home.strip1label), tr(home.strip1val)],
            [tr(home.strip2label), tr(home.strip2val)],
            [tr(home.strip3label), tr(home.strip3val)],
            [tr(home.strip4label), tr(home.strip4val)],
          ].map(([label, value]) => (
            <div key={label} className="text-center">
              <p className="text-[10px] tracking-[0.18em] uppercase text-crimson-700 mb-0.5">{label}</p>
              <p className="text-xs text-ink-600">{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Halal commitment ── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <div className="crimson-rule mx-auto mb-8" />
            <p className="text-[10px] tracking-[0.25em] uppercase text-crimson-700 mb-5">
              {tr(home.halalTag)}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-ink-900 leading-tight mb-7">
              {tr(home.halalHeading)}
            </h2>
            <p className="text-ink-500 leading-relaxed text-sm mb-10 max-w-2xl mx-auto">
              {tr(home.halalBody)}
            </p>
            {/* Refined halal mark — flanked lines + text */}
            <div className="flex items-center justify-center gap-5 mb-14">
              <div className="flex-1 max-w-[60px] h-px bg-halal-600/30" />
              <p className="text-[10px] tracking-[0.22em] uppercase text-halal-700 font-medium">
                {tr(home.halalSub)}
              </p>
              <div className="flex-1 max-w-[60px] h-px bg-halal-600/30" />
            </div>
          </ScrollReveal>

          {/* 4-promise grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {([
              { title: home.halP1T, body: home.halP1B },
              { title: home.halP2T, body: home.halP2B },
              { title: home.halP3T, body: home.halP3B },
              { title: home.halP4T, body: home.halP4B },
            ] as { title: Record<Lang, string>; body: Record<Lang, string> }[]).map((p) => (
              <ScrollReveal key={p.title.en} delay={80}>
                <div className="text-center">
                  <div className="w-8 h-px bg-halal-600/40 mx-auto mb-4" />
                  <p className="text-[10px] tracking-[0.2em] uppercase text-halal-700 font-medium mb-2">
                    {tr(p.title)}
                  </p>
                  <p className="text-xs text-ink-400 leading-relaxed">{tr(p.body)}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured bowls ── */}
      <section className="py-20 px-6 bg-cream-100">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-[10px] tracking-[0.25em] uppercase text-crimson-700 mb-3">
                {tr(home.bowlsTag)}
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-ink-900">{tr(home.bowlsHeading)}</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bowls.map((bowl, i) => (
              <ScrollReveal key={bowl.name} delay={i * 110}>
                <div className="group bg-cream-50 border border-cream-200 hover:border-crimson-700/30 transition-colors duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={bowl.image}
                      alt={bowl.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-baseline mb-1.5">
                      <h3 className="font-serif text-xl text-ink-900">{bowl.name}</h3>
                      <span className="text-sm text-crimson-700 font-medium">{bowl.price}</span>
                    </div>
                    <p className="text-[11px] text-ink-300 tracking-wide mb-3">{bowl.ja}</p>
                    <p className="text-xs text-ink-500 leading-relaxed">{bowl.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-12">
              <Link
                href="/menu"
                className="inline-block px-10 py-3.5 border border-ink-300 text-ink-600 text-xs tracking-[0.2em] uppercase hover:border-crimson-700 hover:text-crimson-700 transition-all duration-300"
              >
                {tr(home.bowlsCta)}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Language strip ── */}
      <section className="bg-ink-900 py-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <p className="text-[10px] tracking-[0.25em] uppercase text-crimson-700 mb-4">
              {tr(home.langTag)}
            </p>
            <h2 className="font-serif text-3xl text-cream-50 mb-5">{tr(home.langHeading)}</h2>
            <p className="text-xs text-ink-400 leading-relaxed mb-8">{tr(home.langBody)}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["English", "日本語", "Bahasa Indonesia", "العربية"].map((l) => (
                <span
                  key={l}
                  className="px-5 py-2 border border-ink-700 text-ink-300 text-xs tracking-wide hover:border-crimson-700 hover:text-cream-50 transition-colors duration-300"
                >
                  {l}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Access CTA ── */}
      <section className="relative py-28 px-6 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1800&q=80"
          alt="Shinjuku street at night"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink-950/70" />
        <div className="relative z-10 max-w-xl mx-auto text-center">
          <ScrollReveal>
            <div className="crimson-rule mx-auto mb-8" />
            <h2 className="font-serif text-4xl md:text-5xl text-cream-50 mb-4">
              {tr(home.accessHeading)}
            </h2>
            <p className="text-cream-50/55 text-sm mb-2">{tr(home.accessAddr)}</p>
            <p className="text-cream-50/40 text-xs mb-8">{tr(home.accessWalk)}</p>
            <Link
              href="/access"
              className="inline-block px-10 py-3.5 bg-crimson-700 text-cream-50 text-xs tracking-[0.2em] uppercase hover:bg-crimson-600 transition-colors duration-300"
            >
              {tr(home.accessCta)}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

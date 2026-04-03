"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { aboutPage } from "@/lib/i18n";

export default function AboutPage() {
  const { tr } = useLanguage();

  return (
    <div className="pt-32 pb-28 bg-cream-50">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 mb-20 text-center">
        <ScrollReveal>
          <p className="text-[10px] tracking-[0.3em] uppercase text-crimson-700 mb-4">{tr(aboutPage.tag)}</p>
          <h1 className="font-serif text-5xl md:text-6xl text-ink-900 mb-5">{tr(aboutPage.heading)}</h1>
          <div className="crimson-rule mx-auto" />
        </ScrollReveal>
      </div>

      {/* Story */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <ScrollReveal>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=80"
                alt="The kitchen at Gekkō Ramen"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={140}>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-crimson-700 mb-5">{tr(aboutPage.storyTag)}</p>
              <h2 className="font-serif text-4xl text-ink-900 mb-6 leading-snug">{tr(aboutPage.storyHeading)}</h2>
              <div className="space-y-4 text-ink-500 text-sm leading-relaxed">
                <p>{tr(aboutPage.storyP1)}</p>
                <p>{tr(aboutPage.storyP2)}</p>
                <p>{tr(aboutPage.storyP3)}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Halal section */}
      <section className="bg-ink-900 py-22 px-6 mb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <ScrollReveal>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-crimson-700 mb-5">{tr(aboutPage.halalTag)}</p>
              <h2 className="font-serif text-4xl text-cream-50 mb-6 leading-snug">{tr(aboutPage.halalHeading)}</h2>
              <div className="space-y-4 text-ink-400 text-sm leading-relaxed">
                <p>{tr(aboutPage.halalP1)}</p>
                <p>{tr(aboutPage.halalP2)}</p>
              </div>
              <div className="mt-8 flex items-center gap-5">
                <div className="w-10 h-px bg-halal-600/40" />
                <p className="text-[10px] tracking-[0.22em] uppercase text-halal-600">Halal Certified · Independent Body</p>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={140}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80"
                alt="Fresh halal ingredients being prepared"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-[10px] tracking-[0.25em] uppercase text-crimson-700 mb-4">{tr(aboutPage.valuesTag)}</p>
            <h2 className="font-serif text-4xl text-ink-900">{tr(aboutPage.valuesHeading)}</h2>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: tr(aboutPage.val1Title), body: tr(aboutPage.val1Body) },
            { title: tr(aboutPage.val2Title), body: tr(aboutPage.val2Body) },
            { title: tr(aboutPage.val3Title), body: tr(aboutPage.val3Body) },
          ].map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 110}>
              <div className="border-t-2 border-crimson-700 pt-7">
                <h3 className="font-serif text-2xl text-ink-900 mb-4">{v.title}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{v.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}

"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { menuPage, menuItems } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";

function ItemRow({
  name,
  desc,
  price,
  lang,
}: {
  name: Record<Lang, string>;
  desc: Record<Lang, string>;
  price: string;
  lang: Lang;
}) {
  const primary   = name[lang];
  const secondary = lang !== "en" ? name.en : name.ja;
  const description = desc[lang];

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-1 md:gap-10 group py-4 border-b border-cream-200/70 last:border-0">
      <div>
        <div className="flex items-baseline flex-wrap gap-x-3 gap-y-0.5 mb-1">
          <h3 className="font-serif text-lg text-ink-900 group-hover:text-crimson-700 transition-colors duration-300">
            {primary}
          </h3>
          <span className="text-[11px] text-ink-300 tracking-wide">{secondary}</span>
        </div>
        {description && (
          <p className="text-xs text-ink-400 leading-relaxed">{description}</p>
        )}
      </div>
      <div className="md:text-right pt-0.5">
        <span className="text-sm text-crimson-700 font-medium whitespace-nowrap">{price}</span>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const { lang, tr } = useLanguage();

  const sections = [
    { label: tr(menuPage.secRamen),    note: tr(menuPage.ramenNote), items: menuItems.ramen },
    { label: tr(menuPage.secToppings), note: "",                     items: menuItems.toppings },
    { label: tr(menuPage.secSides),    note: "",                     items: menuItems.sides },
    { label: tr(menuPage.secDrinks),   note: "",                     items: menuItems.drinks },
  ];

  return (
    <div className="pt-32 pb-28 bg-cream-50">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 mb-14 text-center">
        <ScrollReveal>
          <p className="text-[10px] tracking-[0.3em] uppercase text-crimson-700 mb-4">{tr(menuPage.tag)}</p>
          <h1 className="font-serif text-5xl md:text-6xl text-ink-900 mb-5">{tr(menuPage.heading)}</h1>
          <div className="crimson-rule mx-auto mb-7" />
          <p className="text-ink-400 text-xs max-w-md mx-auto leading-relaxed mb-8">
            {tr(menuPage.intro)}
          </p>
          {/* Halal bar — prominent, full-width */}
          <div className="mt-2 py-5 border-y border-halal-600/20 bg-halal-100/40">
            <div className="flex items-center justify-center gap-4 mb-2">
              <div className="h-px w-10 bg-halal-600/40" />
              <p className="text-[11px] tracking-[0.25em] uppercase text-halal-700 font-medium">
                {tr(menuPage.halalNotice)}
              </p>
              <div className="h-px w-10 bg-halal-600/40" />
            </div>
            <p className="text-xs text-halal-700/70 leading-relaxed max-w-xl mx-auto">
              {tr(menuPage.halalBanner)}
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Sections */}
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        {sections.map((sec) => (
          <ScrollReveal key={sec.label}>
            <section>
              <div className="flex items-baseline gap-4 mb-2 pb-4 border-b border-cream-200">
                <h2 className="font-serif text-3xl text-ink-900">{sec.label}</h2>
              </div>
              {sec.note && (
                <p className="text-[11px] text-halal-600/80 mb-5 tracking-wide">{sec.note}</p>
              )}
              <div>
                {sec.items.map((item) => (
                  <ItemRow key={item.name.en} lang={lang} {...item} />
                ))}
              </div>
            </section>
          </ScrollReveal>
        ))}
      </div>

      {/* Footer note */}
      <ScrollReveal>
        <div className="max-w-4xl mx-auto px-6 mt-16 pt-10 border-t border-cream-200 text-center">
          <p className="text-[11px] text-ink-300 leading-loose">{tr(menuPage.footerNote)}</p>
        </div>
      </ScrollReveal>
    </div>
  );
}

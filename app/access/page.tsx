"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { HalalMark } from "@/components/HalalMark";
import { useLanguage } from "@/context/LanguageContext";
import { accessPage } from "@/lib/i18n";

export default function AccessPage() {
  const { tr } = useLanguage();

  return (
    <div className="pt-32 pb-28 bg-cream-50">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 mb-16 text-center">
        <ScrollReveal>
          <p className="text-[10px] tracking-[0.3em] uppercase text-crimson-700 mb-4">{tr(accessPage.tag)}</p>
          <h1 className="font-serif text-5xl md:text-6xl text-ink-900 mb-5">{tr(accessPage.heading)}</h1>
          <div className="crimson-rule mx-auto" />
        </ScrollReveal>
      </div>

      {/* Map */}
      <ScrollReveal>
        <div className="max-w-6xl mx-auto px-6 mb-14">
          <div className="relative w-full aspect-[16/7] overflow-hidden border border-cream-200">
            <iframe
              title="Gekkō Ramen — Okubo, Shinjuku, Tokyo"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.3!2d139.7013!3d35.6938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188d5d3a9a53c7%3A0x0!2zMS0zLTUg5aSn5LuW5L-K5LiJ5p2h5Yy65a6H5pW05Yy6!5e0!3m2!1sja!2sjp!4v1680000000000"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "saturate(0.4) contrast(1.05)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </ScrollReveal>

      {/* Details */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">

          {/* Address */}
          <ScrollReveal>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-crimson-700 mb-5">{tr(accessPage.addrTag)}</p>
              <address className="not-italic text-sm text-ink-600 leading-loose">
                <p className="text-ink-300 text-xs mb-1">〒169-0073</p>
                <p>{tr(accessPage.addr1)}</p>
                <p>{tr(accessPage.addr2)}</p>
                <p className="mt-3 text-ink-400 text-xs">
                  1-3-5 Okubo, Shinjuku-ku,<br />Tokyo 169-0073
                </p>
              </address>
            </div>
          </ScrollReveal>

          {/* Getting here */}
          <ScrollReveal delay={100}>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-crimson-700 mb-5">{tr(accessPage.transitTag)}</p>
              <div className="space-y-5 text-sm text-ink-600">
                <div>
                  <p className="text-ink-300 text-[10px] tracking-wide mb-1">{tr(accessPage.trainLabel)}</p>
                  <p>{tr(accessPage.trainMain)}</p>
                  <p className="text-ink-400 text-xs">{tr(accessPage.trainSub)}</p>
                </div>
                <div>
                  <p className="text-ink-300 text-[10px] tracking-wide mb-1">{tr(accessPage.train2Label)}</p>
                  <p>{tr(accessPage.train2Main)}</p>
                </div>
                <div>
                  <p className="text-ink-300 text-[10px] tracking-wide mb-1">{tr(accessPage.taxiLabel)}</p>
                  <p className="text-xs text-ink-400 leading-relaxed">{tr(accessPage.taxiBody)}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Hours & contact */}
          <ScrollReveal delay={200}>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-crimson-700 mb-5">{tr(accessPage.hoursTag)}</p>
              <div className="space-y-5 text-sm text-ink-600">
                <div>
                  <p className="text-ink-300 text-[10px] tracking-wide mb-1">{tr(accessPage.lunchLabel)}</p>
                  <p>{tr(accessPage.lunchTime)}</p>
                  <p className="text-ink-400 text-xs">{tr(accessPage.lastOrder)}</p>
                </div>
                <div>
                  <p className="text-ink-300 text-[10px] tracking-wide mb-1">{tr(accessPage.closedLabel)}</p>
                  <p>{tr(accessPage.closedDay)}</p>
                </div>
                <div className="border-t border-cream-200 pt-4">
                  <p className="text-ink-300 text-[10px] tracking-wide mb-1">{tr(accessPage.phoneLabel)}</p>
                  <a
                    href="tel:0333548765"
                    className="text-ink-900 hover:text-crimson-700 transition-colors duration-300"
                  >
                    03-3354-8765
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Halal area note */}
        <ScrollReveal>
          <div className="border-t border-cream-200 pt-10 text-center">
            <div className="flex justify-center mb-3">
              <HalalMark label={tr(accessPage.halalNote)} />
            </div>
            <p className="text-xs text-ink-400 leading-relaxed max-w-xl mx-auto">{tr(accessPage.halalNoteBody)}</p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

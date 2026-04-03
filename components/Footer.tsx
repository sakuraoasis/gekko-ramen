"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { nav, footer } from "@/lib/i18n";

export default function Footer() {
  const { tr } = useLanguage();

  const links = [
    { href: "/",       label: tr(nav.home) },
    { href: "/menu",   label: tr(nav.menu) },
    { href: "/about",  label: tr(nav.about) },
    { href: "/access", label: tr(nav.access) },
  ];

  return (
    <footer className="border-t border-cream-200 bg-ink-900 text-cream-100">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="font-serif text-3xl tracking-widest text-cream-50 mb-1">月光</p>
            <p className="text-[10px] tracking-[0.22em] uppercase text-ink-400 mb-5">Gekkō Ramen</p>
            <p className="text-[10px] tracking-[0.18em] uppercase text-halal-600 mb-4">{tr(footer.halalBadge)}</p>
            <p className="text-xs text-ink-400 leading-relaxed">{tr(footer.tagline)}</p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-crimson-700 mb-5">{tr(footer.navLabel)}</p>
            <nav className="flex flex-col gap-3">
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-ink-400 hover:text-cream-50 transition-colors duration-300"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Info */}
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-crimson-700 mb-5">{tr(footer.infoLabel)}</p>
            <address className="not-italic text-sm text-ink-400 leading-loose">
              <p>〒169-0073</p>
              <p>1-3-5 Okubo, Shinjuku-ku, Tokyo</p>
              <p className="mt-2">03-3354-8765</p>
              <p className="mt-3">11:00 – 22:00</p>
              <p className="text-xs text-ink-500">Closed Tuesdays</p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ink-800 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-ink-500">
            &copy; {new Date().getFullYear()} Gekkō Ramen. {tr(footer.rights)}
          </p>
          <p className="text-xs text-ink-600">Shinjuku, Tokyo</p>
        </div>
      </div>
    </footer>
  );
}

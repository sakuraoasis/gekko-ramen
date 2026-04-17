"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { LANGS, nav } from "@/lib/i18n";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { lang, setLang, tr } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setLangOpen(false); }, [pathname]);

  // Prevent body scroll when mobile menu is open (iOS Safari fix)
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Escape key closes menu and language dropdown
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenuOpen(false); setLangOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || !isHome;
  const textBase = solid ? "text-ink-500 hover:text-ink-900" : "text-cream-50/70 hover:text-cream-50";
  const textActive = "text-crimson-700";
  const logoColor = solid ? "text-ink-900" : "text-cream-50";
  const logoSub   = solid ? "text-ink-500" : "text-cream-50/60";

  const links = [
    { href: "/",       label: tr(nav.home) },
    { href: "/menu",   label: tr(nav.menu) },
    { href: "/about",  label: tr(nav.about) },
    { href: "/access", label: tr(nav.access) },
  ];

  const currentLang = LANGS.find((l) => l.code === lang)!;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid ? "bg-cream-50/96 backdrop-blur-sm border-b border-cream-200" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight group">
          <span className={`font-serif text-2xl tracking-widest transition-colors duration-300 group-hover:text-crimson-700 ${logoColor}`}>
            月光
          </span>
          <span className={`text-[10px] tracking-[0.22em] uppercase transition-colors duration-300 group-hover:text-crimson-700 ${logoSub}`}>
            Gekkō Ramen
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-xs tracking-[0.18em] uppercase transition-colors duration-300 ${
                pathname === href ? textActive : textBase
              }`}
            >
              {label}
            </Link>
          ))}

          {/* Halal mark — subtle, no box */}
          <span className="text-[9px] tracking-[0.18em] uppercase text-halal-600 mx-1">
            {tr(nav.halalBadge)}
          </span>

          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className={`flex items-center gap-1.5 text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                solid ? "text-ink-500 hover:text-ink-900" : "text-cream-50/70 hover:text-cream-50"
              }`}
            >
              <span>{currentLang.label}</span>
              <span className={`text-[8px] transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}>▼</span>
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full mt-2 bg-cream-50 border border-cream-200 shadow-sm min-w-[160px]">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setLangOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-xs tracking-wide transition-colors duration-200 ${
                      lang === l.code
                        ? "text-crimson-700 bg-crimson-100/40"
                        : "text-ink-600 hover:bg-cream-100 hover:text-ink-900"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col gap-1.5 p-3 touch-manipulation"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block w-6 h-px transition-all duration-300 ${solid ? "bg-ink-900" : "bg-cream-50"} ${
                i === 0 && menuOpen ? "rotate-45 translate-y-2" : ""
              } ${i === 1 && menuOpen ? "opacity-0" : ""} ${
                i === 2 && menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 bg-cream-50/98 border-b border-cream-200 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-6 gap-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm tracking-[0.18em] uppercase transition-colors duration-300 ${
                pathname === href ? "text-crimson-700" : "text-ink-500"
              }`}
            >
              {label}
            </Link>
          ))}
          <span className="text-[9px] tracking-[0.18em] uppercase text-halal-600 mt-1">
            {tr(nav.halalBadge)}
          </span>
          {/* Language options on mobile */}
          <div className="flex flex-wrap gap-2 mt-2 pt-4 border-t border-cream-200">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`px-3 py-1.5 text-xs tracking-wide border transition-colors duration-200 ${
                  lang === l.code
                    ? "border-crimson-700 text-crimson-700"
                    : "border-cream-300 text-ink-400 hover:border-ink-400"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Close lang dropdown on outside click */}
      {langOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setLangOpen(false)}
        />
      )}
    </header>
  );
}

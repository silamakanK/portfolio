import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { useTheme } from "@/context/ThemeContext";
import { useTranslations } from "@/context/LocaleContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { isDark, toggleTheme } = useTheme();
  const { locale, toggleLocale, content } = useTranslations();
  useEffect(() => setIsOpen(false), [router.asPath]);

  const links = [
    { label: content.nav.links.projects, href: "/projects" },
    { label: locale === "fr" ? "Parcours" : "Experience", href: "/#experience-preview" },
    { label: locale === "fr" ? "Compétences" : "Skills", href: "/#skills" },
    { label: content.nav.links.contact, href: "/#contact" },
  ];
  const controls = <>
    <button type="button" onClick={toggleLocale} aria-label={locale === "fr" ? "Switch language to English" : "Passer le site en français"} className="min-h-11 rounded-lg px-2 text-sm font-medium text-[var(--subtle)] hover:text-[var(--foreground)]">{locale === "fr" ? "FR · EN" : "EN · FR"}</button>
    <button type="button" onClick={toggleTheme} aria-label={isDark ? content.toggles.theme.light : content.toggles.theme.dark} className="flex h-11 w-11 items-center justify-center rounded-lg border" style={{ borderColor: "var(--border)" }}>{isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}</button>
    <a href="/cv.pdf" download="CV_Silamakan_KAMISSOKO.pdf" className="hidden min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--foreground)] px-4 text-sm font-semibold text-[var(--background)] lg:inline-flex"><FiDownload aria-hidden="true" /> CV (PDF)</a>
  </>;

  return <header className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl" style={{ backgroundColor: "color-mix(in srgb, var(--background) 90%, transparent)", borderColor: "var(--border)" }}>
    <div className="container-page flex min-h-[76px] items-center justify-between gap-4">
      <Link href="/" aria-label="Silamakan KAMISSOKO — Accueil" className="flex min-w-0 items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#111318] text-base font-bold text-white">SK</span>
        <span className="truncate font-display text-base font-semibold sm:text-lg">Silamakan KAMISSOKO</span>
      </Link>
      <nav className="hidden items-center gap-7 lg:flex">{links.map((link) => <Link key={link.href} href={link.href} className="text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]">{link.label}</Link>)}</nav>
      <div className="hidden items-center gap-2 lg:flex">{controls}</div>
      <div className="flex items-center gap-2 lg:hidden">
        <a href="/cv.pdf" download="CV_Silamakan_KAMISSOKO.pdf" className="inline-flex min-h-11 min-w-16 items-center justify-center rounded-xl border px-3 font-semibold" style={{ borderColor: "var(--border)" }}>CV</a>
        <button type="button" className="flex h-11 w-11 items-center justify-center rounded-xl border" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={isOpen} aria-controls="mobile-navigation" style={{ borderColor: "var(--border)" }}>{isOpen ? <FiX size={21} /> : <FiMenu size={21} />}</button>
      </div>
    </div>
    {isOpen && <div id="mobile-navigation" className="border-t px-5 py-5 lg:hidden" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
      <nav className="container-page flex flex-col gap-1">{links.map((link) => <Link key={link.href} href={link.href} className="flex min-h-12 items-center border-b text-base font-medium" style={{ borderColor: "var(--border)" }}>{link.label}</Link>)}</nav>
      <div className="container-page mt-4 flex items-center gap-2">{controls}</div>
    </div>}
  </header>;
}

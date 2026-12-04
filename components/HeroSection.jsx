import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { useTranslations } from "@/context/LocaleContext";

export default function HeroSection() {
  const { content } = useTranslations();
  const { hero } = content;

  return (
    <section className="grid items-center gap-8 lg:grid-cols-[1.35fr_.8fr] lg:gap-16">
      <div className="min-w-0">
        <p className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium" style={{ color: "var(--success)", backgroundColor: "var(--success-bg)" }}>
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "var(--success-dot)" }} />
          {hero.badge}
        </p>
        <div className="mt-7 flex items-center gap-4 lg:hidden">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-[var(--panel-muted)]">
            <Image src="/images/profile.jpg" alt="Portrait de Silamakan KAMISSOKO" fill sizes="64px" className="object-cover object-top" priority />
          </div>
          <div>
            <p className="font-display text-lg font-semibold">{hero.name}</p>
            <p className="text-sm text-[var(--subtle)]">{hero.role} · Bac+5</p>
          </div>
        </div>
        <h1 className="mt-7 max-w-[780px] font-display text-[38px] font-bold leading-[1.04] tracking-tight sm:text-5xl lg:mt-8 lg:text-[64px]">
          {hero.headlineStart} <span className="text-[var(--accent)]">{hero.headlineAccent}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{hero.description}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href="/projects" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[var(--accent)] px-6 font-semibold text-white transition hover:brightness-95">
            {hero.ctaProjects}<FiArrowRight aria-hidden="true" />
          </Link>
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-xl border px-6 font-semibold transition hover:border-[var(--accent)]" style={{ borderColor: "var(--foreground)" }}>
            {hero.ctaContact}
          </Link>
        </div>
        <dl className="mt-7 grid grid-cols-2 gap-4 border-t pt-5 sm:grid-cols-4" style={{ borderColor: "var(--border)" }}>
          {hero.stats.map(([value, label]) => <div key={label}>
            <dt className="font-display text-2xl font-bold sm:text-3xl">{value}</dt>
            <dd className="mt-1 text-xs text-[var(--subtle)] sm:text-sm">{label}</dd>
          </div>)}
        </dl>
      </div>
      <div className="relative mx-auto hidden aspect-[4/5] w-full max-w-[360px] overflow-visible rounded-[28px] bg-[var(--panel-muted)] lg:block">
        <div className="absolute inset-0 overflow-hidden rounded-[28px]">
          <Image src="/images/profile.jpg" alt="Portrait de Silamakan KAMISSOKO" fill sizes="360px" className="object-cover object-top" priority />
        </div>
        <div className="absolute -bottom-5 -left-8 flex items-center gap-3 rounded-2xl border p-3 shadow-xl" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          <span className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white" style={{ background: "#8E2A1C" }}>S</span>
          <span><span className="block text-xs text-[var(--subtle)]">{hero.portraitRole}</span><strong className="text-sm">{hero.portraitDegree}</strong></span>
        </div>
      </div>
    </section>
  );
}

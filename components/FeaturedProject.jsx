import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { useTranslations } from "@/context/LocaleContext";

export default function FeaturedProject({ project }) {
  const { content, locale } = useTranslations();
  const copy = content.hero;
  const labels = copy.projectMetrics;
  return <article className="grid overflow-hidden rounded-[26px] border bg-[var(--surface)] lg:grid-cols-2" style={{ borderColor: "var(--border)" }}>
    <div className="flex flex-col p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap gap-2 text-xs font-medium">
        <span className="rounded-full px-3 py-1.5 text-white" style={{ backgroundColor: project.color }}>{copy.featured}</span>
        <span className="rounded-full bg-[var(--panel-muted)] px-3 py-1.5 text-[var(--muted)]">{project.context[locale]}</span>
        <span className="rounded-full px-3 py-1.5" style={{ backgroundColor: "var(--success-bg)", color: "var(--success)" }}>{copy.production}</span>
      </div>
      <h3 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">Sogo — {locale === "fr" ? "commandes et stock pour une boucherie" : "orders and inventory for a butcher"}</h3>
      <p className="mt-4 leading-relaxed text-[var(--muted)]">{copy.primaryProjectDescription}</p>
      <ul className="mt-5 grid grid-cols-3 gap-2">{labels.map((label, index) => <li key={label} className="rounded-xl bg-[var(--background)] p-3 text-xs font-semibold sm:text-sm"><span className="block text-lg font-bold">{["370+", "2", "1"][index]}</span>{label}</li>)}</ul>
      <ul className="mt-5 flex flex-wrap gap-2">{["Rails 8", "React 19", "TypeScript", "PostgreSQL", "Action Cable", "Gemini"].map((tech) => <li key={tech} className="rounded-full bg-[var(--panel-muted)] px-3 py-1.5 text-xs text-[var(--muted)]">{tech}</li>)}</ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/projects/sogo" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#111318] px-5 font-semibold text-white">{copy.readCase}<FiArrowRight aria-hidden="true" /></Link>
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border px-5 font-semibold" style={{ borderColor: "var(--border)", color: project.color }}>{locale === "fr" ? "Démo en ligne" : "Live demo"}<FiArrowUpRight aria-hidden="true" /></a>
      </div>
    </div>
    <div className="relative flex min-h-[310px] items-center justify-center gap-5 p-7 sm:min-h-[380px]" style={{ backgroundColor: project.tint }}>
      {["Catalogue client", "Stock boucher"].map((label, index) => <div key={label} className={`relative flex h-[240px] w-[125px] items-center justify-center overflow-hidden rounded-[24px] border-[7px] border-[#111318] bg-[#f7f7f4] text-center text-xs text-[#5a5e68] shadow-sm sm:h-[285px] sm:w-[150px] ${index === 1 ? "mt-8" : "-mt-8"}`}>
        <div className="absolute inset-2 rounded-[15px] border border-[#e4e4de]" />
        <span className="z-10 max-w-20">{locale === "fr" ? "Capture à fournir" : "Screenshot needed"}<span className="mt-1 block opacity-70">{label}</span></span>
      </div>)}
    </div>
  </article>;
}

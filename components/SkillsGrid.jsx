import { skills, additionalSkills } from "@/data/skills";
import { useTranslations } from "@/context/LocaleContext";

export default function SkillsGrid() {
  const { content, locale } = useTranslations();
  return <section className="space-y-6">
    <header><p className="text-xs font-semibold uppercase tracking-[.13em] text-[var(--subtle)]">{locale === "fr" ? "Compétences" : "Skills"}</p><h2 className="mt-2 font-display text-[28px] font-bold sm:text-[44px]">{locale === "fr" ? "Ma stack, prouvée en projet" : "My stack, proven in projects"}</h2></header>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {skills.map(({ id, items }) => <article key={id} className="rounded-[20px] border bg-[var(--surface)] p-5" style={{ borderColor: "var(--border)" }}>
        <h3 className="font-display text-lg font-semibold">{content.skills.categories[id]}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">{items.map((name) => <li key={typeof name === "string" ? name : name[locale]} className="rounded-full px-3 py-1.5 text-sm text-[var(--muted)]" style={{ backgroundColor: "var(--panel-muted)" }}>{typeof name === "string" ? name : name[locale]}</li>)}</ul>
      </article>)}
    </div>
    <aside><h3 className="text-xs font-semibold uppercase tracking-[.13em] text-[var(--subtle)]">{content.skills.additionalTitle}</h3><ul className="mt-3 flex flex-wrap gap-2">{additionalSkills.map((name) => <li key={name} className="rounded-full px-3 py-1.5 text-sm text-[var(--muted)]" style={{ backgroundColor: "var(--panel-muted)" }}>{name}</li>)}</ul></aside>
  </section>;
}

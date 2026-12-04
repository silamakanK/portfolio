import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { useTranslations } from "@/context/LocaleContext";
import PageMetadata from "@/components/PageMetadata";

const filterKeys = ["all", "react", "ruby-on-rails", "node.js", "java-angular", "php-symfony", "ai"];

export default function Projects() {
  const { content, locale } = useTranslations();
  const router = useRouter();
  const options = content.projectsPage.filters;
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    const tech = typeof router.query.tech === "string" ? router.query.tech : "";
    setActiveFilter(filterKeys.includes(tech) ? tech : "all");
  }, [router.query.tech]);

  const chooseFilter = (filterKey) => {
    setActiveFilter(filterKey);
    const tech = filterKey === "all" ? undefined : filterKey;
    router.push({ pathname: "/projects", query: tech ? { tech } : {} }, undefined, { shallow: true, scroll: false });
  };
  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter((project) => project.tags?.includes(activeFilter));
  const countFor = (filterKey) => filterKey === "all"
    ? projects.length
    : projects.filter((project) => project.tags?.includes(filterKey)).length;

  return (
    <>
      <PageMetadata {...content.metadata.projects} path="/projects" locale={locale} />
      <section className="min-w-0 space-y-9">
        <header className="min-w-0 space-y-4">
          <p className="text-xs font-semibold tracking-[.13em] text-[var(--subtle)]">{content.projectsPage.eyebrow}</p>
          <h1 className="font-display text-[38px] font-bold sm:text-[64px]">{content.projectsPage.headline}</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[var(--muted)]">{content.projectsPage.description}</p>
        </header>
        <div className="flex flex-wrap gap-2" role="group" aria-label={locale === "fr" ? "Filtrer par technologie" : "Filter by technology"}>
          {options.map((filter, optionIndex) => {
            const filterKey = filterKeys[optionIndex];
            const active = filterKey === activeFilter;
            return <button key={filter} type="button" aria-pressed={active} onClick={() => chooseFilter(filterKey)} className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-semibold transition ${active ? "border-[#111318] bg-[#111318] text-white" : "bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--foreground)]"}`} style={!active ? { borderColor: "var(--border)" } : undefined}>
              {filter}<span className={active ? "text-white/65" : "text-[var(--subtle)]"}>{countFor(filterKey)}</span>
            </button>;
          })}
        </div>
        {filteredProjects.length ? <div className="grid min-w-0 grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-5 sm:gap-6">
          {filteredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} headingLevel={2} />)}
        </div> : <p className="rounded-2xl border bg-[var(--surface)] p-6 text-[var(--muted)]" style={{ borderColor: "var(--border)" }}>{content.projectsPage.empty}</p>}
      </section>
    </>
  );
}

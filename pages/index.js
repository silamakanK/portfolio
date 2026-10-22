import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import SkillsGrid from "@/components/SkillsGrid";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { useTranslations } from "@/context/LocaleContext";
import PageMetadata from "@/components/PageMetadata";

export default function Home() {
  const { content, locale } = useTranslations();
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <PageMetadata {...content.metadata.home} path="/" locale={locale} />
    <div className="space-y-16 sm:space-y-20">
      <HeroSection />

      <section id="projects" className="scroll-mt-28 space-y-6 sm:space-y-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--foreground)]">
              {content.home.projects.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {content.home.projects.description}
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
            style={{ borderColor: "var(--border)" }}
          >
            {content.home.projects.cta}
          </Link>
        </div>
        <div className="grid min-w-0 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>

      <section id="experience-preview" className="scroll-mt-28 space-y-6 sm:space-y-8">
        <header>
          <h2 className="text-2xl font-semibold text-[var(--foreground)]">
            {content.home.experiences.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            {content.home.experiences.intro}
          </p>
        </header>
        <div className="grid gap-4 lg:grid-cols-3">
          {profile.experiences.map(({ role, type, company, period, summary, technologies }) => (
            <article
              key={company}
              className="min-w-0 rounded-3xl border p-5 sm:p-6"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
            >
              <h3 className="text-lg font-semibold text-[var(--foreground)]">{company}</h3>
              <p className="mt-1 text-sm font-medium text-[var(--muted)]">
                {role[locale]} · {type[locale]}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {period[locale]}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                {summary[locale]}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
                <span className="font-semibold text-[var(--foreground)]">
                  {content.home.experiences.technologiesLabel}:
                </span>{" "}
                {technologies[locale].join(", ")}
              </p>
            </article>
          ))}
        </div>
        <Link
          href="/about#experience"
          className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
          style={{ borderColor: "var(--border)" }}
        >
          {content.home.experiences.cta}
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <SkillsGrid />

      <section
        className="rounded-3xl border p-6 sm:p-8 lg:p-10"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold text-[var(--foreground)]">
              {content.home.contact.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {content.home.contact.description}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-[var(--accent)]/30 sm:w-auto"
          >
            {content.home.contact.cta}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
    </>
  );
}

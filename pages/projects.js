import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { useTranslations } from "@/context/LocaleContext";
import PageMetadata from "@/components/PageMetadata";

export default function Projects() {
  const { content, locale } = useTranslations();

  return (
    <>
      <PageMetadata {...content.metadata.projects} path="/projects" locale={locale} />
      <section className="min-w-0 space-y-10">
        <header className="min-w-0 space-y-4">
          <h1 className="text-4xl font-semibold text-[var(--foreground)]">
            {content.projectsPage.title}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[var(--muted)]">
            {content.projectsPage.description}
          </p>
        </header>
        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} headingLevel={2} />
          ))}
        </div>
      </section>
    </>
  );
}

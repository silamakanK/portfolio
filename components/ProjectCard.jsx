import PropTypes from "prop-types";
import Link from "next/link";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { useTranslations } from "@/context/LocaleContext";
import ProjectThumb from "@/components/ProjectThumb";

export default function ProjectCard({ project, index = 0, headingLevel = 3 }) {
  const { locale, content } = useTranslations();
  const title = project.title;
  const description = project.description?.[locale] ?? project.description?.fr ?? "";
  const Heading = `h${headingLevel}`;
  const colorStyle = { color: project.color || "var(--accent)" };

  return <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border bg-[var(--surface)]" style={{ borderColor: "var(--border)" }}>
    <Link href={`/projects/${project.slug}`} aria-label={`${content.projectDetail.details} : ${title}`} className="relative block focus-visible:outline-offset-[-3px]">
      <ProjectThumb project={project} className="h-[190px]" />
      {project.status === "production" && <span className="absolute right-4 top-4 z-10 rounded-full px-3 py-1.5 text-xs font-semibold" style={{ color: "var(--success)", backgroundColor: "var(--success-bg)" }}>{locale === "fr" ? "En production" : "In production"}</span>}
    </Link>
    <div className="flex flex-1 flex-col p-5">
      <p className="text-xs font-semibold uppercase tracking-[.13em] text-[var(--subtle)]">{project.context?.[locale] ?? project.context?.fr ?? ""}</p>
      <Heading className="mt-2 text-2xl font-semibold"><Link href={`/projects/${project.slug}`} className="hover:underline">{title}</Link></Heading>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[var(--muted)]">{description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">{project.stack.slice(0, 4).map((tag) => <li key={tag} className="rounded-full px-3 py-1 text-xs text-[var(--muted)]" style={{ backgroundColor: "var(--panel-muted)" }}>{tag}</li>)}</ul>
      <div className="mt-5 flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 text-sm font-semibold" style={{ borderColor: "var(--border)" }}>
        <Link href={`/projects/${project.slug}`} style={colorStyle}>{content.projectDetail.details} →</Link>
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${title} — GitHub`} className="inline-flex min-h-11 items-center gap-1 text-[var(--subtle)] hover:text-[var(--foreground)]"><FiGithub aria-hidden="true" size={18} /><span>Code</span></a>}
        {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1" style={colorStyle}>{project.demoLabel?.[locale] ?? content.projectCard.viewSite}<FiArrowUpRight aria-hidden="true" size={15} /></a>}
      </div>
    </div>
  </article>;
}

ProjectCard.propTypes = { project: PropTypes.object.isRequired, index: PropTypes.number, headingLevel: PropTypes.oneOf([2, 3]) };

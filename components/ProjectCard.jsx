import PropTypes from "prop-types";
import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { useTranslations } from "@/context/LocaleContext";

const gradients = [
  "from-blue-950/70 via-slate-900 to-sky-950/70",
  "from-emerald-950/70 via-slate-900 to-lime-950/60",
  "from-sky-950/70 via-slate-900 to-cyan-950/60",
  "from-rose-950/70 via-slate-900 to-orange-950/60",
];

export default function ProjectCard({ project, index, headingLevel = 3 }) {
  const { locale, content } = useTranslations();
  const { title, slug, context, stack, description, github, demo, demoLabel, image, imageAlt } = project;
  const gradient = gradients[index % gradients.length];
  const copy = content.projectCard;
  const Heading = `h${headingLevel}`;

  return (
    <article
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border transition hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-2xl hover:shadow-[var(--accent)]/15"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
    >
      {image ? (
        <Image
          src={image}
          alt={imageAlt?.[locale] ?? imageAlt?.fr ?? title}
          width={1600}
          height={900}
          className="aspect-video w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div
          role="img"
          aria-label={`${copy.previewUnavailable} : ${title}`}
          className={`relative flex aspect-video items-end overflow-hidden bg-gradient-to-br ${gradient} p-5 sm:p-6`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_55%)]" />
          <span className="relative text-sm font-medium text-white/70">
            {copy.previewUnavailable}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {context && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {context[locale] ?? context.fr}
          </p>
        )}
        <Heading className="text-xl font-semibold text-[var(--foreground)]">{title}</Heading>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">
          {description[locale] ?? description.fr}
        </p>
        <div className="mt-4 flex flex-wrap gap-2" aria-label={content.projectDetail.technologies}>
          {stack.map((tech) => (
            <span
              key={tech}
              className="max-w-full break-words rounded-full border px-3 py-1 text-xs font-medium text-[var(--muted)]"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--panel-muted)" }}
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-4" style={{ borderColor: "var(--border)" }}>
          <Link
            href={`/projects/${slug}`}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-[var(--accent)]/30"
          >
            {copy.viewProject}
            <FiArrowUpRight aria-hidden="true" size={16} />
          </Link>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--panel-muted)" }}
          >
            <FiGithub aria-hidden="true" size={17} />
            {copy.source}
          </a>
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--panel-muted)" }}
            >
              {demoLabel?.[locale] ?? copy.viewSite}
              <FiArrowUpRight aria-hidden="true" size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    slug: PropTypes.string.isRequired,
    context: PropTypes.shape({ fr: PropTypes.string.isRequired, en: PropTypes.string.isRequired }),
    stack: PropTypes.arrayOf(PropTypes.string).isRequired,
    description: PropTypes.shape({
      fr: PropTypes.string.isRequired,
      en: PropTypes.string.isRequired,
    }).isRequired,
    github: PropTypes.string.isRequired,
    demo: PropTypes.string,
    demoLabel: PropTypes.shape({ fr: PropTypes.string, en: PropTypes.string }),
    image: PropTypes.string,
    imageAlt: PropTypes.shape({ fr: PropTypes.string, en: PropTypes.string }),
  }).isRequired,
  index: PropTypes.number.isRequired,
  headingLevel: PropTypes.oneOf([2, 3]),
};

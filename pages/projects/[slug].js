import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import { useTranslations } from "@/context/LocaleContext";
import { projects } from "@/data/projects";
import PageMetadata from "@/components/PageMetadata";

function DetailSection({ title, children }) {
  return (
    <section className="space-y-3 border-t pt-6 sm:pt-8" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-xl font-semibold text-[var(--foreground)]">{title}</h2>
      {children}
    </section>
  );
}

export default function ProjectDetails({ slug }) {
  const { locale, content } = useTranslations();
  const project = projects.find((entry) => entry.slug === slug);
  const copy = content.projectDetail;

  if (!project) return null;

  const localized = (value) => value?.[locale] ?? value?.fr;
  const details = project.details;

  return (
    <>
      <PageMetadata
        title={`${project.title} — ${content.metadata.projectDetailSuffix}`}
        description={localized(project.description)}
        path={`/projects/${project.slug}`}
        locale={locale}
      />
      <article className="mx-auto max-w-4xl space-y-8">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
          style={{ borderColor: "var(--border)" }}
        >
          <FiArrowLeft aria-hidden="true" />
          {copy.back}
        </Link>

        <header className="space-y-4">
          {project.context && (
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {copy.context} · {localized(project.context)}
            </p>
          )}
          <h1 className="text-4xl font-semibold text-[var(--foreground)] sm:text-5xl">{project.title}</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[var(--muted)]">
            {localized(project.description)}
          </p>
        </header>

        {details?.need && (
          <DetailSection title={copy.need}>
            <p className="leading-relaxed text-[var(--muted)]">{localized(details.need)}</p>
          </DetailSection>
        )}

        {details?.status && (
          <DetailSection title={copy.status}>
            <p className="leading-relaxed text-[var(--muted)]">{localized(details.status)}</p>
          </DetailSection>
        )}

        {details?.features && (
          <DetailSection title={copy.features}>
            <ul className="list-disc space-y-2 pl-5 leading-relaxed text-[var(--muted)]">
              {localized(details.features).map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </DetailSection>
        )}

        {details?.contribution && (
          <DetailSection title={copy.contribution}>
            <p className="leading-relaxed text-[var(--muted)]">{localized(details.contribution)}</p>
          </DetailSection>
        )}

        {details?.architecture && (
          <DetailSection title={copy.architecture}>
            <ol className="space-y-2">
              {localized(details.architecture).map((layer, index) => (
                <li
                  key={layer}
                  className="flex items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed text-[var(--muted)]"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  {layer}
                </li>
              ))}
            </ol>
          </DetailSection>
        )}

        <DetailSection title={copy.technologies}>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="rounded-full border px-3 py-2 text-sm font-medium text-[var(--muted)]"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
              >
                {technology}
              </li>
            ))}
          </ul>
        </DetailSection>

        <DetailSection title={copy.screenshots}>
          {project.image ? (
            <figure className="space-y-3">
              <Image
                src={project.image}
                alt={localized(project.imageAlt) ?? project.title}
                width={1600}
                height={900}
                className="aspect-video w-full rounded-3xl border object-cover"
                style={{ borderColor: "var(--border)" }}
              />
              <figcaption className="text-sm text-[var(--muted)]">
                {localized(project.imageCaption) ?? copy.screenshotCaption}
              </figcaption>
            </figure>
          ) : (
            <p className="text-sm leading-relaxed text-[var(--muted)]">{copy.noScreenshot}</p>
          )}
        </DetailSection>

        {details?.testing && (
          <DetailSection title={copy.testing}>
            <p className="leading-relaxed text-[var(--muted)]">{localized(details.testing)}</p>
          </DetailSection>
        )}

        {details?.deployment && (
          <DetailSection title={copy.deployment}>
            <p className="leading-relaxed text-[var(--muted)]">{localized(details.deployment)}</p>
          </DetailSection>
        )}

        <nav aria-label={project.title} className="flex flex-wrap items-center gap-3 border-t pt-6" style={{ borderColor: "var(--border)" }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
          >
            <FiGithub aria-hidden="true" size={17} />
            {copy.source}
            <FiExternalLink aria-hidden="true" size={14} />
          </a>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-[var(--accent)]/30"
            >
              {project.demoLabel?.[locale] ?? copy.demo}
              <FiExternalLink aria-hidden="true" size={15} />
            </a>
          ) : (
            <p className="basis-full text-sm text-[var(--muted)]">{copy.noDemo}</p>
          )}
        </nav>
      </article>
    </>
  );
}

export function getStaticPaths() {
  return {
    paths: projects.map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}

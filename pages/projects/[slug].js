import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiGithub } from "react-icons/fi";
import { useTranslations } from "@/context/LocaleContext";
import { projects } from "@/data/projects";
import PageMetadata from "@/components/PageMetadata";

function ScreenshotFrame({ project, label, src, className = "", useProjectImage = true }) {
  const { locale } = useTranslations();
  const image = src || (useProjectImage ? project.image : null);
  return <div className={`relative flex min-h-40 items-center justify-center overflow-hidden rounded-[18px] border bg-white/55 ${className}`} style={{ borderColor: `${project.color}24` }}>
    {image ? <Image src={image} alt={`Capture d’écran de ${project.title} — ${label}`} fill sizes="(max-width: 800px) 100vw, 65vw" className="object-cover" /> : <div className="px-5 text-center text-sm text-[var(--subtle)]"><span className="block font-semibold">{locale === "fr" ? "Capture à fournir" : "Screenshot needed"}</span><span className="mt-1 block">{label}</span></div>}
  </div>;
}

function MetricGrid({ metrics, color }) {
  const { locale } = useTranslations();
  return <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(({ value, label }) => <div key={`${value}-${label.fr}`} className="rounded-[18px] border bg-[var(--surface)] p-5" style={{ borderColor: "var(--border)" }}><dt className="font-display text-3xl font-bold" style={{ color }}>{value}</dt><dd className="mt-1 text-sm text-[var(--subtle)]">{label[locale]}</dd></div>)}</dl>;
}

function SectionTitle({ children }) { return <h2 className="mb-4 font-display text-2xl font-bold sm:text-3xl">{children}</h2>; }

export default function ProjectDetails({ slug }) {
  const { locale, content } = useTranslations();
  const copy = content.projectDetail;
  const index = projects.findIndex((entry) => entry.slug === slug);
  const project = projects[index];
  if (!project) return null;
  const localized = (value) => value?.[locale] ?? value?.fr;
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const fallbackMetrics = project.metrics || [];
  const deliveredFeatures = project.deliverables || (project.details?.features
    ? localized(project.details.features).map((text) => ({ title: { fr: text, en: text }, description: { fr: "", en: "" } }))
    : []);

  return <>
    <PageMetadata title={`${project.title} — ${content.metadata.projectDetailSuffix}`} description={localized(project.summary || project.description)} path={`/projects/${project.slug}`} locale={locale} image={project.ogImage || project.image || undefined} imageAlt={`Aperçu du projet ${project.title}`} />
    <article className="space-y-12">
      <nav aria-label={locale === "fr" ? "Fil d’Ariane" : "Breadcrumb"} className="flex flex-wrap items-center gap-2 text-sm text-[var(--subtle)]">
        <Link href="/" className="hover:text-[var(--foreground)]">{copy.home}</Link><span aria-hidden="true">/</span><Link href="/projects" className="hover:text-[var(--foreground)]">{copy.allProjects}</Link><span aria-hidden="true">/</span><span className="font-semibold text-[var(--foreground)]">{project.title}</span>
      </nav>

      <header className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <div className="mb-5 flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-[var(--panel-muted)] px-3 py-1.5">{localized(project.context) || "[À COMPLÉTER]"}</span>
            {project.status === "production" && <span className="rounded-full px-3 py-1.5" style={{ color: "var(--success)", backgroundColor: "var(--success-bg)" }}>{locale === "fr" ? "En production" : "In production"}</span>}
            {project.role && <span className="rounded-full bg-[var(--panel-muted)] px-3 py-1.5">{locale === "fr" ? "Solo · du cahier des charges à la prod" : "Solo · from brief to production"}</span>}
          </div>
          <h1 className="max-w-5xl font-display text-[38px] font-bold leading-[1.05] sm:text-5xl lg:text-[60px]">{localized(project.headline) || project.title}</h1>
          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-[var(--muted)]">{localized(project.summary || project.description)}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:max-w-[350px] lg:flex-col">
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold text-white" style={{ backgroundColor: project.color }}>{locale === "fr" ? "Voir la démo" : "View demo"}<FiExternalLink aria-hidden="true" /></a>}
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-5 font-semibold" style={{ borderColor: "var(--foreground)" }}><FiGithub aria-hidden="true" />{locale === "fr" ? "Code source" : "Source code"}</a>}
          {project.wakeNote && <p className="text-xs leading-relaxed text-[var(--subtle)]">{localized(project.wakeNote)}</p>}
        </div>
      </header>

      <section aria-label={locale === "fr" ? `Captures ${project.title}` : `${project.title} screenshots`} className="rounded-[26px] p-5 sm:p-8" style={{ backgroundColor: project.tint }}>
        {project.images?.length > 1 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {project.images.map((image) => <figure key={image.src} className="overflow-hidden rounded-[18px] border bg-white p-2 sm:p-3" style={{ borderColor: `${project.color}24` }}>
              <Image src={image.src} alt={image.label.fr} width={465} height={836} sizes="(max-width: 640px) 42vw, (max-width: 1024px) 40vw, 30vw" className="h-auto w-full rounded-xl object-contain" />
              <figcaption className="px-1 pb-1 pt-3 text-xs font-medium leading-relaxed text-[var(--muted)] sm:text-sm">{image.label[locale]}</figcaption>
            </figure>)}
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-[1.6fr_.6fr]">
            <ScreenshotFrame project={project} src={project.images?.[0]?.src} label={project.images?.[0]?.label?.[locale] || (locale === "fr" ? "Aperçu principal" : "Main view")} className="min-h-[260px] sm:min-h-[420px]" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[1, 2].map((imageIndex) => <ScreenshotFrame key={imageIndex} project={project} src={project.images?.[imageIndex]?.src} useProjectImage={false} label={project.images?.[imageIndex]?.label?.[locale] || (locale === "fr" ? `Vue ${imageIndex}` : `View ${imageIndex}`)} className="min-h-[150px] sm:min-h-[200px]" />)}
            </div>
          </div>
        )}
      </section>

      {fallbackMetrics.length > 0 && <MetricGrid metrics={fallbackMetrics} color={project.color} />}

      <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
        <aside className="space-y-8">
          <section><p className="mb-2 text-xs font-semibold uppercase tracking-[.13em] text-[var(--subtle)]">{copy.roleLabel}</p><p className="leading-relaxed text-[var(--muted)]">{localized(project.role)}</p><p className="mt-2 text-sm text-[var(--subtle)]">{locale === "fr" ? "Durée du projet" : "Project duration"} : {localized(project.duration)}</p></section>
          {project.stackFull && <section><p className="mb-3 text-xs font-semibold uppercase tracking-[.13em] text-[var(--subtle)]">{copy.stackCategories}</p><div className="space-y-4">{Object.entries(project.stackFull[locale] || project.stackFull.fr).map(([category, items]) => <div key={category}><h3 className="mb-2 text-sm font-semibold">{category}</h3><ul className="flex flex-wrap gap-2">{items.map((item) => <li key={item} className="rounded-full bg-[var(--panel-muted)] px-3 py-1.5 text-xs text-[var(--muted)]">{item}</li>)}</ul></div>)}</div></section>}
          {!project.stackFull && <section><p className="mb-3 text-xs font-semibold uppercase tracking-[.13em] text-[var(--subtle)]">{copy.technologies}</p><ul className="flex flex-wrap gap-2">{project.stack.map((item) => <li key={item} className="rounded-full bg-[var(--panel-muted)] px-3 py-1.5 text-xs text-[var(--muted)]">{item}</li>)}</ul></section>}
        </aside>

        <div className="space-y-10">
          <section><SectionTitle>{copy.problem}</SectionTitle><p className="leading-relaxed text-[var(--muted)]">{localized(project.problem)}</p></section>
          <section><SectionTitle>{copy.goal}</SectionTitle><p className="leading-relaxed text-[var(--muted)]">{localized(project.goal)}</p></section>
          {deliveredFeatures.length > 0 && <section><SectionTitle>{copy.delivered}</SectionTitle><div className="grid gap-3 sm:grid-cols-2">{deliveredFeatures.slice(0, 4).map((feature, featureIndex) => <article key={featureIndex} className="rounded-[18px] border bg-[var(--surface)] p-5" style={{ borderColor: "var(--border)" }}><h3 className="font-semibold">{localized(feature.title)}</h3>{localized(feature.description) && <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{localized(feature.description)}</p>}</article>)}</div></section>}
          {project.challenges && <section><SectionTitle>{copy.challenges}</SectionTitle><ol className="space-y-3">{project.challenges.map((challenge, challengeIndex) => <li key={challengeIndex} className="flex gap-4 rounded-[18px] border bg-[var(--surface)] p-5" style={{ borderColor: "var(--border)" }}><span className="font-display text-xl font-bold" style={{ color: project.color }}>{String(challengeIndex + 1).padStart(2, "0")}</span><div><h3 className="font-semibold">{localized(challenge.title)}</h3><p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{localized(challenge.description)}</p></div></li>)}</ol></section>}
          {!project.challenges && <p className="text-sm text-[var(--subtle)]">{locale === "fr" ? "Rôle détaillé et défis techniques : [À COMPLÉTER]." : "Detailed role and technical challenges: [TO COMPLETE]."}</p>}
        </div>
      </div>

      <nav aria-label={locale === "fr" ? "Navigation entre projets" : "Project navigation"} className="grid gap-3 border-t pt-6 sm:grid-cols-2" style={{ borderColor: "var(--border)" }}>
        {[previous, next].map((entry, entryIndex) => <Link key={entry.slug} href={`/projects/${entry.slug}`} className={`flex min-h-28 items-center justify-between rounded-[20px] border p-5 ${entryIndex === 1 ? "bg-[#111318] text-white" : "bg-[var(--surface)]"}`} style={entryIndex === 0 ? { borderColor: "var(--border)" } : { borderColor: "#111318" }}>
          <span>{entryIndex === 0 && <span className="mb-2 flex items-center gap-2 text-sm text-[var(--subtle)]"><FiArrowLeft aria-hidden="true" />{copy.previous}</span>}<strong className="font-display text-xl">{entry.title}</strong>{entryIndex === 1 && <span className="mt-2 flex items-center gap-2 text-sm text-white/65">{copy.next}<FiArrowRight aria-hidden="true" /></span>}</span>
        </Link>)}
      </nav>
    </article>
  </>;
}

export function getStaticPaths() { return { paths: projects.map(({ slug }) => ({ params: { slug } })), fallback: false }; }
export function getStaticProps({ params }) { return { props: { slug: params.slug } }; }

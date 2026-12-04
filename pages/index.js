import Link from "next/link";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import HeroSection from "@/components/HeroSection";
import SkillsGrid from "@/components/SkillsGrid";
import ProjectCard from "@/components/ProjectCard";
import FeaturedProject from "@/components/FeaturedProject";
import ProjectThumb from "@/components/ProjectThumb";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { useTranslations } from "@/context/LocaleContext";
import PageMetadata from "@/components/PageMetadata";

const trustedBy = ["Wave Transport", "Akilee", "Soelog", "HeberSenegal", "EEMI Paris"];

export default function Home() {
  const { content, locale } = useTranslations();
  const copy = content.hero;
  const featuredProject = projects.find(({ slug }) => slug === "sogo");
  const otherProjects = ["streemi", "bereta", "mobili"].map((slug) => projects.find((project) => project.slug === slug));

  return <>
    <PageMetadata {...content.metadata.home} path="/" locale={locale} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Silamakan KAMISSOKO",
      jobTitle: "Full Stack Developer",
      email: `mailto:${profile.contact.email}`,
      sameAs: ["https://linkedin.com/in/silamakan-kamissoko", "https://github.com/silamakanK"],
    }).replace(/</g, "\\u003c") }} />
    <div className="space-y-20 sm:space-y-24">
      <HeroSection />

      <section aria-label={copy.trust} className="flex flex-col gap-5 rounded-[20px] border bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7" style={{ borderColor: "var(--border)" }}>
        <p className="text-xs font-semibold uppercase tracking-[.12em] text-[var(--subtle)]">{copy.trust}</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3">{trustedBy.map((name) => <li key={name} className="font-display text-sm font-semibold text-[var(--muted)]">{name}</li>)}</ul>
      </section>

      <section id="projects" className="scroll-mt-28 space-y-7">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-semibold uppercase tracking-[.13em] text-[var(--subtle)]">{content.projectsPage.eyebrow}</p><h2 className="mt-2 font-display text-[28px] font-bold sm:text-[44px]">{copy.projectsHeading}</h2></div>
          <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--accent)]">{copy.allProjects}<FiArrowRight aria-hidden="true" /></Link>
        </header>
        {featuredProject && <FeaturedProject project={featuredProject} />}
        <div className="grid gap-3 md:hidden">{otherProjects.map((project) => project && <Link key={project.slug} href={`/projects/${project.slug}`} className="flex min-h-[112px] items-center gap-4 rounded-[20px] border bg-[var(--surface)] p-4" style={{ borderColor: "var(--border)" }}>
          <ProjectThumb project={project} className="h-20 w-20 shrink-0 rounded-xl" />
          <span className="min-w-0 flex-1"><strong className="block text-lg">{project.title}</strong><span className="mt-1 block text-sm leading-snug text-[var(--subtle)]">{project.description[locale]}</span></span><FiArrowRight aria-hidden="true" className="shrink-0 text-[var(--subtle)]" />
        </Link>)}</div>
        <div className="hidden gap-5 md:grid md:grid-cols-3">{otherProjects.map((project, index) => project && <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </section>

      <section id="experience-preview" className="scroll-mt-28 grid gap-8 lg:grid-cols-[.65fr_1.35fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.13em] text-[var(--subtle)]">{content.about.experience.title}</p>
          <h2 className="mt-2 font-display text-[28px] font-bold leading-tight sm:text-[44px]">{copy.journeyHeading}</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-[var(--muted)]">{locale === "fr" ? "Du site client à l’API en production, au sein d’équipes et en autonomie." : "From customer-facing websites to production APIs, across teams and independently."}</p>
          <Link href="/about#experience" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--accent)]">{copy.journeyLink}<FiArrowRight aria-hidden="true" /></Link>
        </div>
        <ol className="divide-y border-y" style={{ borderColor: "var(--border)" }}>
          {profile.experiences.map((experience) => <li key={experience.company} className="grid gap-2 py-5 sm:grid-cols-[150px_1fr] sm:gap-5">
            <p className="text-sm text-[var(--subtle)]">{experience.period[locale]}</p>
            <div><p className="font-semibold">{experience.role[locale]} · {experience.company}{experience.company === "Wave Transport" && <span className="ml-2 rounded-full bg-[var(--panel-muted)] px-2 py-1 text-xs font-medium text-[var(--subtle)]">{experience.type[locale]}</span>}</p><p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{experience.summary[locale]}</p></div>
          </li>)}
        </ol>
      </section>

      <div id="skills" className="scroll-mt-28"><SkillsGrid /></div>

      <section id="contact" className="grid gap-8 rounded-[28px] bg-[#111318] p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div><h2 className="max-w-2xl font-display text-3xl font-bold sm:text-4xl">{copy.contactHeading}</h2><p className="mt-4 max-w-3xl leading-relaxed text-white/75">{copy.contactText}</p></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[310px]">
          <a href={`mailto:${profile.contact.email}`} className="col-span-full inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 font-semibold text-[#111318]"><FiMail aria-hidden="true" />{locale === "fr" ? "M’écrire un e-mail" : "Send me an email"}</a>
          <a href="https://linkedin.com/in/silamakan-kamissoko" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 font-semibold hover:bg-white/10"><FiLinkedin aria-hidden="true" />LinkedIn</a>
          <a href="https://github.com/silamakanK" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 font-semibold hover:bg-white/10"><FiGithub aria-hidden="true" />GitHub</a>
        </div>
      </section>
    </div>
  </>;
}

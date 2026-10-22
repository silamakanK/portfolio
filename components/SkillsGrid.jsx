import PropTypes from "prop-types";
import Link from "next/link";
import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiSpring,
  SiRubyonrails,
  SiSymfony,
  SiLaravel,
  SiPhp,
  SiPostgresql,
  SiDocker,
  SiKubernetes,
  SiAnsible,
  SiRender,
  SiSentry,
  SiGit,
} from "react-icons/si";
import { FiSettings } from "react-icons/fi";
import { skills, additionalSkills } from "@/data/skills";
import { useTranslations } from "@/context/LocaleContext";

const iconMap = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  Angular: SiAngular,
  HTML5: SiHtml5,
  CSS3: SiCss3,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  "Java / Spring Boot": SiSpring,
  "Ruby on Rails": SiRubyonrails,
  Symfony: SiSymfony,
  Laravel: SiLaravel,
  PHP: SiPhp,
  PostgreSQL: SiPostgresql,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Ansible: SiAnsible,
  Render: SiRender,
  Sentry: SiSentry,
  Git: SiGit,
};

function SkillItem({ skill, locale }) {
  const Icon = iconMap[skill.icon] ?? FiSettings;

  return (
    <li className="min-w-0 py-2.5">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--panel-muted)] text-[var(--accent)]">
          <Icon aria-hidden="true" size={17} />
        </span>
        <span className="min-w-0 text-sm font-semibold text-[var(--foreground)]">
          {typeof skill.name === "string" ? skill.name : skill.name[locale]}
        </span>
      </div>
      <div className="ml-10 mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
        {skill.contexts.map(({ label, href }) => (
          <Link
            key={`${href}-${label[locale]}`}
            href={href}
            className="text-xs leading-relaxed text-[var(--accent)] underline-offset-2 hover:underline"
          >
            {label[locale]}
          </Link>
        ))}
      </div>
    </li>
  );
}

SkillItem.propTypes = {
  skill: PropTypes.shape({
    name: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({ fr: PropTypes.string.isRequired, en: PropTypes.string.isRequired }),
    ]).isRequired,
    icon: PropTypes.string,
    contexts: PropTypes.arrayOf(PropTypes.shape({
      label: PropTypes.shape({ fr: PropTypes.string.isRequired, en: PropTypes.string.isRequired }).isRequired,
      href: PropTypes.string.isRequired,
    })).isRequired,
  }).isRequired,
  locale: PropTypes.string.isRequired,
};

export default function SkillsGrid() {
  const { content, locale } = useTranslations();

  return (
    <section id="skills" className="min-w-0 space-y-6 sm:space-y-8">
      <header>
        <h2 className="text-2xl font-semibold text-[var(--foreground)]">
          {content.home.skills.title}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
          {content.home.skills.description}
        </p>
      </header>

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map(({ id, items }) => (
          <article
            key={id}
            className="min-w-0 rounded-3xl border p-4 sm:p-5"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              {content.skills.categories[id]}
            </h3>
            <ul className="mt-2 divide-y" style={{ borderColor: "var(--border)" }}>
              {items.map((skill) => (
                <SkillItem
                  key={typeof skill.name === "string" ? skill.name : skill.name[locale]}
                  skill={skill}
                  locale={locale}
                />
              ))}
            </ul>
          </article>
        ))}

        <aside
          className="min-w-0 rounded-3xl border p-4 sm:p-5"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
        >
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            {content.skills.additionalTitle}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
            {content.skills.additionalDescription}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {additionalSkills.map((name) => (
              <li
                key={name}
                className="rounded-full border px-3 py-1.5 text-xs font-medium text-[var(--foreground)]"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--panel-muted)" }}
              >
                {name}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

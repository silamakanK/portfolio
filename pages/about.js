import { profile } from "@/data/profile";
import { useTranslations } from "@/context/LocaleContext";
import PageMetadata from "@/components/PageMetadata";

export default function About() {
  const { content, locale } = useTranslations();
  const about = content.about;

  return (
    <>
      <PageMetadata {...content.metadata.about} path="/about" locale={locale} />
      <div className="min-w-0 space-y-16">
        <section className="grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0 space-y-6">
            <h1 className="text-4xl font-semibold text-[var(--foreground)]">{about.title}</h1>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-[var(--muted)]">
                {paragraph}
              </p>
            ))}
          </div>
          <aside
            className="min-w-0 rounded-3xl border p-6 text-sm text-[var(--muted)]"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
          >
            <h2 className="text-base font-semibold uppercase tracking-[0.3em] text-[var(--foreground)]">
              {about.contactCard.title}
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <span className="font-medium text-[var(--foreground)]">{about.contactCard.emailLabel}</span>
                <br />
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="hover:text-[var(--foreground)]"
                >
                  {profile.contact.email}
                </a>
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">{about.contactCard.phoneLabel}</span>
                <br />
                <a href={profile.contact.phoneHref} className="hover:text-[var(--foreground)]">
                  {profile.contact.phone}
                </a>
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">{about.contactCard.locationLabel}</span>
                <br />
                {profile.contact.location[locale]}
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">{about.contactCard.availabilityLabel}</span>
                <br />
                {profile.availability[locale]}
              </li>
            </ul>
          </aside>
        </section>

        <section id="experience" className="scroll-mt-28 space-y-8">
          <header>
            <h2 className="text-2xl font-semibold text-[var(--foreground)]">
              {about.experience.title}
            </h2>
          </header>
          <ol className="ml-2 space-y-6 border-l border-[var(--border)] pl-6 sm:ml-3 sm:pl-8">
            {profile.experiences.map((experience) => (
              <li key={experience.company} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-[var(--accent)] ring-4 ring-[var(--background)] sm:-left-[39px]"
                />
                <article
                  className="rounded-3xl border p-5 sm:p-7"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--foreground)]">
                        {experience.company}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {experience.role[locale]} · {experience.type[locale]}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-medium text-[var(--accent)]">
                      {experience.period[locale]}
                    </p>
                  </div>
                  <div className="mt-5">
                    <h4 className="text-sm font-semibold text-[var(--foreground)]">
                      {about.experience.technologies}
                    </h4>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {experience.technologies[locale].map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border px-3 py-1 text-xs text-[var(--muted)]"
                          style={{ borderColor: "var(--border)", backgroundColor: "var(--panel-muted)" }}
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5">
                    <h4 className="text-sm font-semibold text-[var(--foreground)]">
                      {about.experience.contributions}
                    </h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--muted)]">
                      {experience.contributions[locale].map((contribution) => (
                        <li key={contribution}>{contribution}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-8">
          <header>
            <h2 className="text-2xl font-semibold text-[var(--foreground)]">
              {about.education.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {about.education.description}
            </p>
          </header>
          <div className="space-y-6">
            {about.education.items.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border p-6"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--foreground)]">{item.title}</h3>
                    <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">
                      {item.school} · {item.period}
                    </p>
                  </div>
                </div>
                {item.bullets.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
                    {item.bullets.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-[var(--foreground)]">
            {about.languages.title}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {about.languages.items.map(({ name, level }) => (
              <li
                key={name}
                className="flex items-center justify-between gap-4 rounded-2xl border p-5"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
              >
                <span className="font-semibold text-[var(--foreground)]">{name}</span>
                <span className="text-sm text-[var(--muted)]">{level}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-[var(--foreground)]">{about.values.title}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {about.values.items.map(({ title, description }) => (
              <div
                key={title}
                className="rounded-3xl border p-6"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
              >
                <h3 className="text-lg font-semibold text-[var(--foreground)]">{title}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="rounded-3xl border p-8 text-center"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
        >
          <h2 className="text-2xl font-semibold text-[var(--foreground)]">{about.cv.title}</h2>
          <p className="mt-3 text-sm text-[var(--muted)]">{about.cv.description}</p>
          <a
            href="/cv.pdf"
            download="Silamakan-KAMISSOKO-CV.pdf"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-[var(--accent)]/30"
          >
            {about.cv.cta}
          </a>
          <p className="mt-3 text-xs text-[var(--muted)]">{about.cv.note}</p>
        </section>
      </div>
    </>
  );
}

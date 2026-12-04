import Link from "next/link";
import { useTranslations } from "@/context/LocaleContext";
import PageMetadata from "@/components/PageMetadata";

export default function NotFound() {
  const { content, locale } = useTranslations();
  const copy = content.metadata.notFound;

  return (
    <>
      <PageMetadata
        title={copy.title}
        description={copy.description}
        path="/"
        locale={locale}
        noindex
      />
      <section className="mx-auto max-w-2xl space-y-6 rounded-[26px] border bg-[var(--surface)] px-6 py-16 text-center sm:px-12" style={{ borderColor: "var(--border)" }}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">404</p>
        <h1 className="font-display text-4xl font-bold text-[var(--foreground)]">{copy.heading}</h1>
        <p className="text-[var(--muted)]">{copy.description}</p>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white"
        >
          {copy.backHome}
        </Link>
      </section>
    </>
  );
}

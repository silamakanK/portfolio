import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { useTranslations } from "@/context/LocaleContext";

export default function HeroSection() {
  const { content } = useTranslations();
  const { hero } = content;

  return (
    <section className="grid min-w-0 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div className="min-w-0 space-y-6 sm:space-y-8">
        <span
          className="animate-fade-up-1 block w-fit max-w-full whitespace-normal break-words rounded-full px-4 py-2 text-left text-xs font-medium uppercase leading-relaxed tracking-wider text-[var(--muted)]"
          style={{
            backgroundColor: "var(--panel-muted)",
            maxWidth: "100%",
            overflowWrap: "anywhere",
            whiteSpace: "normal",
          }}
        >
          {hero.badge}
        </span>
        <div className="animate-fade-up-2">
          <h1
            className="break-words font-semibold tracking-tight text-[var(--foreground)]"
            style={{ overflowWrap: "anywhere" }}
          >
            <span className="block text-3xl md:text-4xl">{hero.role}</span>
            <span className="mt-2 block text-4xl md:text-5xl">{hero.name}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {hero.description}
          </p>
        </div>

        <div className="animate-fade-up-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            href="/projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-[var(--accent)]/40 sm:w-auto"
          >
            {hero.ctaProjects}
            <FiArrowRight size={18} />
          </Link>
          <a
            href="/cv.pdf"
            download="Silamakan-KAMISSOKO-CV.pdf"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] sm:w-auto"
            style={{ borderColor: "var(--border)" }}
          >
            <FiDownload size={17} />
            {hero.ctaCv}
          </a>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] sm:w-auto"
            style={{ borderColor: "var(--border)" }}
          >
            {hero.ctaContact}
            <FiArrowRight size={18} />
          </Link>
        </div>

        <div className="animate-fade-up-4 flex flex-wrap gap-2 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[var(--muted)] sm:gap-3 sm:text-xs sm:tracking-widest">
          <span
            className="rounded-full border px-3 py-1"
            style={{ borderColor: "var(--border)" }}
          >
            {hero.locationTag}
          </span>
          <span
            className="rounded-full border px-3 py-1"
            style={{ borderColor: "var(--border)" }}
          >
            {hero.rhythmTag}
          </span>
          <span
            className="rounded-full border px-3 py-1"
            style={{ borderColor: "var(--border)" }}
          >
            {hero.availabilityTag}
          </span>
        </div>
      </div>

      <div className="animate-fade-up relative mx-auto h-64 w-64 overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[var(--accent)]/30 via-transparent to-purple-900/40 shadow-2xl sm:h-72 sm:w-72">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.2),transparent_60%),radial-gradient(circle_at_80%_0%,rgba(244,114,182,0.25),transparent_55%)]" />
        <Image
          src="/images/profile.jpg"
          alt="Silamakan KAMISSOKO"
          fill
          sizes="288px"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
          <p className="text-sm font-semibold text-white">{hero.portraitRole}</p>
          <p className="text-xs text-white/85">{hero.portraitDegree}</p>
        </div>
      </div>
    </section>
  );
}

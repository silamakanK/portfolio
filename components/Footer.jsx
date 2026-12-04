import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { useTranslations } from "@/context/LocaleContext";

export default function Footer() {
  const { content, locale } = useTranslations();

  const links = [
    {
      href: "https://github.com/silamakanK",
      label: content.contact.socials.github,
      icon: FiGithub,
    },
    {
      href: "https://linkedin.com/in/silamakan-kamissoko",
      label: content.contact.socials.linkedin,
      icon: FiLinkedin,
    },
    {
      href: "mailto:silamakankamissoko@gmail.com",
      label: content.contact.socials.email,
      icon: FiMail,
    },
  ];

  return (
    <footer
      className="border-t"
      style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="container-page flex flex-col gap-5 py-8 text-sm text-[var(--subtle)] md:flex-row md:items-center md:justify-between">
        <p>© 2026 Silamakan Kamissoko</p>
        <p>{locale === "fr" ? "Conçu et codé par moi · Next.js · Vercel" : "Designed and built by me · Next.js · Vercel"}</p>
        <div className="flex items-center gap-3">
          {links.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border transition hover:border-[var(--accent)] hover:text-[var(--foreground)]"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--panel-muted)" }}
            >
              <Icon aria-hidden="true" size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

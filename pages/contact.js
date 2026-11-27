import { useRef, useState } from "react";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiSmartphone,
  FiMessageCircle,
  FiMapPin,
} from "react-icons/fi";
import { profile } from "@/data/profile";
import { useTranslations } from "@/context/LocaleContext";
import PageMetadata from "@/components/PageMetadata";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const submitting = useRef(false);
  const { content, locale } = useTranslations();
  const contact = content.contact;

  const directContactItems = [
    {
      label: contact.socials.email,
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: FiMail,
    },
    {
      label: contact.socials.phone,
      value: profile.contact.phone,
      href: profile.contact.phoneHref,
      icon: FiSmartphone,
    },
    {
      label: contact.socials.whatsapp,
      value: profile.contact.phone,
      href: profile.contact.whatsappHref,
      icon: FiMessageCircle,
      isExternal: true,
    },
  ];

  const socialItems = [
    {
      label: contact.socials.github,
      href: "https://github.com/silamakanK",
      icon: FiGithub,
      isExternal: true,
    },
    {
      label: contact.socials.linkedin,
      href: "https://linkedin.com/in/silamakan-kamissoko",
      icon: FiLinkedin,
      isExternal: true,
    },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status !== "sending") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) throw new Error("Send failed");

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  return (
    <>
      <PageMetadata {...content.metadata.contact} path="/contact" locale={locale} />
      <section className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold text-[var(--foreground)]">{contact.title}</h1>
          <p className="text-lg leading-relaxed text-[var(--muted)]">{contact.intro}</p>
          <form
            onSubmit={handleSubmit}
            aria-busy={status === "sending"}
            className="space-y-5 rounded-3xl border p-6"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
          >
            <div>
              <label
                htmlFor="name"
                className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]"
              >
                {contact.form.nameLabel}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                maxLength={120}
                autoComplete="name"
                placeholder={contact.form.namePlaceholder}
                value={form.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]"
              >
                {contact.form.emailLabel}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder={contact.form.emailPlaceholder}
                value={form.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]"
              >
                {contact.form.messageLabel}
              </label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={5000}
                rows={6}
                placeholder={contact.form.messagePlaceholder}
                value={form.message}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-[var(--accent)]/40 disabled:cursor-not-allowed disabled:opacity-80"
            >
              {status === "sending" ? contact.form.sending : contact.form.submit}
            </button>
            <p
              role={status === "error" ? "alert" : "status"}
              aria-live={status === "error" ? "assertive" : "polite"}
              aria-atomic="true"
              className={`text-sm ${status === "sent" ? "text-[var(--success)]" : status === "error" ? "text-[var(--error)]" : "sr-only"}`}
            >
              {status === "sending"
                ? contact.form.sending
                : status === "sent"
                  ? contact.form.feedback
                  : status === "error"
                    ? contact.form.error
                    : ""}
            </p>
          </form>
        </div>
        <aside
          className="space-y-6 rounded-3xl border p-6"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
        >
          <h2 className="text-base font-semibold uppercase tracking-[0.3em] text-[var(--foreground)]">
            {contact.asideTitle}
          </h2>
          <p className="text-sm text-[var(--muted)]">{contact.asideDescription}</p>
          <address className="not-italic">
            <ul className="grid gap-3">
              {directContactItems.map(({ label, value, href, icon: Icon, isExternal }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="flex min-w-0 items-center gap-3 rounded-2xl border px-4 py-3 text-sm text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--panel-muted)" }}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[var(--accent)]">
                      <Icon aria-hidden="true" size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs">{label}</span>
                      <span className="block break-all font-medium text-[var(--foreground)]">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm text-[var(--muted)]" style={{ borderColor: "var(--border)", backgroundColor: "var(--panel-muted)" }}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[var(--accent)]">
                  <FiMapPin aria-hidden="true" size={18} />
                </span>
                <span>
                  <span className="block text-xs">{contact.socials.location}</span>
                  <span className="font-medium text-[var(--foreground)]">{profile.contact.location[locale]}</span>
                </span>
              </li>
            </ul>
          </address>
          <div className="grid gap-3 sm:grid-cols-2">
            {socialItems.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-3 rounded-2xl border px-4 py-3 text-sm text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--panel-muted)" }}
              >
                <Icon aria-hidden="true" size={18} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}

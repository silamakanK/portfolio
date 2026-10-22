import Head from "next/head";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-silamakan.vercel.app";

function getSiteOrigin() {
  try {
    const value = configuredSiteUrl.startsWith("http")
      ? configuredSiteUrl
      : `https://${configuredSiteUrl}`;
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export default function PageMetadata({ title, description, path, locale, noindex = false }) {
  const siteOrigin = getSiteOrigin();
  const canonical = siteOrigin && !noindex
    ? new URL(path, `${siteOrigin}/`).toString()
    : undefined;
  const image = siteOrigin ? `${siteOrigin}/images/og-portfolio-${locale}.jpg` : undefined;
  const ogLocale = locale === "en" ? "en_GB" : "fr_FR";
  const imageAlt = locale === "en"
    ? "Portrait of Silamakan KAMISSOKO, Full-Stack Developer"
    : "Portrait de Silamakan KAMISSOKO, Développeur Full Stack";

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={ogLocale} />
      <meta property="og:site_name" content="Silamakan KAMISSOKO — Full Stack" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {canonical && <meta property="og:url" content={canonical} />}
      {image && <meta property="og:image" content={image} />}
      {image && <meta property="og:image:type" content="image/jpeg" />}
      {image && <meta property="og:image:width" content="1200" />}
      {image && <meta property="og:image:height" content="630" />}
      {image && <meta property="og:image:alt" content={imageAlt} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}
      {image && <meta name="twitter:image:alt" content={imageAlt} />}
    </Head>
  );
}


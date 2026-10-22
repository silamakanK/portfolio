import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="fr" data-theme="light">
      <Head>
        <meta name="theme-color" content="#f7f9fc" />
      </Head>
      <body className="antialiased bg-[var(--background)] text-[var(--foreground)]">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

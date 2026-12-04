import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@/styles/globals.css";
import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/context/ThemeContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { useTranslations } from "@/context/LocaleContext";
import VercelAnalytics from "@/components/VercelAnalytics";

function SkipLink() {
  const { content } = useTranslations();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--surface)] focus:px-4 focus:py-3 focus:text-[var(--foreground)]"
    >
      {content.nav.skipToContent}
    </a>
  );
}

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <LocaleProvider>
        <ThemeProvider>
          <div
            className="bg-[var(--background)] text-[var(--foreground)]"
          >
            <SkipLink />
            <Navbar />
            <main id="main-content" tabIndex={-1} className="container-page min-h-screen pb-16 pt-28 font-sans">
              <Component {...pageProps} />
            </main>
            <Footer />
          </div>
          <VercelAnalytics />
        </ThemeProvider>
      </LocaleProvider>
    </>
  );
}

import "@/styles/globals.css";
import Head from "next/head";
import { Inter, Fira_Code } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/context/ThemeContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { useTranslations } from "@/context/LocaleContext";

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

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <LocaleProvider>
        <ThemeProvider>
          <div
            className={`${inter.variable} ${firaCode.variable} bg-[var(--background)] text-[var(--foreground)]`}
          >
            <SkipLink />
            <Navbar />
            <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen w-full max-w-6xl px-4 pb-16 pt-28 font-sans md:px-8">
              <Component {...pageProps} />
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </LocaleProvider>
    </>
  );
}
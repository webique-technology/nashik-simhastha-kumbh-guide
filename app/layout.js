import "./globals.css";
import "./theme-v2.css";
import "./services.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import JsonLd from "@/components/JsonLd";
import { LanguageProvider } from "@/components/LanguageContext";
import { getSite } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { LOCALE_META } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const t = createTranslator(dict);
  const site = getSite(locale);
  const meta = LOCALE_META[locale] || LOCALE_META.en;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: t("meta.defaultTitle", { siteName: site.name, year: site.year }),
      template: `%s | ${site.shortName}`,
    },
    description: site.description,
    applicationName: site.name,
    keywords: dict.meta?.keywords || [
      "Nashik Kumbh Mela 2027",
      "Simhastha Kumbh Nashik",
      "Amrit Snan dates 2027",
      "Trimbakeshwar",
      "Ramkund",
      "Nashik hotels",
      "pandit in Nashik",
      "Godavari ghats",
    ],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: meta.ogLocale,
      url: site.url,
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
    verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION }
      : undefined,
  };
}

export const viewport = {
  themeColor: "#FFF9F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const t = createTranslator(dict);
  const meta = LOCALE_META[locale] || LOCALE_META.en;

  return (
    <html lang={meta.htmlLang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {t("common.skipToContent")}
        </a>
        <LanguageProvider initialLocale={locale} initialDict={dict}>
          <Providers>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </Providers>
        </LanguageProvider>
        <JsonLd data={[organizationSchema(locale), websiteSchema(locale)]} />
      </body>
    </html>
  );
}

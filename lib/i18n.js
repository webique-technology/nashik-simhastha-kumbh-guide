export const LOCALES = ["en", "hi", "mr"];

export const DEFAULT_LOCALE = "en";

export const LANG_COOKIE = "kumbh_lang";

export const LOCALE_META = {
  en: {
    code: "en",
    label: "English",
    nativeLabel: "English",
    shortLabel: "EN",
    htmlLang: "en-IN",
    ogLocale: "en_IN",
    dateLocale: "en-IN",
  },
  hi: {
    code: "hi",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    shortLabel: "HI",
    htmlLang: "hi-IN",
    ogLocale: "hi_IN",
    dateLocale: "hi-IN",
  },
  mr: {
    code: "mr",
    label: "Marathi",
    nativeLabel: "मराठी",
    shortLabel: "MR",
    htmlLang: "mr-IN",
    ogLocale: "mr_IN",
    dateLocale: "mr-IN",
  },
};

export function isValidLocale(value) {
  return typeof value === "string" && LOCALES.includes(value);
}

export function normalizeLocale(value) {
  return isValidLocale(value) ? value : DEFAULT_LOCALE;
}

export function getAlternateOgLocales(locale) {
  const current = normalizeLocale(locale);
  return LOCALES.filter((l) => l !== current).map(
    (l) => LOCALE_META[l].ogLocale,
  );
}

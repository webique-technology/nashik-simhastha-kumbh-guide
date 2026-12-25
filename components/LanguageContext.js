"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import {
  DEFAULT_LOCALE,
  LANG_COOKIE,
  LOCALE_META,
  isValidLocale,
} from "@/lib/i18n";
import { createTranslator, getDictionary } from "@/lib/dictionary";

const LanguageContext = createContext({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: (key) => key,
  dict: {},
});

function hasLocaleCookie() {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .some((part) => part.trim().startsWith(`${LANG_COOKIE}=`));
}

function persistLocale(nextLocale) {
  if (typeof document !== "undefined") {
    document.cookie = `${LANG_COOKIE}=${nextLocale}; max-age=31536000; path=/; SameSite=Lax`;
    document.documentElement.lang =
      LOCALE_META[nextLocale]?.htmlLang || "en-IN";
  }
  try {
    window.localStorage.setItem(LANG_COOKIE, nextLocale);
  } catch {
    // ignore storage errors (e.g., private browsing restrictions)
  }
}

export function LanguageProvider({
  initialLocale = DEFAULT_LOCALE,
  initialDict,
  children,
}) {
  const router = useRouter();
  const safeInitial = isValidLocale(initialLocale)
    ? initialLocale
    : DEFAULT_LOCALE;
  const [locale, setLocaleState] = useState(safeInitial);

  useEffect(() => {
    setLocaleState(safeInitial);
    if (typeof document !== "undefined") {
      document.documentElement.lang =
        LOCALE_META[safeInitial]?.htmlLang || "en-IN";
    }
  }, [safeInitial]);

  useEffect(() => {
    try {
      if (!hasLocaleCookie()) {
        const stored = window.localStorage.getItem(LANG_COOKIE);
        if (isValidLocale(stored) && stored !== safeInitial) {
          persistLocale(stored);
          setLocaleState(stored);
          router.refresh();
          return;
        }
      }
      window.localStorage.setItem(LANG_COOKIE, safeInitial);
    } catch {
      // ignore storage errors
    }
  }, [safeInitial, router]);

  const setLocale = useCallback(
    (nextLocale) => {
      if (!isValidLocale(nextLocale) || nextLocale === locale) return;
      persistLocale(nextLocale);
      setLocaleState(nextLocale);
      router.refresh();
    },
    [locale, router],
  );

  const dict = useMemo(() => {
    if (locale === safeInitial && initialDict) return initialDict;
    return getDictionary(locale);
  }, [locale, safeInitial, initialDict]);

  const t = useMemo(() => createTranslator(dict), [dict]);

  const value = useMemo(
    () => ({ locale, setLocale, t, dict }),
    [locale, setLocale, t, dict],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

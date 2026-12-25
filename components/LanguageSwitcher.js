"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { LOCALES, LOCALE_META } from "@/lib/i18n";
import { useLanguage } from "./LanguageContext";

export default function LanguageSwitcher({ onSelect }) {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleChoose = (code) => {
    setOpen(false);
    setLocale(code);
    if (onSelect) onSelect(code);
  };

  const current = LOCALE_META[locale] || LOCALE_META.en;

  return (
    <div className={`lang-switcher ${open ? "is-open" : ""}`} ref={wrapRef}>
      <button
        type="button"
        className="lang-switcher__btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("common.changeLanguage")}
        onClick={() => setOpen((v) => !v)}
      >
        <Globe size={15} className="lang-switcher__globe" aria-hidden="true" />
        <span className="lang-switcher__label">{current.shortLabel}</span>
        <ChevronDown
          size={14}
          className="lang-switcher__chev"
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          className="lang-switcher__menu"
          role="listbox"
          aria-label={t("common.selectLanguage")}
        >
          {LOCALES.map((code) => {
            const meta = LOCALE_META[code];
            const active = code === locale;
            return (
              <li key={code} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={`lang-switcher__option ${active ? "is-active" : ""}`}
                  lang={meta.htmlLang}
                  onClick={() => handleChoose(code)}
                >
                  <span>
                    <strong className="lang-switcher__native">
                      {meta.nativeLabel}
                    </strong>
                    <span className="lang-switcher__short">
                      {meta.shortLabel}
                    </span>
                  </span>
                  {active && <Check size={14} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

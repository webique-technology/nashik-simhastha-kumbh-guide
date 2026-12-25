"use client";

import { useEffect, useState, useRef, useCallback, Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageContext";
import { getNav, getSite, SOCIALS } from "@/lib/site";

export function BrandMark({ size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="#7A1F2B" />
      <circle
        cx="24"
        cy="24"
        r="18.5"
        stroke="#FFC074"
        strokeWidth="1.2"
        strokeDasharray="2 3"
      />
      {/* kalash */}
      <path
        d="M15 27c0 5 4 9 9 9s9-4 9-9c0-3-2-5-4-6h-10c-2 1-4 3-4 6z"
        fill="#F29A38"
      />
      <path d="M18 21h12l-1.5-3h-9z" fill="#FFC074" />
      <path
        d="M20 18c1-3 2.5-5 4-6 1.5 1 3 3 4 6"
        stroke="#FFC074"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="10.5" r="1.6" fill="#FFF3DE" />
      <path
        d="M17.5 29c2 1.4 4.2 2 6.5 2s4.5-.6 6.5-2"
        stroke="#7A1F2B"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { locale, t } = useLanguage();
  const nav = getNav(locale);
  const site = getSite(locale);

  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [navTopOffset, setNavTopOffset] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const topBarRef = useRef(null);

  // Measure how much of .topbar is currently visible in the viewport
  const updateLayoutMetrics = useCallback(() => {
    setIsMobile(window.innerWidth <= 900);

    if (!topBarRef.current) {
      setNavTopOffset(0);
      return;
    }
    const rect = topBarRef.current.getBoundingClientRect();
    const visibleTopBarHeight = Math.max(0, Math.round(rect.bottom));
    setNavTopOffset(visibleTopBarHeight);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSub(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      updateLayoutMetrics();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateLayoutMetrics);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateLayoutMetrics);
    };
  }, [updateLayoutMetrics]);

  useEffect(() => {
    if (open) {
      updateLayoutMetrics();
    }
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, updateLayoutMetrics]);

  const handleToggleMenu = () => {
    updateLayoutMetrics();
    setOpen((v) => !v);
  };

  const isActive = (item) => {
    if (item.href === "/") return pathname === "/";
    const hrefs = [item.href, ...(item.children || []).map((c) => c.href)].map(
      (h) => h.split("#")[0],
    );
    return hrefs.some((h) => h !== "/" && pathname.startsWith(h));
  };

  // Inline positioning only applied on mobile (<= 900px) so desktop nav is untouched
  const mobileDrawerStyle = isMobile
    ? {
        top: `${navTopOffset}px`,
        height: `calc(100dvh - ${navTopOffset}px)`,
      }
    : undefined;

  return (
    <>
      <div className="topbar" ref={topBarRef}>
        <div className="container topbar__inner">
          <div className="topbar__contact">
            <span className="topbar__om" aria-hidden="true">
              ॐ
            </span>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>
              <Icon name="phone" size={14} /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="topbar__mail">
              <Icon name="mail" size={14} /> {site.email}
            </a>
          </div>
          <div className="topbar__right">
            <div className="topbar__social">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                >
                  <Icon name={s.icon} size={15} />
                </a>
              ))}
            </div>
            <Link
              href="/contact?subject=Business%20Listing"
              className="topbar__cta"
            >
              {t("header.listBusiness")}
            </Link>
          </div>
        </div>
      </div>

      <header
        className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-menu-open" : ""}`}
      >
        <div className="container site-header__inner">
          <Link
            href="/"
            className="brand"
            aria-label={t("header.homeAria", { siteName: site.name })}
          >
            <BrandMark />
            <span className="brand__text">
              <span className="brand__name">{t("header.brandName")}</span>
              <span className="brand__year">
                {t("header.brandYear", { year: site.year })}
              </span>
            </span>
          </Link>

          <button
            className="menu-btn"
            aria-label={open ? t("header.closeMenu") : t("header.openMenu")}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={handleToggleMenu}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>

          <nav
            id="main-nav"
            className={`main-nav ${open ? "is-open" : ""}`}
            style={mobileDrawerStyle}
            aria-label={t("header.mainNavAria")}
          >
            {nav.map((item) => (
              <Fragment key={item.key}>
                {item.key === "contact" && (
                  <div className="main-nav__item main-nav__item--lang">
                    <LanguageSwitcher onSelect={() => setOpen(false)} />
                  </div>
                )}
                <div
                  className={`main-nav__item ${sub === item.key ? "is-sub-open" : ""}`}
                >
                  {item.children ? (
                    <button
                      type="button"
                      className={`main-nav__link ${isActive(item) ? "is-active" : ""}`}
                      aria-expanded={sub === item.key}
                      onClick={() =>
                        setSub((s) => (s === item.key ? null : item.key))
                      }
                    >
                      {item.label}
                      <Icon name="chevron" size={14} />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={`main-nav__link ${isActive(item) ? "is-active" : ""}`}
                    >
                      {item.label}
                    </Link>
                  )}
                  {item.children && (
                    <div className="main-nav__dropdown">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className={pathname === c.href ? "is-current" : ""}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </Fragment>
            ))}
          </nav>
        </div>
      </header>
      {/* Optional backdrop behind the mobile drawer */}
      {open && (
        <div
          className={`main-nav-backdrop ${open ? "is-open" : ""}`}
          style={{ top: `${navTopOffset}px` }}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

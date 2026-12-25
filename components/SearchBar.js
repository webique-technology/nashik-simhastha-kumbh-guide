"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import { useLanguage } from "./LanguageContext";

export default function SearchBar() {
  const router = useRouter();
  const { t } = useLanguage();
  const [q, setQ] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (term) router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <form className="searchbar" role="search" onSubmit={submit}>
      <label htmlFor="hero-search" className="sr-only">
        {t("searchBar.label")}
      </label>
      <Icon name="search" size={20} className="searchbar__icon" />
      <input
        id="hero-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("searchBar.placeholder")}
        autoComplete="off"
      />
      <button type="submit" className="btn btn--primary">
        {t("searchBar.button")}
      </button>
    </form>
  );
}

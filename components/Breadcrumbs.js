import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";

export default function Breadcrumbs({ items }) {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const all = [{ name: t("common.home"), path: "/" }, ...items];
  return (
    <nav aria-label={t("common.breadcrumb")} className="breadcrumbs">
      <JsonLd data={breadcrumbSchema(all, locale)} />
      <ol>
        {all.map((item, i) => (
          <li key={item.path}>
            {i < all.length - 1 ? (
              <Link href={item.path}>{item.name}</Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

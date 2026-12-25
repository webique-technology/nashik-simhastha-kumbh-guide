import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import {
  CtaBand,
  DataTable,
  LinkCards,
  SectionShell,
  TipList,
} from "@/components/Content";
import { getCategories } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";

export const revalidate = 600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t("pages.whereToStay.metaTitle"),
    description: t("pages.whereToStay.metaDescription"),
    path: "/where-to-stay",
    locale,
  });
}

export default async function WhereToStayPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.whereToStay;
  const cats = (await getCategories(locale)).filter((c) => c.group === "stay");

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/categories/hotel.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: "/attractions" },
          { name: p.crumb, path: "/where-to-stay" },
        ]}
        meta={p.meta}
      />

      <SectionShell tone="cream" eyebrow={p.browseEyebrow} title={p.browseTitle}>
        <LinkCards
          cols={4}
          items={cats.map((c) => ({
            title: c.name,
            text: c.description,
            href: `/services/${c.slug}`,
            image: c.image,
            icon: c.icon,
            cta: p.viewListings,
          }))}
        />
      </SectionShell>

      <SectionShell
        tone="white"
        eyebrow={p.areaEyebrow}
        title={p.areaTitle}
        text={p.areaText}
      >
        <Reveal>
          <DataTable columns={p.tableColumns} rows={p.tableRows} />
        </Reveal>
      </SectionShell>

      <SectionShell tone="cream" eyebrow={p.tipsEyebrow} title={p.tipsTitle} narrow>
        <TipList items={p.tips} />
      </SectionShell>

      <CtaBand
        eyebrow={p.cta.eyebrow}
        title={p.cta.title}
        text={p.cta.text}
        image="/images/categories/resort.jpg"
        actions={p.cta.actions}
      />
    </>
  );
}

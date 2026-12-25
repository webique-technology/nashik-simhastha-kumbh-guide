"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import TiltCard from "./TiltCard";
import { useLanguage } from "./LanguageContext";
import { formatDate } from "@/lib/format";

export { formatDate };

export default function PostCard({ post }) {
  const { locale, t } = useLanguage();
  return (
    <TiltCard className="tilt" max={5}>
      <Link href={`/blog/${post.slug}`} className="post-card">
        <SmartImage
          src={post.image}
          alt={post.title}
          ratio="16 / 10"
          sizes="(max-width: 768px) 100vw, 380px"
        />
        <span className="post-card__body">
          <span className="post-card__meta">
            <span>{post.category}</span>
            <span>·</span>
            <span>{formatDate(post.date, locale)}</span>
            <span>·</span>
            <span>{t("postCard.minRead", { mins: post.readMins })}</span>
          </span>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <span className="link-strong">{t("postCard.readArticle")}</span>
        </span>
      </Link>
    </TiltCard>
  );
}

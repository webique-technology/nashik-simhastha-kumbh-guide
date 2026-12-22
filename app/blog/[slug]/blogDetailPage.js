"use client";

import { useState, useMemo } from "react";
import {
  Calendar,
  MapPin,
  Users,
  Bus,
  FileText,
  Droplets,
  CloudRain,
  BriefcaseMedical,
  ShieldCheck,
  Lightbulb,
  Share2,
  MessageCircle,
  Check,
  X,
  Info,
  Clock,
  Footprints,
  Thermometer,
} from "lucide-react";
import "../../../styles/BlogDetailPage.scss";

const ICON_MAP = {
  calendar: Calendar,
  mapPin: MapPin,
  users: Users,
  bus: Bus,
  fileText: FileText,
  droplets: Droplets,
  cloudRain: CloudRain,
  medical: BriefcaseMedical,
  shield: ShieldCheck,
  lightbulb: Lightbulb,
  clock: Clock,
  footprints: Footprints,
  thermometer: Thermometer,
};

const renderIcon = (name, className = "bd-icon") => {
  const IconComp = ICON_MAP[name] || Info;
  return <IconComp className={className} size={18} />;
};

export default function BlogDetailPage({ data }) {
  const [checkedItems, setCheckedItems] = useState({});
  const [activeFilter, setActiveFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  const toggleCheck = (sectionIdx, itemIdx) => {
    const key = `${sectionIdx}-${itemIdx}`;
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Dynamic progress counter for checklist layout
  const checklistStats = useMemo(() => {
    if (!data?.sections) return { total: 0, completed: 0 };
    let total = 0;
    let completed = 0;
    data.sections.forEach((section, sIdx) => {
      if (section.type === "checklist" && Array.isArray(section.items)) {
        total += section.items.length;
        section.items.forEach((_, iIdx) => {
          if (checkedItems[`${sIdx}-${iIdx}`]) completed += 1;
        });
      }
    });
    return { total, completed };
  }, [data, checkedItems]);

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!data) return null;

  return (
    <div className="bd-page">
      <div className="bd-container">
        {/* Top Metrics Strip (Optional / Shown in Guide Layout) */}
        {data.metrics && data.metrics.length > 0 && (
          <section className="bd-metrics-grid" aria-label="Key Metrics">
            {data.metrics.map((metric, idx) => (
              <div key={idx} className="bd-metric-card">
                <div className="bd-metric-content">
                  <span className="bd-metric-label">{metric.label}</span>
                  <strong className="bd-metric-value">{metric.value}</strong>
                  <span className="bd-metric-sub">{metric.subtext}</span>
                </div>
                <div className="bd-metric-icon-wrap">
                  {renderIcon(metric.icon)}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Main 2-Column Layout */}
        <div className="bd-layout-grid">
          {/* LEFT: Main Content Area */}
          <main className="bd-main-content">
            {/* Hero Image Block (Shown in Checklist Layout) */}
            {data.heroImage && (
              <figure className="bd-hero-media">
                <img
                  src={data.heroImage.src}
                  alt={data.heroImage.alt || data.title}
                  className="bd-hero-img"
                />
                {data.heroImage.caption && (
                  <figcaption className="bd-hero-caption">
                    {data.heroImage.caption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Highlight Callout Box */}
            {data.callout && (
              <div className="bd-callout">
                <div className="bd-callout-icon">
                  {renderIcon(data.callout.icon || "lightbulb")}
                </div>
                <div className="bd-callout-body">
                  <h4 className="bd-callout-title">{data.callout.title}</h4>
                  <p className="bd-callout-text">{data.callout.description}</p>
                </div>
              </div>
            )}

            {/* Dynamic Sections */}
            {data.sections?.map((section, sIdx) => {
              const sectionId = section.id || `section-${sIdx + 1}`;
              const sectionNum =
                section.number || String(sIdx + 1).padStart(2, "0");

              /* 1. Interactive Checklist Section */
              if (section.type === "checklist") {
                return (
                  <section
                    key={sectionId}
                    id={sectionId}
                    className="bd-checklist-section"
                  >
                    <div className="bd-checklist-header">
                      <div className="bd-section-icon-box">
                        {renderIcon(section.icon)}
                      </div>
                      <h2 className="bd-section-heading">{section.title}</h2>
                    </div>
                    {section.description && (
                      <p className="bd-section-desc">{section.description}</p>
                    )}
                    <div className="bd-checklist-grid">
                      {section.items?.map((item, iIdx) => {
                        const isChecked = !!checkedItems[`${sIdx}-${iIdx}`];
                        return (
                          <button
                            key={iIdx}
                            type="button"
                            className={`bd-check-item ${isChecked ? "is-checked" : ""}`}
                            onClick={() => toggleCheck(sIdx, iIdx)}
                            aria-pressed={isChecked}
                          >
                            <span className="bd-checkbox">
                              {isChecked && <Check size={12} strokeWidth={3} />}
                            </span>
                            <span className="bd-check-label">{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              }

              /* 2. Filterable Data Table Section */
              if (section.type === "table") {
                const filteredRows =
                  activeFilter === "all"
                    ? section.rows
                    : section.rows.filter(
                        (row) =>
                          row.category?.toLowerCase() ===
                          activeFilter.toLowerCase(),
                      );

                return (
                  <section
                    key={sectionId}
                    id={sectionId}
                    className="bd-card-section"
                  >
                    <div className="bd-card-header">
                      <span className="bd-step-badge">{sectionNum}</span>
                      <div>
                        <h2 className="bd-section-heading">{section.title}</h2>
                        {section.description && (
                          <p className="bd-section-desc">
                            {section.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {section.filters && section.filters.length > 0 && (
                      <div className="bd-filter-row" role="tablist">
                        {section.filters.map((filter) => (
                          <button
                            key={filter.value}
                            type="button"
                            role="tab"
                            aria-selected={activeFilter === filter.value}
                            className={`bd-filter-pill ${
                              activeFilter === filter.value ? "is-active" : ""
                            }`}
                            onClick={() => setActiveFilter(filter.value)}
                          >
                            {filter.label}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="bd-table-wrap">
                      <table className="bd-table">
                        <thead>
                          <tr>
                            {section.columns?.map((col, cIdx) => (
                              <th key={cIdx}>{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {filteredRows?.map((row, rIdx) => (
                            <tr key={rIdx}>
                              <td className="bd-td-muted">{row.col1}</td>
                              <td>
                                <strong className="bd-td-title">
                                  {row.col2Title}
                                </strong>
                                {row.col2Sub && (
                                  <span className="bd-td-sub">
                                    {row.col2Sub}
                                  </span>
                                )}
                              </td>
                              <td className="bd-td-mono">{row.col3}</td>
                              <td>
                                <span
                                  className={`bd-status-badge bd-status-${
                                    row.statusVariant || "default"
                                  }`}
                                >
                                  {row.col4}
                                </span>
                              </td>
                              <td className="bd-td-muted">{row.col5}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {section.note && (
                      <div className="bd-inline-note">
                        <Info size={16} className="bd-inline-note-icon" />
                        <p>{section.note}</p>
                      </div>
                    )}
                  </section>
                );
              }

              /* 3. List Cards Section (e.g., Locations / Venues) */
              if (section.type === "list-cards") {
                return (
                  <section
                    key={sectionId}
                    id={sectionId}
                    className="bd-card-section"
                  >
                    <div className="bd-card-header">
                      <span className="bd-step-badge">{sectionNum}</span>
                      <div>
                        <h2 className="bd-section-heading">{section.title}</h2>
                        {section.description && (
                          <p className="bd-section-desc">
                            {section.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="bd-list-cards">
                      {section.items?.map((item, idx) => (
                        <article key={idx} className="bd-list-card">
                          <div className="bd-list-card-top">
                            <div className="bd-list-card-main">
                              <div className="bd-list-card-title-row">
                                <h3 className="bd-list-card-title">
                                  {item.title}
                                </h3>
                                {item.badge && (
                                  <span className="bd-mini-tag">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="bd-list-card-desc">
                                {item.description}
                              </p>
                            </div>
                            <div className="bd-list-card-stats">
                              {item.primaryStat && (
                                <strong className="bd-stat-main">
                                  {item.primaryStat}
                                </strong>
                              )}
                              {item.secondaryStat && (
                                <span className="bd-stat-sub">
                                  {item.secondaryStat}
                                </span>
                              )}
                            </div>
                          </div>
                          {item.tags && item.tags.length > 0 && (
                            <div className="bd-tag-row">
                              {item.tags.map((tag, tIdx) => (
                                <span key={tIdx} className="bd-outline-tag">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </section>
                );
              }

              /* 4. Comparison Section (Do's & Don'ts / Two Columns) */
              if (section.type === "comparison") {
                return (
                  <section
                    key={sectionId}
                    id={sectionId}
                    className="bd-comparison-grid"
                  >
                    {section.columns?.map((col, cIdx) => (
                      <div
                        key={cIdx}
                        className={`bd-compare-card bd-compare-${col.variant || "positive"}`}
                      >
                        <div className="bd-compare-header">
                          <span className="bd-compare-icon">
                            {col.variant === "negative" ? (
                              <X size={16} strokeWidth={2.5} />
                            ) : (
                              <Check size={16} strokeWidth={2.5} />
                            )}
                          </span>
                          <h3 className="bd-compare-title">{col.title}</h3>
                        </div>
                        <ul className="bd-compare-list">
                          {col.items?.map((item, iIdx) => (
                            <li key={iIdx} className="bd-compare-item">
                              <span className="bd-compare-bullet">
                                {col.variant === "negative" ? "×" : iIdx + 1}
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </section>
                );
              }

              /* 5. Category Grid Section (3-Column Essentials) */
              if (section.type === "category-grid") {
                return (
                  <section
                    key={sectionId}
                    id={sectionId}
                    className="bd-card-section"
                  >
                    <div className="bd-card-header">
                      <span className="bd-step-badge">{sectionNum}</span>
                      <div>
                        <h2 className="bd-section-heading">{section.title}</h2>
                        {section.description && (
                          <p className="bd-section-desc">
                            {section.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="bd-category-grid">
                      {section.groups?.map((group, gIdx) => (
                        <div key={gIdx} className="bd-category-box">
                          <div className="bd-category-head">
                            <span className="bd-category-title-wrap">
                              {renderIcon(group.icon, "bd-cat-icon")}
                              <strong>{group.title}</strong>
                            </span>
                            <span className="bd-category-count">
                              {group.items?.length || 0} items
                            </span>
                          </div>
                          <ul className="bd-category-list">
                            {group.items?.map((item, iIdx) => (
                              <li key={iIdx}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              }

              /* 6. Route / Distance Grid Section */
              if (section.type === "route-grid") {
                return (
                  <section
                    key={sectionId}
                    id={sectionId}
                    className="bd-card-section"
                  >
                    <div className="bd-card-header">
                      <span className="bd-step-badge">{sectionNum}</span>
                      <div>
                        <h2 className="bd-section-heading">{section.title}</h2>
                        {section.description && (
                          <p className="bd-section-desc">
                            {section.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="bd-route-grid">
                      {section.items?.map((route, rIdx) => (
                        <div key={rIdx} className="bd-route-card">
                          <div className="bd-route-info">
                            <strong className="bd-route-title">
                              {route.title}
                            </strong>
                            <span className="bd-route-sub">
                              {route.subtitle}
                            </span>
                          </div>
                          <div className="bd-route-meta">
                            <strong className="bd-route-distance">
                              {route.distance}
                            </strong>
                            <span className="bd-route-duration">
                              {route.duration}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              }

              return null;
            })}

            {/* Footer Topics & Share Action */}
            <footer className="bd-footer-bar">
              <div className="bd-topics">
                <span className="bd-topics-label">Topics:</span>
                {data.tags?.map((tag, idx) => (
                  <span key={idx} className="bd-topic-pill">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="bd-share-btn"
                onClick={handleShare}
              >
                <Share2 size={15} />
                <span>{copied ? "Link copied" : "Share article"}</span>
              </button>
            </footer>
          </main>

          {/* RIGHT: Sticky Sidebar */}
          <aside className="bd-sidebar">
            <div className="bd-sidebar-sticky">
              {/* Table of Contents / Progress Widget */}
              <div className="bd-widget bd-toc-widget">
                <div className="bd-toc-header">
                  <span className="bd-toc-label">
                    {data.tocTitle || "In This Guide"}
                  </span>
                  <span className="bd-toc-meta">
                    {checklistStats.total > 0
                      ? `${checklistStats.completed} / ${checklistStats.total} packed`
                      : String(data.sections?.length || 0).padStart(2, "0")}
                  </span>
                </div>
                <nav className="bd-toc-list" aria-label="Page sections">
                  {data.sections?.map((sec, idx) => {
                    const secId = sec.id || `section-${idx + 1}`;
                    return (
                      <a key={secId} href={`#${secId}`} className="bd-toc-link">
                        <span className="bd-toc-num">
                          {sec.number || String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="bd-toc-text">{sec.title}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Quick Reference Widget (Optional / Guide Layout) */}
              {data.quickRef && data.quickRef.length > 0 && (
                <div className="bd-widget bd-quickref-widget">
                  <h3 className="bd-quickref-title">
                    <Info size={16} />
                    <span>{data.quickRefTitle || "Quick Reference"}</span>
                  </h3>
                  <dl className="bd-quickref-list">
                    {data.quickRef.map((item, idx) => (
                      <div key={idx} className="bd-quickref-row">
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Primary Dark Promo Card */}
              {data.promoCard && (
                <div className="bd-widget bd-promo-card">
                  {data.promoCard.eyebrow && (
                    <span className="bd-promo-eyebrow">
                      {data.promoCard.eyebrow}
                    </span>
                  )}
                  <h3 className="bd-promo-title">{data.promoCard.title}</h3>
                  <p className="bd-promo-text">{data.promoCard.description}</p>
                  {data.promoCard.buttonText && (
                    <a
                      href={data.promoCard.buttonHref || "#"}
                      className="bd-promo-btn"
                    >
                      {data.promoCard.buttonText}
                    </a>
                  )}
                </div>
              )}

              {/* Support / Contact Card */}
              {data.supportCard && (
                <div className="bd-widget bd-support-card">
                  <h3 className="bd-support-title">{data.supportCard.title}</h3>
                  <p className="bd-support-text">
                    {data.supportCard.description}
                  </p>
                  {data.supportCard.buttonText && (
                    <a
                      href={data.supportCard.buttonHref || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bd-support-btn"
                    >
                      <MessageCircle size={16} />
                      <span>{data.supportCard.buttonText}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

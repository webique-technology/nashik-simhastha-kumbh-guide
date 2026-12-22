"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Droplets,
  Users,
  Sparkles,
  UserCheck,
  Navigation,
  TrainFront,
  Mountain,
  Castle,
  Landmark,
  Info,
  Compass,
  Calendar,
} from "lucide-react";
import "../../../styles/AttractionDetailedPage.scss";

const ICON_MAP = {
  mapPin: MapPin,
  clock: Clock,
  droplets: Droplets,
  users: Users,
  sparkles: Sparkles,
  etiquette: UserCheck,
  train: TrainFront,
  mountain: Mountain,
  fort: Castle,
  landmark: Landmark,
  compass: Compass,
  calendar: Calendar,
};

const renderIcon = (name, className = "ad-icon", size = 18) => {
  const IconComp = ICON_MAP[name] || Info;
  return <IconComp className={className} size={size} />;
};

export default function AttractionDetailedPage({ attraction }) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  if (!attraction) return null;

  const mapsUrl = attraction.mapsQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(attraction.mapsQuery)}`
    : "#";

  return (
    <div className="ad-page">
      <div className="ad-container">
        {/* Top Metrics Strip */}
        {attraction.metrics && attraction.metrics.length > 0 && (
          <section
            className="ad-metrics-grid"
            aria-label="Attraction Quick Facts"
          >
            {attraction.metrics.map((metric, idx) => (
              <div key={idx} className="ad-metric-card">
                <div className="ad-metric-content">
                  <span className="ad-metric-label">{metric.label}</span>
                  <strong className="ad-metric-value">{metric.value}</strong>
                  <span className="ad-metric-sub">{metric.subtext}</span>
                </div>
                <div className="ad-metric-icon-wrap">
                  {renderIcon(metric.icon, "ad-metric-icon", 18)}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Main 2-Column Layout */}
        <div className="ad-layout-grid">
          {/* LEFT: Main Content Column */}
          <main className="ad-main-column">
            {/* Overview / Heritage Section */}
            <section className="ad-card">
              <div className="ad-card-header">
                <h2 className="ad-card-title">
                  {attraction.overviewTitle || `About ${attraction.name}`}
                </h2>
                {attraction.badge && (
                  <span className="ad-pill-badge">{attraction.badge}</span>
                )}
              </div>

              <div className="ad-prose">
                {Array.isArray(attraction.body) &&
                attraction.body.length > 0 ? (
                  attraction.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))
                ) : (
                  <p>{attraction.summary}</p>
                )}
              </div>

              <div className="ad-action-row">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ad-btn ad-btn-primary"
                >
                  <Navigation size={15} />
                  <span>Get Directions</span>
                </a>
                <Link
                  href={attraction.ctaHref || "/contact"}
                  className="ad-btn ad-btn-outline"
                >
                  {attraction.ctaText || "Book a tour"}
                </Link>
              </div>
            </section>

            {/* Dynamic Category-Driven Sections */}
            {attraction.sections?.map((section, sIdx) => {
              const sectionKey = section.id || `ad-section-${sIdx}`;

              /* 1. Timings / Schedule Table */
              if (section.type === "timings-table") {
                return (
                  <section key={sectionKey} className="ad-card">
                    <div className="ad-card-header ad-card-header-stack">
                      <h2 className="ad-card-title">{section.title}</h2>
                      {section.description && (
                        <p className="ad-card-desc">{section.description}</p>
                      )}
                    </div>

                    <div className="ad-table-wrap">
                      <table className="ad-table">
                        <thead>
                          <tr>
                            {(
                              section.columns || [
                                "Ritual / Activity",
                                "Timings",
                                "Notes",
                              ]
                            ).map((col, cIdx) => (
                              <th key={cIdx}>{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.rows?.map((row, rIdx) => (
                            <tr key={rIdx}>
                              <td className="ad-td-strong">{row.label}</td>
                              <td className="ad-td-mono">{row.timing}</td>
                              <td className="ad-td-muted">{row.notes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                );
              }

              /* 2. Two-Column Info Cards (e.g. Traditional Pujas & Temple Etiquette) */
              if (section.type === "two-col-info") {
                return (
                  <section key={sectionKey} className="ad-two-col-grid">
                    {section.cards?.map((card, cIdx) => (
                      <div
                        key={cIdx}
                        className={`ad-info-card ad-info-${card.variant || "light"}`}
                      >
                        <h3 className="ad-info-title">
                          {renderIcon(card.icon, "ad-info-icon", 17)}
                          <span>{card.title}</span>
                        </h3>
                        <ul className="ad-info-list">
                          {card.items?.map((item, iIdx) => (
                            <li key={iIdx}>
                              {typeof item === "string" ? (
                                item
                              ) : (
                                <>
                                  <strong>{item.label}:</strong> {item.text}
                                </>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </section>
                );
              }

              return null;
            })}

            {/* Full-Width Interactive Tabbed Planner */}
            {attraction.planner && attraction.planner.tabs?.length > 0 && (
              <section className="ad-planner-section">
                <h2 className="ad-planner-title">{attraction.planner.title}</h2>

                <div className="ad-tab-row" role="tablist">
                  {attraction.planner.tabs.map((tab, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={activeTabIdx === idx}
                      className={`ad-tab-pill ${activeTabIdx === idx ? "is-active" : ""}`}
                      onClick={() => setActiveTabIdx(idx)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {attraction.planner.tabs[activeTabIdx] && (
                  <div className="ad-planner-grid">
                    {/* Left Tab Panel */}
                    {attraction.planner.tabs[activeTabIdx].left && (
                      <div className="ad-planner-panel">
                        <h3 className="ad-panel-title">
                          {attraction.planner.tabs[activeTabIdx].left.title}
                        </h3>
                        <dl className="ad-kv-list">
                          {attraction.planner.tabs[
                            activeTabIdx
                          ].left.items?.map((item, idx) => (
                            <div key={idx} className="ad-kv-row">
                              <dt>{item.label}</dt>
                              <dd>{item.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}

                    {/* Right Tab Panel */}
                    {attraction.planner.tabs[activeTabIdx].right && (
                      <div className="ad-planner-panel">
                        <h3 className="ad-panel-title">
                          {attraction.planner.tabs[activeTabIdx].right.title}
                        </h3>
                        <ul className="ad-panel-list">
                          {attraction.planner.tabs[
                            activeTabIdx
                          ].right.items?.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}

            {/* Bottom 3-Column Feature Cards */}
            {attraction.highlights && attraction.highlights.length > 0 && (
              <section
                className="ad-feature-grid"
                aria-label="Attraction Highlights"
              >
                {attraction.highlights.map((item, idx) => (
                  <article
                    key={idx}
                    className={`ad-feature-card ad-feature-${item.variant || "light"}`}
                  >
                    <div className="ad-feature-icon-wrap">
                      {renderIcon(item.icon, "ad-feature-icon", 18)}
                    </div>
                    <h3 className="ad-feature-title">{item.title}</h3>
                    <p className="ad-feature-desc">{item.description}</p>
                  </article>
                ))}
              </section>
            )}
          </main>

          {/* RIGHT: Sticky Sidebar */}
          <aside className="ad-sidebar">
            <div className="ad-sidebar-sticky">
              {/* Visitor Logistics Widget */}
              {attraction.logistics && attraction.logistics.length > 0 && (
                <div className="ad-widget ad-logistics-widget">
                  <h3 className="ad-widget-title">
                    {renderIcon("train", "ad-widget-icon", 17)}
                    <span>
                      {attraction.logisticsTitle || "Visitor Logistics"}
                    </span>
                  </h3>
                  <dl className="ad-kv-list">
                    {attraction.logistics.map((row, idx) => (
                      <div key={idx} className="ad-kv-row">
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Nearby Circuit Widget */}
              {attraction.nearby && attraction.nearby.length > 0 && (
                <div className="ad-widget ad-nearby-widget">
                  <h3 className="ad-widget-title">
                    <span>{attraction.nearbyTitle || "Nearby Circuit"}</span>
                  </h3>
                  <dl className="ad-kv-list">
                    {attraction.nearby.map((row, idx) => (
                      <div key={idx} className="ad-kv-row">
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Dark Guided Visit / CTA Card */}
              {attraction.promoCard && (
                <div className="ad-widget ad-promo-card">
                  {attraction.promoCard.eyebrow && (
                    <span className="ad-promo-eyebrow">
                      {attraction.promoCard.eyebrow}
                    </span>
                  )}
                  <h3 className="ad-promo-title">
                    {attraction.promoCard.title}
                  </h3>
                  <p className="ad-promo-text">
                    {attraction.promoCard.description}
                  </p>
                  {attraction.promoCard.buttonText && (
                    <Link
                      href={attraction.promoCard.buttonHref || "/contact"}
                      className="ad-promo-btn"
                    >
                      {attraction.promoCard.buttonText}
                    </Link>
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

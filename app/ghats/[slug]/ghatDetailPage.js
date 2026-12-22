"use client";

import Link from "next/link";
import {
  Landmark,
  Flame,
  Users,
  Footprints,
  Accessibility,
  TreePine,
  HeartHandshake,
  Droplets,
  BriefcaseMedical,
  Lock,
  Navigation,
  TrainFront,
  Info,
  ArrowRight,
  Compass,
} from "lucide-react";
import "../../../styles/GhatPages.scss";

const ICON_MAP = {
  landmark: Landmark,
  flame: Flame,
  users: Users,
  footprints: Footprints,
  accessibility: Accessibility,
  tree: TreePine,
  family: HeartHandshake,
  droplets: Droplets,
  medical: BriefcaseMedical,
  lock: Lock,
  compass: Compass,
  train: TrainFront,
};

const renderIcon = (name, className = "gd-icon", size = 18) => {
  const IconComp = ICON_MAP[name] || Info;
  return <IconComp className={className} size={size} />;
};

export default function GhatDetailPage({
  ghat,
  otherGhats = [],
  totalGhats = 12,
}) {
  if (!ghat) return null;

  const mapsUrl = ghat.mapsQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ghat.mapsQuery)}`
    : "#";

  return (
    <div className="gd-page">
      <div className="gd-container">
        {/* Top Metrics Strip */}
        {ghat.metrics && ghat.metrics.length > 0 && (
          <section className="gd-metrics-grid" aria-label="Ghat Quick Facts">
            {ghat.metrics.map((metric, idx) => (
              <div key={idx} className="gd-metric-card">
                <div className="gd-metric-content">
                  <span className="gd-metric-label">{metric.label}</span>
                  <strong className="gd-metric-value">{metric.value}</strong>
                  <span className="gd-metric-sub">{metric.subtext}</span>
                </div>
                <div className="gd-metric-icon-wrap">
                  {renderIcon(metric.icon, "gd-metric-icon", 18)}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Main 2-Column Layout */}
        <div className="gd-layout-grid">
          {/* LEFT: Main Content Column */}
          <main className="gd-main-column">
            {/* Overview / Heritage Section */}
            <section className="gd-card">
              <div className="gd-card-header">
                <h2 className="gd-card-title">
                  {ghat.overviewTitle || `About ${ghat.name}`}
                </h2>
                {ghat.badge && (
                  <span className="gd-pill-badge">{ghat.badge}</span>
                )}
              </div>

              <div className="gd-prose">
                {Array.isArray(ghat.body) && ghat.body.length > 0 ? (
                  ghat.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))
                ) : (
                  <p>{ghat.summary}</p>
                )}
              </div>

              <div className="gd-action-row">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gd-btn gd-btn-primary"
                >
                  <Navigation size={15} />
                  <span>Get Directions</span>
                </a>
                <Link href="/amrit-snan" className="gd-btn gd-btn-outline">
                  Amrit Snan dates
                </Link>
              </div>
            </section>

            {/* Dynamic Sections */}
            {ghat.sections?.map((section, sIdx) => {
              const sectionKey = section.id || `section-${sIdx}`;

              /* 1. Schedule / Order List (e.g. Amrit Snan Order & Sacred Rituals) */
              if (section.type === "schedule-list") {
                return (
                  <section key={sectionKey} className="gd-card">
                    <div className="gd-card-header gd-card-header-stack">
                      <h2 className="gd-card-title">{section.title}</h2>
                      {section.description && (
                        <p className="gd-card-desc">{section.description}</p>
                      )}
                    </div>

                    <div className="gd-schedule-list">
                      {section.items?.map((item, idx) => (
                        <div key={idx} className="gd-schedule-item">
                          <div className="gd-schedule-info">
                            <strong className="gd-schedule-title">
                              {item.title}
                            </strong>
                            {item.subtitle && (
                              <span className="gd-schedule-sub">
                                {item.subtitle}
                              </span>
                            )}
                          </div>
                          {item.time && (
                            <span className="gd-schedule-time">
                              {item.time}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                );
              }

              /* 2. Nearby Places Grid (e.g. Panchavati Temple Circuit) */
              if (section.type === "nearby-grid") {
                return (
                  <section key={sectionKey} className="gd-card">
                    <div className="gd-card-header gd-card-header-stack">
                      <h2 className="gd-card-title">{section.title}</h2>
                      {section.description && (
                        <p className="gd-card-desc">{section.description}</p>
                      )}
                    </div>

                    <div className="gd-nearby-grid">
                      {section.items?.map((item, idx) => (
                        <div key={idx} className="gd-nearby-card">
                          <div className="gd-nearby-content">
                            <strong className="gd-nearby-title">
                              {item.title}
                            </strong>
                            {item.subtitle && (
                              <span className="gd-nearby-sub">
                                {item.subtitle}
                              </span>
                            )}
                          </div>
                          {item.distance && (
                            <span className="gd-nearby-distance">
                              {item.distance}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                );
              }

              /* 3. Amenities Grid (e.g. Accessibility & Family Amenities) */
              if (section.type === "amenity-grid") {
                return (
                  <section key={sectionKey} className="gd-card">
                    <div className="gd-card-header gd-card-header-stack">
                      <h2 className="gd-card-title">{section.title}</h2>
                      {section.description && (
                        <p className="gd-card-desc">{section.description}</p>
                      )}
                    </div>

                    <div className="gd-amenity-grid">
                      {section.items?.map((item, idx) => (
                        <div key={idx} className="gd-amenity-card">
                          <div className="gd-amenity-head">
                            {renderIcon(item.icon, "gd-amenity-icon", 16)}
                            <strong className="gd-amenity-title">
                              {item.title}
                            </strong>
                          </div>
                          {item.description && (
                            <p className="gd-amenity-desc">
                              {item.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                );
              }

              /* 4. Visiting Windows & Crowd Levels Table */
              if (section.type === "crowd-table") {
                return (
                  <section key={sectionKey} className="gd-card">
                    <div className="gd-card-header gd-card-header-stack">
                      <h2 className="gd-card-title">{section.title}</h2>
                      {section.description && (
                        <p className="gd-card-desc">{section.description}</p>
                      )}
                    </div>

                    <div className="gd-table-wrap">
                      <table className="gd-table">
                        <thead>
                          <tr>
                            {(
                              section.columns || [
                                "Time / Day",
                                "Window",
                                "Crowd Level",
                              ]
                            ).map((col, cIdx) => (
                              <th key={cIdx}>{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.rows?.map((row, rIdx) => (
                            <tr key={rIdx}>
                              <td className="gd-td-strong">{row.label}</td>
                              <td className="gd-td-mono">{row.window}</td>
                              <td>
                                <span
                                  className={`gd-crowd-badge gd-crowd-${
                                    row.variant || "calm"
                                  }`}
                                >
                                  {row.level}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                );
              }

              return null;
            })}
          </main>

          {/* RIGHT: Sticky Sidebar */}
          <aside className="gd-sidebar">
            <div className="gd-sidebar-sticky">
              {/* How to Reach Widget */}
              <div className="gd-widget gd-reach-widget">
                <h3 className="gd-reach-title">
                  {renderIcon("train", "gd-reach-icon", 17)}
                  <span>{ghat.reachTitle || `How to Reach ${ghat.name}`}</span>
                </h3>

                {ghat.reachInfo && ghat.reachInfo.length > 0 && (
                  <dl className="gd-reach-list">
                    {ghat.reachInfo.map((row, idx) => (
                      <div key={idx} className="gd-reach-row">
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <Link
                  href="/ghats"
                  className="gd-btn gd-btn-primary gd-btn-full"
                >
                  Explore Other Ghats
                </Link>
              </div>

              {/* Highlight Tip / Desk Dark Card */}
              {ghat.tipCard && (
                <div className="gd-widget gd-tip-card">
                  {ghat.tipCard.eyebrow && (
                    <span className="gd-tip-eyebrow">
                      {ghat.tipCard.eyebrow}
                    </span>
                  )}
                  <h3 className="gd-tip-title">{ghat.tipCard.title}</h3>
                  <p className="gd-tip-text">{ghat.tipCard.description}</p>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Bottom Section: Other Sacred Ghats */}
        {otherGhats.length > 0 && (
          <section
            className="gd-related-section"
            aria-label="Other sacred ghats"
          >
            <div className="gd-related-header">
              <h2 className="gd-related-title">Other sacred ghats</h2>
              <Link href="/ghats" className="gd-related-link">
                <span>View all {totalGhats} ghats</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="gd-related-grid">
              {otherGhats.map((item) => {
                const itemMapsUrl = item.mapsQuery
                  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      item.mapsQuery,
                    )}`
                  : `/ghats/${item.slug}`;

                return (
                  <article key={item.slug} className="gd-related-card">
                    <div className="gd-related-media">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="gd-related-img"
                      />
                      <span className="gd-related-badge">Sacred Ghat</span>
                    </div>
                    <div className="gd-related-body">
                      <h3 className="gd-related-name">
                        <Link href={`/ghats/${item.slug}`}>{item.name}</Link>
                      </h3>
                      <p className="gd-related-desc">{item.summary}</p>
                      <a
                        href={itemMapsUrl}
                        target={item.mapsQuery ? "_blank" : undefined}
                        rel={item.mapsQuery ? "noopener noreferrer" : undefined}
                        className="gd-btn gd-btn-primary gd-btn-sm"
                      >
                        Get Directions
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

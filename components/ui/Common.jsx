"use client";

import {
  Wifi,
  AirVent,
  WavesVertical,
  SquareParking,
  DoorClosedCog,
  HousePlug,
} from "lucide-react";

const ICON_MAP = {
  wifi: Wifi,
  ac: AirVent,
  "hot water": WavesVertical,
  parking: SquareParking,
  "room service": DoorClosedCog,
  generator: HousePlug,
};

// Map common canonical aliases (English, Hindi, Marathi) as safety fallback
const KEY_ALIASES = {
  wifi: "wifi",
  "wi-fi": "wifi",
  वाईफाई: "wifi",
  वायफाय: "wifi",
  ac: "ac",
  एसी: "ac",
  "hot water": "hot water",
  "गर्म पानी": "hot water",
  "गरम पाणी": "hot water",
  parking: "parking",
  पार्किंग: "parking",
  "room service": "room service",
  "रूम सर्विस": "room service",
  "रूम सर्व्हिस": "room service",
  generator: "generator",
  जनरेटर: "generator",
  "जनरेटर / पावर बैकअप": "generator",
};

const normalizeText = (str) =>
  String(str || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

function resolveIcon(canonicalKey, displayValue) {
  const fromKey =
    KEY_ALIASES[normalizeText(canonicalKey)] || normalizeText(canonicalKey);
  if (fromKey && ICON_MAP[fromKey]) return ICON_MAP[fromKey];
  const fromVal =
    KEY_ALIASES[normalizeText(displayValue)] || normalizeText(displayValue);
  return ICON_MAP[fromVal] || null;
}

/**
 * Displays amenity list items with icons matched against canonical English keys
 * so icons continue working when labels are translated into Hindi or Marathi.
 *
 * Accepts:
 * - list: string[] or Array<{ key?: string, label: string }>
 * - keys: optional parallel string[] of canonical English keys
 */
export const IconCheckList = ({ list = [], keys = [] }) => {
  if (!Array.isArray(list) || list.length === 0) return null;

  return (
    <div className="icon-check-list">
      <ul className="check-list-grid">
        {list.map((entry, i) => {
          const label =
            typeof entry === "object" && entry !== null ? entry.label : entry;
          const key =
            (typeof entry === "object" && entry !== null
              ? entry.key
              : undefined) ??
            keys[i] ??
            label;
          const IconComponent = resolveIcon(key, label);

          return (
            <li key={`${key}-${i}`} className="check-list-grid-item">
              {IconComponent && <IconComponent size={18} aria-hidden="true" />}
              <span>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

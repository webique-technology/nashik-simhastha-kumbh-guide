"use client";

import {
  Wifi,
  AirVent,
  WavesVertical,
  SquareParking, // Note: in newer lucide-react versions, SquareLetterP was renamed to SquareParking
  DoorClosedCog,
  HousePlug,
} from "lucide-react";

const ListIcons = [
  {
    name: "wifi",
    icon: Wifi,
  },
  {
    name: "ac",
    icon: AirVent,
  },
  {
    name: "hot water",
    icon: WavesVertical,
  },
  {
    name: "parking",
    icon: SquareParking,
  },
  {
    name: "room service",
    icon: DoorClosedCog,
  },
  {
    name: "generator",
    icon: HousePlug,
  },
];

// Helper to normalize case and collapse extra spaces (e.g., "  Hot   Water " -> "hot water")
const normalizeText = (str) =>
  String(str || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

export const IconCheckList = ({ list = [] }) => {
  if (!Array.isArray(list) || list.length === 0) return null;

  return (
    <div className="icon-check-list">
      <ul className="check-list-grid">
        {list.map((value, i) => {
          const matched = ListIcons.find(
            (item) => normalizeText(item.name) === normalizeText(value),
          );
          const IconComponent = matched?.icon;

          return (
            <li key={`${value}-${i}`} className="check-list-grid-item">
              {IconComponent && <IconComponent size={18} aria-hidden="true" />}
              <span>{value}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

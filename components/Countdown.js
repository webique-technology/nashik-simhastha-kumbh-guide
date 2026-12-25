"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

function diff(target) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export default function Countdown({ target }) {
  const { t } = useLanguage();
  const [val, setVal] = useState(null);

  useEffect(() => {
    setVal(diff(target));
    const id = setInterval(() => setVal(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = [
    ["days", t("countdown.days"), val?.days],
    ["hours", t("countdown.hours"), val?.hours],
    ["minutes", t("countdown.minutes"), val?.minutes],
    ["seconds", t("countdown.seconds"), val?.seconds],
  ];

  return (
    <div className="countdown" role="timer" aria-label={t("countdown.aria")}>
      {items.map(([key, label, value]) => (
        <div className="countdown__item" key={key}>
          <span className="countdown__num">
            {value == null ? "--" : String(value).padStart(2, "0")}
          </span>
          <span className="countdown__label">{label}</span>
        </div>
      ))}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';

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
  const [t, setT] = useState(null);

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = [
    ['Days', t?.days],
    ['Hours', t?.hours],
    ['Minutes', t?.minutes],
    ['Seconds', t?.seconds],
  ];

  return (
    <div className="countdown" role="timer" aria-label="Countdown to the first Amrit Snan">
      {items.map(([label, value]) => (
        <div className="countdown__item" key={label}>
          <span className="countdown__num">{value == null ? '--' : String(value).padStart(2, '0')}</span>
          <span className="countdown__label">{label}</span>
        </div>
      ))}
    </div>
  );
}

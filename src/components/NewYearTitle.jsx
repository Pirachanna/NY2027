import React, { useMemo } from 'react';

export default function NewYearTitle({ visible, animKey, name = 'Bhuvaneswari' }) {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: `${animKey}-${i}`,
        left: `${6 + Math.random() * 88}%`,
        top: `${8 + Math.random() * 84}%`,
        size: `${2.2 + Math.random() * 4.2}px`,
        delay: `${(Math.random() * 3.8).toFixed(2)}s`,
        dur: `${(2.6 + Math.random() * 2.4).toFixed(2)}s`,
      })),
    [animKey]
  );

  const { label, emoji } = useMemo(() => {
    if (!name) return { label: '', emoji: '' };
    const match = name.match(
      /^(.*?)(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)$/u
    );
    if (!match) return { label: name, emoji: '' };
    return { label: match[1], emoji: match[2] };
  }, [name]);

  return (
    <header className={`ny-title-wrap ${visible ? 'visible' : ''}`} key={animKey}>
      <div className="ny-sparkle-layer" aria-hidden="true">
        {sparkles.map((sp) => (
          <span
            key={sp.id}
            className="ny-title-spark"
            style={{
              left: sp.left,
              top: sp.top,
              width: sp.size,
              height: sp.size,
              '--delay': sp.delay,
              '--dur': sp.dur,
            }}
          />
        ))}
      </div>
      <h1 className="ny-heading">Happy New Year</h1>
      <div className="ny-year-row">
        <span className="ny-year-line" aria-hidden="true" />
        <span className="ny-year">2027</span>
        <span className="ny-year-line right" aria-hidden="true" />
      </div>
      {label && (
        <div className="ny-name-showcase">
          <span className="ny-name-wing left" aria-hidden="true">
            <span className="ny-wing-bar" />
            <span className="ny-wing-gem" />
          </span>
          <p className="ny-name">
            <span className="ny-name-text">{label}</span>
            {emoji && (
              <span className="ny-name-emoji" aria-hidden="true">
                {emoji}
              </span>
            )}
          </p>
          <span className="ny-name-wing right" aria-hidden="true">
            <span className="ny-wing-gem" />
            <span className="ny-wing-bar" />
          </span>
        </div>
      )}
    </header>
  );
}

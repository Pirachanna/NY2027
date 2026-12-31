import React, { useMemo } from 'react';

function StarGlint({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={`ny-glint-star ${className}`} aria-hidden="true">
      <path d="M12 0.8 L14.2 9.8 L23.2 12 L14.2 14.2 L12 23.2 L9.8 14.2 L0.8 12 L9.8 9.8 Z" />
    </svg>
  );
}

/**
 * Ornate delicate filigree crest arch crowning the New Year 2027 title.
 */
function CoutureCrownArch() {
  return (
    <div className="ny-title-crown" aria-hidden="true">
      <svg viewBox="0 0 340 42" className="ny-crown-svg" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="ny-arch-grad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#FFE1A8" stopOpacity="0" />
            <stop offset="28%" stopColor="#FFE4B4" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#FFFDF8" stopOpacity="0.96" />
            <stop offset="72%" stopColor="#F7B3CE" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#F7B3CE" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ny-crown-heart-grad" x1="12%" y1="0%" x2="88%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="48%" stopColor="#FFE1AC" />
            <stop offset="100%" stopColor="#F5A6C5" />
          </linearGradient>
        </defs>
        {/* Outer sweeping arch */}
        <path
          d="M18 32 Q170 -6 322 32"
          fill="none"
          stroke="url(#ny-arch-grad)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Inner delicate twin curve */}
        <path
          d="M54 34 Q170 4 286 34"
          fill="none"
          stroke="url(#ny-arch-grad)"
          strokeWidth="0.65"
          strokeDasharray="3 5"
          strokeLinecap="round"
          opacity="0.78"
        />
        {/* Flanking miniature stars */}
        <path d="M126 17 L127.6 21.4 L132 23 L127.6 24.6 L126 29 L124.4 24.6 L120 23 L124.4 21.4 Z" fill="#FFE7BC" />
        <path d="M214 17 L215.6 21.4 L220 23 L215.6 24.6 L214 29 L212.4 24.6 L208 23 L212.4 21.4 Z" fill="#FFC5DC" />
        <circle cx="96" cy="24" r="1.6" fill="#FFE9C6" opacity="0.88" />
        <circle cx="244" cy="24" r="1.6" fill="#FFC8DE" opacity="0.88" />
        {/* Jewel heart centerpiece */}
        <path
          d="M170 29 C170 29, 159.5 22.1, 159.5 15.6 C159.5 12.1, 162.3 9.7, 165.4 9.7 C167.4 9.7, 169.1 10.7, 170 12.5 C170.9 10.7, 172.6 9.7, 174.6 9.7 C177.7 9.7, 180.5 12.1, 180.5 15.6 C180.5 22.1, 170 29, 170 29 Z"
          fill="url(#ny-crown-heart-grad)"
        />
      </svg>
    </div>
  );
}

/**
 * Curved calligraphic scroll flourish flanking the loved one's name signature.
 */
function SignatureFlourish({ side }) {
  return (
    <svg
      viewBox="0 0 92 22"
      className={`ny-sig-flourish ny-sig-flourish--${side}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`ny-sig-grad-${side}`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#FFE1A8" stopOpacity="0" />
          <stop offset="55%" stopColor="#FFE0AE" stopOpacity="0.84" />
          <stop offset="100%" stopColor="#F8B4CE" stopOpacity="0.96" />
        </linearGradient>
      </defs>
      <path
        d="M2 11 C24 11, 36 3, 56 8 C66 10.5, 72 15, 82 11"
        fill="none"
        stroke={`url(#ny-sig-grad-${side})`}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M16 14 C36 16, 48 18, 66 13"
        fill="none"
        stroke={`url(#ny-sig-grad-${side})`}
        strokeWidth="0.65"
        strokeLinecap="round"
        opacity="0.72"
      />
      <polygon points="86,6.5 90.5,11 86,15.5 81.5,11" fill="#FFECC8" />
      <circle cx="71" cy="11" r="1.4" fill="#FFC5DC" />
    </svg>
  );
}

export default function NewYearTitle({ visible, animKey, name = 'Bhuvaneswari', loveText = '' }) {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: `${animKey}-${i}`,
        left: `${5 + Math.random() * 90}%`,
        top: `${4 + Math.random() * 92}%`,
        size: `${2.2 + Math.random() * 4.4}px`,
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

  const loveParts = useMemo(() => {
    if (!loveText) return { text: '', emoji: '' };
    const match = loveText.match(
      /^(.*?)(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)$/u
    );
    if (!match) return { text: loveText, emoji: '' };
    return { text: match[1], emoji: match[2] };
  }, [loveText]);

  return (
    <header className={`ny-title-wrap ${visible ? 'visible' : ''}`} key={animKey}>
      {/* Soft luminous rose-champagne nebula halo behind the ornate crest */}
      <div className="ny-title-aura" aria-hidden="true" />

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

      {/* Ornate curved filigree crown arch with central heart jewel */}
      <CoutureCrownArch />

      {/* Winged couture headline banner */}
      <div className="ny-heading-ribbon">
        <span className="ny-heading-rail left" aria-hidden="true" />
        <h1 className="ny-heading">Happy New Year</h1>
        <span className="ny-heading-rail right" aria-hidden="true" />
      </div>

      {/* Sculptural 3D metallic 2027 inside delicate orbital stardust arc */}
      <div className="ny-year-row">
        <div className="ny-year-stage">
          <span className="ny-year-orbit ny-year-orbit--outer" aria-hidden="true" />
          <span className="ny-year-orbit ny-year-orbit--inner" aria-hidden="true" />
          <StarGlint className="left" />
          <span className="ny-year-depth" aria-hidden="true">
            2027
          </span>
          <span className="ny-year">2027</span>
          <StarGlint className="right" />
        </div>
      </div>

      {/* Royal monogram signature crest framed by curved filigree scrolls */}
      {label && (
        <div className="ny-name-showcase">
          <SignatureFlourish side="left" />
          <p className="ny-name">
            <span className="ny-name-halo" aria-hidden="true" />
            <span className="ny-name-text">{label}</span>
            {emoji && (
              <span className="ny-name-emoji" aria-hidden="true">
                {emoji}
              </span>
            )}
          </p>
          <SignatureFlourish side="right" />
        </div>
      )}

      {/* Romantic subtitle right below the name */}
      {loveParts.text && (
        <p className="ny-love-sub">
          <span className="ny-love-sub-text">{loveParts.text}</span>
          {loveParts.emoji && (
            <span className="ny-name-emoji ny-love-sub-emoji" aria-hidden="true">
              {loveParts.emoji}
            </span>
          )}
        </p>
      )}
    </header>
  );
}

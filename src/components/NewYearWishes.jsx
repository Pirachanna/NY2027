import React, { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { buildShuffledWishes } from '../utils/wishOrder.js';
import './NewYearWishes.css';

/* Pure love heart emojis only */
const WISH_LOVE_EMOJIS = ['💖', '💞', '💝', '💗', '💓', '💕', '💘', '❤️'];

function pickNextWishLoveEmoji(previousDisplayed, previousForWish) {
  const fresh = WISH_LOVE_EMOJIS.filter(
    (emoji) => emoji !== previousDisplayed && emoji !== previousForWish
  );
  const pool =
    fresh.length > 0
      ? fresh
      : WISH_LOVE_EMOJIS.filter((emoji) => emoji !== previousDisplayed);
  return pool[Math.floor(Math.random() * pool.length)];
}

/* Romantic rose-blush, champagne-gold, peach-rose & pearl-magenta hues */
const WISH_ACCENT_HUES = [342, 34, 328, 18, 352, 28, 318, 40, 336, 12];

const ROTATION_MS = 4500;
const SWAP_MS = 340;

/* Tiny rising stardust sparks launching from the central heart crest on each wish change */
const CREST_SPARKS = [
  { x: '-56px', y: '-50px', delay: '0ms', size: 3.5 },
  { x: '-22px', y: '-68px', delay: '60ms', size: 4.2 },
  { x: '18px', y: '-64px', delay: '30ms', size: 3.8 },
  { x: '54px', y: '-46px', delay: '90ms', size: 3.2 },
  { x: '-2px', y: '-80px', delay: '110ms', size: 4.6 },
];

function MinimalChevron({ direction }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="ny-clasp-chevron"
    >
      {direction === 'prev' ? (
        <polyline points="15 5 8 12 15 19" />
      ) : (
        <polyline points="9 5 16 12 9 19" />
      )}
    </svg>
  );
}

function BannerCrownHeart() {
  return (
    <div className="ny-banner-crest" aria-hidden="true">
      <svg viewBox="0 0 88 22" className="ny-banner-crest-svg">
        <defs>
          <linearGradient id="ny-bc-line" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#ffe4b5" stopOpacity="0" />
            <stop offset="50%" stopColor="#fff7e6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffbad3" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ny-bc-heart" x1="12%" y1="0%" x2="88%" y2="100%">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="46%" stopColor="#ffd8a2" />
            <stop offset="100%" stopColor="#f76fa5" />
          </linearGradient>
        </defs>
        <path d="M2 12 C18 12, 26 4, 34 11" fill="none" stroke="url(#ny-bc-line)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M86 12 C70 12, 62 4, 54 11" fill="none" stroke="url(#ny-bc-line)" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="26" cy="11" r="1.4" fill="#ffe6bc" />
        <circle cx="62" cy="11" r="1.4" fill="#ffbdd7" />
        <path
          d="M44 19.5 C44 19.5, 35 13.5, 35 7.6 C35 4.4, 37.5 2.2, 40.3 2.2 C42 2.2, 43.3 3.2, 44 4.8 C44.7 3.2, 46 2.2, 47.7 2.2 C50.5 2.2, 53 4.4, 53 7.6 C53 13.5, 44 19.5, 44 19.5 Z"
          fill="url(#ny-bc-heart)"
        />
      </svg>
    </div>
  );
}

function BannerSideSwirl({ side }) {
  return (
    <svg
      viewBox="0 0 24 22"
      className={`ny-banner-swirl ny-banner-swirl--${side}`}
      aria-hidden="true"
    >
      <path
        d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z"
        fill="currentColor"
        opacity="0.92"
      />
    </svg>
  );
}

/**
 * Standalone floating Heartbeat ECG Horizon — COMPLETELY SEPARATED from the wish bar
 * with 100% transparent background, ZERO box, ZERO card, ZERO blur container.
 * Uses continuous inline SVG paths (exact shared y=24 baseline inside viewBox height 48)
 * so the ECG line is 100% seamlessly joined with ZERO gaps/breaks at EVERY resolution!
 */
function HeartbeatHorizon({ pulseKey, visible, activeHue }) {
  const heartWaveform =
    'M0 24H12C7 17 11 9 19 9C23.5 9 27 12 28 16.5C29 12 32.5 9 37 9C45 9 49 17 44 24C40 30.5 32 37 28 40C24 37 16 30.5 12 24M44 24H56';

  // 3 seamless joined heartbeat beats across 0..288 on exact vertical center y=24 (of 48)
  const wingPath =
    'M0 24H28L33 19L38 30L45 8L52 32L57 24H124L129 19L134 30L141 8L148 32L153 24H220L225 19L230 30L237 8L244 32L249 24H288';

  return (
    <div
      className={`ny-standalone-ecg ${visible ? 'is-visible' : ''}`}
      aria-hidden="true"
      style={{
        '--ny-wish-hue': `${activeHue}`,
        '--ny-wish-accent': `hsl(${activeHue} 94% 86%)`,
        '--ny-wish-glow': `hsla(${activeHue}, 92%, 72%, 0.9)`,
        '--ny-breath-ms': `${ROTATION_MS}ms`,
      }}
    >
      <div className="ny-horizon">
        <div className="ny-horizon-wing ny-horizon-wing--left">
          <svg
            className="ny-horizon-wing-svg"
            viewBox="0 0 288 48"
            preserveAspectRatio="none"
          >
            <path className="ny-horizon-ecg-echo-svg" d={wingPath} vectorEffect="non-scaling-stroke" />
            <path className="ny-horizon-ecg-base-svg" d={wingPath} vectorEffect="non-scaling-stroke" />
            <path
              className="ny-horizon-ecg-pulse-svg"
              d={wingPath}
              pathLength="100"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <div className="ny-horizon-crest">
          <div className="ny-crest-sparks" key={pulseKey}>
            {CREST_SPARKS.map((sp, idx) => (
              <span
                key={idx}
                className="ny-crest-spark"
                style={{
                  width: `${sp.size}px`,
                  height: `${sp.size}px`,
                  '--sx': sp.x,
                  '--sy': sp.y,
                  '--sd': sp.delay,
                }}
              />
            ))}
          </div>
          <svg className="ny-horizon-heart" viewBox="0 0 56 48" preserveAspectRatio="xMidYMid meet">
            <path className="ny-horizon-heart-echo" d={heartWaveform} pathLength="100" vectorEffect="non-scaling-stroke" />
            <path className="ny-horizon-heart-base" d={heartWaveform} pathLength="100" vectorEffect="non-scaling-stroke" />
            <path className="ny-horizon-heart-trace" d={heartWaveform} pathLength="100" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <div className="ny-horizon-wing ny-horizon-wing--right">
          <svg
            className="ny-horizon-wing-svg"
            viewBox="0 0 288 48"
            preserveAspectRatio="none"
          >
            <path className="ny-horizon-ecg-echo-svg" d={wingPath} vectorEffect="non-scaling-stroke" />
            <path className="ny-horizon-ecg-base-svg" d={wingPath} vectorEffect="non-scaling-stroke" />
            <path
              className="ny-horizon-ecg-pulse-svg ny-horizon-ecg-pulse-svg--out"
              d={wingPath}
              pathLength="100"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <span className="ny-horizon-breath" key={`breath-${pulseKey}`} />
      </div>
    </div>
  );
}

export default function NewYearWishes({ visible = false }) {
  const [wishes] = useState(() => buildShuffledWishes());
  const [messageIndex, setMessageIndex] = useState(0);
  const [activeWishEmoji, setActiveWishEmoji] = useState(
    () => WISH_LOVE_EMOJIS[Math.floor(Math.random() * WISH_LOVE_EMOJIS.length)]
  );
  const [messageVisible, setMessageVisible] = useState(true);

  const messageIndexRef = useRef(0);
  const activeWishEmojiRef = useRef(activeWishEmoji);
  const lastEmojiByWishRef = useRef(new Map([[0, activeWishEmoji]]));
  const switchTimeoutRef = useRef(null);
  const rotationRef = useRef(null);
  const touchStartXRef = useRef(null);

  const stepWish = useCallback(
    (delta) => {
      if (switchTimeoutRef.current) {
        window.clearTimeout(switchTimeoutRef.current);
      }
      setMessageVisible(false);
      switchTimeoutRef.current = window.setTimeout(() => {
        const nextIndex = (messageIndexRef.current + delta + wishes.length) % wishes.length;
        const nextEmoji = pickNextWishLoveEmoji(
          activeWishEmojiRef.current,
          lastEmojiByWishRef.current.get(nextIndex)
        );
        lastEmojiByWishRef.current.set(nextIndex, nextEmoji);
        activeWishEmojiRef.current = nextEmoji;
        messageIndexRef.current = nextIndex;
        setActiveWishEmoji(nextEmoji);
        setMessageIndex(nextIndex);
        setMessageVisible(true);
      }, SWAP_MS);
    },
    [wishes.length]
  );

  const resetAutoRotation = useCallback(() => {
    if (rotationRef.current) window.clearInterval(rotationRef.current);
    rotationRef.current = window.setInterval(() => {
      stepWish(1);
    }, ROTATION_MS);
  }, [stepWish]);

  useEffect(() => {
    if (!visible) return undefined;
    resetAutoRotation();
    return () => {
      if (rotationRef.current) window.clearInterval(rotationRef.current);
      if (switchTimeoutRef.current) window.clearTimeout(switchTimeoutRef.current);
    };
  }, [visible, resetAutoRotation]);

  const handleStepWish = useCallback(
    (delta, e) => {
      if (e) e.stopPropagation();
      stepWish(delta);
      if (visible) resetAutoRotation();
    },
    [stepWish, resetAutoRotation, visible]
  );

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handleStepWish(-1);
      else if (e.key === 'ArrowRight') handleStepWish(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, handleStepWish]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (typeof endX === 'number') {
      const dx = endX - touchStartXRef.current;
      if (Math.abs(dx) > 42) handleStepWish(dx < 0 ? 1 : -1, e);
    }
    touchStartXRef.current = null;
  };

  const currentWish = wishes[messageIndex];
  const wishWords = currentWish.split(' ');
  const isLongWish = currentWish.length > 46;
  const activeHue = WISH_ACCENT_HUES[messageIndex % WISH_ACCENT_HUES.length];

  return (
    <>
      <section
        className={`ny-wish-dock ny-verse-stage ${visible ? 'is-visible' : ''}`}
        aria-label="Romantic New Year 2027 wishes"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          '--ny-wish-hue': `${activeHue}`,
          '--ny-wish-accent': `hsl(${activeHue} 94% 86%)`,
          '--ny-wish-glow': `hsla(${activeHue}, 92%, 72%, 0.86)`,
          '--ny-breath-ms': `${ROTATION_MS}ms`,
        }}
      >
        {/* Screen-reader announcement */}
        <div className="ny-sr-only" aria-live="polite">
          {currentWish}
        </div>

        {/* Remodeled Romantic Velvet-Glass Love Scroll Banner */}
        <div className="ny-verse-row">
          <button
            type="button"
            onClick={(e) => handleStepWish(-1, e)}
            aria-label="Previous wish"
            title="Previous wish"
            className="ny-clasp-btn ny-clasp-btn--prev"
          >
            <span className="ny-clasp-facet" aria-hidden="true" />
            <MinimalChevron direction="prev" />
          </button>

          <div className="ny-verse-mount">
            <BannerCrownHeart />
            <span className="ny-mount-sheen" aria-hidden="true" />
            <BannerSideSwirl side="left" />

            <p
              key={messageIndex}
              className={`ny-verse-text ${messageVisible ? 'is-visible' : ''} ${
                isLongWish ? 'is-long' : ''
              }`}
            >
              {wishWords.map((word, wordIdx) => (
                <Fragment key={`${messageIndex}-${wordIdx}`}>
                  <span
                    className="ny-verse-word"
                    style={{ animationDelay: `${wordIdx * 34}ms` }}
                  >
                    {word}
                  </span>{' '}
                </Fragment>
              ))}
              <span
                className="ny-verse-emoji ny-verse-word"
                style={{ animationDelay: `${wishWords.length * 34}ms` }}
                aria-hidden="true"
              >
                {activeWishEmoji}
              </span>
            </p>

            <BannerSideSwirl side="right" />
          </div>

          <button
            type="button"
            onClick={(e) => handleStepWish(1, e)}
            aria-label="Next wish"
            title="Next wish"
            className="ny-clasp-btn ny-clasp-btn--next"
          >
            <span className="ny-clasp-facet" aria-hidden="true" />
            <MinimalChevron direction="next" />
          </button>
        </div>
      </section>

      {/* COMPLETELY SEPARATED Standalone Floating ECG Ribbon (100% Transparent, NO Box) */}
      <HeartbeatHorizon pulseKey={messageIndex} visible={visible} activeHue={activeHue} />
    </>
  );
}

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

/**
 * Pure uninterrupted full-width Heartbeat ECG Horizon (no buttons on it,
 * no faint centerline through the bends) with a sculpted glowing heart crest.
 */
function HeartbeatHorizon({ pulseKey }) {
  const heartWaveform =
    'M0 24H12C7 17 11 9 19 9C23.5 9 27 12 28 16.5C29 12 32.5 9 37 9C45 9 49 17 44 24C40 30.5 32 37 28 40C24 37 16 30.5 12 24M44 24H56';

  return (
    <div className="ny-horizon" aria-hidden="true">
      <div className="ny-horizon-wing ny-horizon-wing--left">
        <span className="ny-horizon-ecg-base" />
        <span className="ny-horizon-ecg-pulse" />
      </div>

      <div className="ny-horizon-crest">
        <span className="ny-crest-halo" />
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
          <path className="ny-horizon-heart-base" d={heartWaveform} pathLength="100" />
          <path className="ny-horizon-heart-trace" d={heartWaveform} pathLength="100" />
        </svg>
      </div>

      <div className="ny-horizon-wing ny-horizon-wing--right">
        <span className="ny-horizon-ecg-base" />
        <span className="ny-horizon-ecg-pulse" />
      </div>

      {/* Silent hypnotic 4.5s liquid-gold breath synced to wish changes (no timer text) */}
      <span className="ny-horizon-breath" key={`breath-${pulseKey}`} />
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
      {/* Whisper-soft radial glow melting directly into the dark water */}
      <div className="ny-verse-aura" aria-hidden="true" />

      {/* Screen-reader announcement */}
      <div className="ny-sr-only" aria-live="polite">
        {currentWish}
      </div>

      {/* Row 1: Faceted diamond jewel clasps sitting right on the SIDES of the wish */}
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

        {/* Illuminated open-air corner-bracket love verse — ALL words exact SAME size */}
        <div className="ny-verse-mount">
          <span className="ny-bracket ny-bracket--tl" aria-hidden="true" />
          <span className="ny-bracket ny-bracket--tr" aria-hidden="true" />
          <span className="ny-bracket ny-bracket--bl" aria-hidden="true" />
          <span className="ny-bracket ny-bracket--br" aria-hidden="true" />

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

      {/* Row 2: Dedicated uninterrupted full-width Heartbeat ECG Horizon (no buttons on it) */}
      <HeartbeatHorizon pulseKey={messageIndex} />
    </section>
  );
}

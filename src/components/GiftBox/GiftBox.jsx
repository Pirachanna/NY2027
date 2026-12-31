import { useEffect, useRef, useState } from 'react';
import AtmosphereLayer from './AtmosphereLayer.jsx';
import PBHeartLogo from '../PBHeartLogo.tsx';
import { playBoxRevealChime, playRibbonChime } from './giftChime.js';
import GIFTBOX_BACKDROP_SRC from '../../assets/images/ny_gift_bg_landscape.jpg';
import GIFTBOX_BACKDROP_PORTRAIT_SRC from '../../assets/images/ny_gift_bg_portrait.jpg';
import './GiftBox.css';

const RISING_SPARKLES = [
  { x: '-148px', y: '-190px', size: 4.5, delay: '0.04s', color: '#F7FAFF' },
  { x: '132px', y: '-206px', size: 4, delay: '0.1s', color: '#D8E5FF' },
  { x: '-78px', y: '-252px', size: 5.5, delay: '0.16s', color: '#F6EBD4' },
  { x: '72px', y: '-234px', size: 4, delay: '0.08s', color: '#FFFFFF' },
  { x: '-18px', y: '-276px', size: 5, delay: '0.2s', color: '#C6D9FF' },
  { x: '28px', y: '-196px', size: 3.5, delay: '0.14s', color: '#EAF1FF' },
  { x: '-110px', y: '-152px', size: 4, delay: '0.26s', color: '#CFC4FA' },
  { x: '112px', y: '-160px', size: 4, delay: '0.2s', color: '#B4CEFF' },
  { x: '-46px', y: '-212px', size: 3.5, delay: '0.28s', color: '#FFFFFF' },
  { x: '52px', y: '-258px', size: 4.5, delay: '0.22s', color: '#F6EBD4' },
  { x: '-158px', y: '-134px', size: 3, delay: '0.32s', color: '#F6EBD4' },
  { x: '154px', y: '-140px', size: 3.5, delay: '0.28s', color: '#B8D0FF' },
  { x: '0px', y: '-224px', size: 4, delay: '0.12s', color: '#F7FAFF' },
  { x: '-94px', y: '-268px', size: 3, delay: '0.24s', color: '#CFC4FA' },
];

/**
 * Shared SVG gradient definitions for the couture 2-loop opaline-silver &
 * starlight-champagne silk bow with a faceted moonstone clasp brooch.
 */
function RomanticSilkBowDefs() {
  return (
    <svg width="0" height="0" className="p6-svg-defs" aria-hidden="true">
      <defs>
        <pattern id="p6-silk-weave" width="3" height="3" patternUnits="userSpaceOnUse">
          <path
            d="M0 1.5 H3 M1.5 0 V3"
            stroke="#FFFFFF"
            strokeWidth="0.28"
            strokeOpacity="0.16"
          />
        </pattern>

        {/* Primary front sweeping rose-champagne & blush-ivory silk wings */}
        <linearGradient id="p6-wing-front-l" x1="10%" y1="6%" x2="90%" y2="96%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="22%" stopColor="#FFE9DA" />
          <stop offset="50%" stopColor="#F4B2C2" />
          <stop offset="78%" stopColor="#C44E78" />
          <stop offset="100%" stopColor="#4A0E30" />
        </linearGradient>
        <linearGradient id="p6-wing-front-r" x1="90%" y1="6%" x2="10%" y2="96%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="22%" stopColor="#FFE9DA" />
          <stop offset="50%" stopColor="#F2A9BC" />
          <stop offset="78%" stopColor="#BD4772" />
          <stop offset="100%" stopColor="#430C2B" />
        </linearGradient>

        {/* Deep ruby-rose & velvet plum back silk folds */}
        <linearGradient id="p6-wing-back-l" x1="6%" y1="0%" x2="94%" y2="100%">
          <stop offset="0%" stopColor="#FFDCE4" />
          <stop offset="38%" stopColor="#E0729B" />
          <stop offset="76%" stopColor="#7C1D4B" />
          <stop offset="100%" stopColor="#28061C" />
        </linearGradient>
        <linearGradient id="p6-wing-back-r" x1="94%" y1="0%" x2="6%" y2="100%">
          <stop offset="0%" stopColor="#FFDCE4" />
          <stop offset="38%" stopColor="#D96A94" />
          <stop offset="76%" stopColor="#751946" />
          <stop offset="100%" stopColor="#240518" />
        </linearGradient>

        <linearGradient id="p6-wing-hollow-l" x1="0%" y1="15%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#801D4C" />
          <stop offset="52%" stopColor="#3B0A25" />
          <stop offset="100%" stopColor="#16020F" />
        </linearGradient>
        <linearGradient id="p6-wing-hollow-r" x1="100%" y1="15%" x2="0%" y2="85%">
          <stop offset="0%" stopColor="#801D4C" />
          <stop offset="52%" stopColor="#3B0A25" />
          <stop offset="100%" stopColor="#16020F" />
        </linearGradient>

        {/* Champagne-pearl specular sheen */}
        <linearGradient id="p6-silk-sheen" x1="0%" y1="0%" x2="100%" y2="70%">
          <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.98" />
          <stop offset="44%" stopColor="#FFE0BE" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#F08CB0" stopOpacity="0" />
        </linearGradient>

        {/* Graceful swallowtail silk streamers with rose-gold piping */}
        <linearGradient id="p6-tail-silk-l" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5C1238" />
          <stop offset="16%" stopColor="#F0B5A8" />
          <stop offset="50%" stopColor="#FFF5ED" />
          <stop offset="84%" stopColor="#E69EB0" />
          <stop offset="100%" stopColor="#4F0E30" />
        </linearGradient>
        <linearGradient id="p6-tail-silk-r" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4F0E30" />
          <stop offset="16%" stopColor="#E69EB0" />
          <stop offset="50%" stopColor="#FFF5ED" />
          <stop offset="84%" stopColor="#F0B5A8" />
          <stop offset="100%" stopColor="#5C1238" />
        </linearGradient>
        <linearGradient id="p6-tail-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1D0312" stopOpacity="0.88" />
          <stop offset="22%" stopColor="#480C2B" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#480C2B" stopOpacity="0" />
        </linearGradient>

        {/* Center silk knot + faceted ruby-rose heart brooch */}
        <linearGradient id="p6-knot-silk" x1="8%" y1="0%" x2="92%" y2="100%">
          <stop offset="0%" stopColor="#61133A" />
          <stop offset="24%" stopColor="#F0A5B6" />
          <stop offset="50%" stopColor="#FFFBF6" />
          <stop offset="76%" stopColor="#E094A8" />
          <stop offset="100%" stopColor="#4E0D2E" />
        </linearGradient>
        <radialGradient id="p6-pearl-gem" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="30%" stopColor="#FFD2DE" />
          <stop offset="68%" stopColor="#E63974" />
          <stop offset="100%" stopColor="#6E0A33" />
        </radialGradient>
        <linearGradient id="p6-brooch-bezel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="48%" stopColor="#FFD89B" />
          <stop offset="100%" stopColor="#E884A8" />
        </linearGradient>

        <clipPath id="p6-knot-pill-clip">
          <rect x="13" y="5" width="34" height="44" rx="14" />
        </clipPath>
      </defs>
    </svg>
  );
}

/**
 * Keeps trailing emoji crisp and upright inside italic serif gift-box headings.
 */
function renderWithTrailingEmoji(text) {
  if (!text) return text;
  const match = text.match(
    /^(.*?)(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)$/u
  );
  if (!match) return text;
  return (
    <>
      {match[1]}
      <span className="ms-gift-emoji" aria-hidden="true">
        {match[2]}
      </span>
    </>
  );
}

/**
 * Midnight Atelier Jewel Keepsake 3D Gift Box.
 * @param {object} [props]
 * @param {string} [props.title]
 * @param {string} [props.eyebrow]
 * @param {string} [props.invitationText]
 * @param {string} [props.untyingText]
 * @param {string} [props.openingText]
 * @param {string} [props.buttonLabel]
 * @param {string} [props.hintText]
 * @param {string} [props.watchText]
 * @param {string} [props.sealMonogram]
 * @param {string} [props.sealLabel]
 * @param {boolean} [props.showAtmosphere]
 * @param {boolean} [props.enableSound]
 * @param {boolean} [props.fadeOutOnComplete]
 * @param {number} [props.resetKey]
 * @param {(stage: 'closed' | 'untying' | 'opening' | 'opened') => void} [props.onStageChange]
 * @param {() => void} [props.onOpenComplete]
 * @param {import('react').ReactNode} [props.children]
 */
export default function GiftBox({
  title = 'Midnight Surprise',
  eyebrow = '',
  invitationText = 'Something special is waiting for you...',
  untyingText = '',
  openingText = '',
  buttonLabel = 'Open Your Surprise',
  hintText = '',
  watchText = '',
  sealMonogram = 'PB',
  sealLabel = 'For You',
  showAtmosphere = true,
  enableSound = false,
  fadeOutOnComplete = false,
  resetKey = 0,
  onStageChange = undefined,
  onOpenComplete = undefined,
  children = null,
} = {}) {
  const [stage, setStage] = useState('closed');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [backdropReady, setBackdropReady] = useState(true);
  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(orientation: portrait)').matches
      : false
  );
  const [previousResetKey, setPreviousResetKey] = useState(resetKey);
  const timersRef = useRef([]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(orientation: portrait)');
    const syncOrientation = () => setIsPortrait(mq.matches);
    mq.addEventListener('change', syncOrientation);
    window.addEventListener('resize', syncOrientation);
    return () => {
      mq.removeEventListener('change', syncOrientation);
      window.removeEventListener('resize', syncOrientation);
    };
  }, []);

  if (resetKey !== previousResetKey) {
    setPreviousResetKey(resetKey);
    if (resetKey > 0) {
      setTilt({ x: 0, y: 0 });
      setStage('closed');
    }
  }

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (resetKey > 0) {
      clearTimers();
      if (onStageChange) onStageChange('closed');
    }
  }, [resetKey, onStageChange]);

  const updateStage = (nextStage) => {
    setStage(nextStage);
    if (onStageChange) onStageChange(nextStage);
  };

  const handleOpenSurprise = () => {
    if (stage !== 'closed') return;
    clearTimers();
    setTilt({ x: 0, y: 0 });

    // Stage 2: Untie couture silk bow & satin ribbons
    updateStage('untying');
    playRibbonChime(enableSound);

    // Stage 3: Lift & hinge open the obsidian-sapphire jewel box lid
    const openTimer = window.setTimeout(() => {
      updateStage('opening');
      playBoxRevealChime(enableSound);
    }, 1250);

    // Stage 4: Transition cleanly to the BirthdayReveal stage
    const completeTimer = window.setTimeout(() => {
      updateStage('opened');
      if (onOpenComplete) onOpenComplete();
    }, 3050);

    timersRef.current = [openTimer, completeTimer];
  };

  const handlePointerMove = (e) => {
    if (stage !== 'closed') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-ny * 8).toFixed(2)),
      y: Number((nx * 14).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const isClosed = stage === 'closed';
  const isUntied = stage === 'untying' || stage === 'opening' || stage === 'opened';
  const isLidOpen = stage === 'opening' || stage === 'opened';

  const rigTransform = isLidOpen
    ? 'rotateX(-18deg) rotateY(-20deg) translateY(22px)'
    : stage === 'untying'
      ? 'rotateX(-15deg) rotateY(-24deg) translateY(4px)'
      : `rotateX(${-16 + tilt.x}deg) rotateY(${-27 + tilt.y}deg)`;

  const stageCaption =
    stage === 'closed'
      ? invitationText
      : stage === 'untying'
        ? untyingText
        : openingText;

  const shouldShowChildren = stage === 'opened' && Boolean(children);

  return (
    <div className="ms-gift-root p6-gift-root">
      {!shouldShowChildren && (
        <div
          aria-hidden="true"
          className={`ms-gift-backdrop ${isLidOpen ? 'ms-gift-backdrop--lit' : ''}`}
        >
          {backdropReady && (
            <img
              key={isPortrait ? 'gift-portrait' : 'gift-landscape'}
              src={isPortrait ? GIFTBOX_BACKDROP_PORTRAIT_SRC : GIFTBOX_BACKDROP_SRC}
              alt=""
              referrerPolicy="no-referrer"
              className="ms-gift-backdrop-img"
              onError={() => setBackdropReady(false)}
            />
          )}
          <div className="ms-gift-backdrop-scrim" />
        </div>
      )}

      {showAtmosphere && (
        <AtmosphereLayer illuminated={isLidOpen && !shouldShowChildren} showPetals={true} />
      )}

      {shouldShowChildren ? (
        <div className="ms-gift-stage ms-gift-stage--children">{children}</div>
      ) : (
        <div
          className={`ms-gift-stage ${
            stage === 'opened' && fadeOutOnComplete ? 'ms-gift-stage--fading' : ''
          }`}
        >
          {(eyebrow || title) && (
            <div className={`ms-gift-header ${!isClosed ? 'ms-gift-header--hidden' : ''}`}>
              <div className="p6-title-ornament" aria-hidden="true">
                <span className="p6-ornament-line" />
                <span className="p6-ornament-star" />
                <svg viewBox="0 0 24 22" className="p6-ornament-heart" aria-hidden="true">
                  <defs>
                    <linearGradient id="p6-orn-heart-gold" x1="15%" y1="0%" x2="85%" y2="100%">
                      <stop offset="0%" stopColor="#FFFDF6" />
                      <stop offset="48%" stopColor="#FFE0A8" />
                      <stop offset="100%" stopColor="#F4A5C2" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z"
                    fill="url(#p6-orn-heart-gold)"
                  />
                </svg>
                <span className="p6-ornament-star" />
                <span className="p6-ornament-line" />
              </div>
              {eyebrow && <p className="ms-gift-eyebrow">{eyebrow}</p>}
              {title && <h1 className="ms-gift-title">{renderWithTrailingEmoji(title)}</h1>}
            </div>
          )}

          {/* Centerpiece 3D Midnight Atelier Jewel Keepsake Box */}
          <div className="ms-gift-box-slot">
            <div
              className="ms-box-wrapper"
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
            >
              {/* Soft Moonbeam Volumetric Light Burst */}
              <div
                aria-hidden="true"
                className={`ms-box-magic-beam ${isLidOpen ? 'ms-box-magic-beam--active' : ''}`}
              />

              {/* Subtle Heart-Shaped Romantic Halo Behind the Casket */}
              <div aria-hidden="true" className="p6-box-back-halo" />
              <div aria-hidden="true" className="p6-box-heart-aura">
                <svg viewBox="0 0 200 182" className="p6-aura-heart-svg">
                  <path
                    d="M100 168 C52 136, 14 102, 14 62 C14 28, 42 12, 68 15 C84 17, 95 27, 100 38 C105 27, 116 17, 132 15 C158 12, 186 28, 186 62 C186 102, 148 136, 100 168 Z"
                    fill="none"
                    stroke="url(#p6-aura-stroke)"
                    strokeWidth="1.6"
                  />
                  <defs>
                    <linearGradient id="p6-aura-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffe4b5" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#ff9ec2" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#ffe4b5" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div aria-hidden="true" className="p6-orbit-ring" />

              {/* Rising Enchanted Sparkles */}
              {isLidOpen && (
                <div aria-hidden="true" className="ms-rising-sparkles">
                  {RISING_SPARKLES.map((spark, index) => (
                    <span
                      key={index}
                      className={`ms-rising-sparkle ${
                        stage === 'opened' ? 'ms-rising-sparkle--loop' : ''
                      }`}
                      style={{
                        width: `${spark.size}px`,
                        height: `${spark.size}px`,
                        backgroundColor: spark.color,
                        boxShadow: `0 0 ${spark.size * 3.8}px ${spark.color}`,
                        '--spark-x': spark.x,
                        '--spark-y': spark.y,
                        '--spark-delay': spark.delay,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Levitating Frosted Moon-Glass Keepsake Card */}
              {stage === 'opening' && (
                <div aria-hidden="true" className="ms-rising-seal-card">
                  <div className="ms-rising-seal-badge">
                    {sealMonogram === 'PB' ? (
                      <PBHeartLogo
                        className="ms-pb-logo ms-pb-logo--card"
                        primaryColor="#FFF2D6"
                        accentColor="#F6B8CE"
                      />
                    ) : (
                      sealMonogram
                    )}
                  </div>
                  {sealLabel && (
                    <span className="ms-rising-seal-label">
                      {sealLabel.includes('...') ? (
                        <>
                          {sealLabel.slice(0, sealLabel.indexOf('...'))}
                          <span style={{ letterSpacing: 0, fontStyle: 'normal' }}>
                            {sealLabel.slice(sealLabel.indexOf('...')).replace(/\s+/g, '')}
                          </span>
                        </>
                      ) : (
                        (() => {
                          const match = sealLabel.match(
                            /^(.*?)(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)$/u
                          );
                          if (!match) return sealLabel;
                          return (
                            <>
                              {match[1].trimEnd()}
                              <span
                                style={{
                                  letterSpacing: 0,
                                  fontStyle: 'normal',
                                  marginLeft: '0.18em',
                                }}
                              >
                                {match[2]}
                              </span>
                            </>
                          );
                        })()
                      )}
                    </span>
                  )}
                </div>
              )}

              {/* Interactive 3D Keepsake Box Stage */}
              <div
                role={isClosed ? 'button' : undefined}
                tabIndex={isClosed ? 0 : -1}
                aria-label={isClosed ? 'Unwrap the velvet birthday gift box' : undefined}
                onClick={handleOpenSurprise}
                onKeyDown={(e) => {
                  if (isClosed && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    handleOpenSurprise();
                  }
                }}
                className={`ms-gift-perspective ${
                  isClosed ? 'ms-gift-perspective--interactive' : ''
                }`}
              >
                <div className="ms-gift-rig" style={{ transform: rigTransform }}>
                  <div className={`ms-gift-float ${isClosed ? '' : 'ms-gift-float--still'}`}>
                    {/* Interior Glowing Opal-Moonlight Chamber */}
                    <div
                      className={`ms-box-interior-cavity ${
                        isLidOpen ? 'ms-box-interior-cavity--lit' : ''
                      }`}
                    />

                    {/* FRONT FACE */}
                    <div className="ms-box-face p6-velvet-body ms-box-face--front">
                      <div className="p6-lid-cast-shadow" />
                      <div className="p6-face-molding" />
                      <div className="p6-velvet-sheen" />
                      <div className="p6-corner-flourish p6-corner-flourish--tl" />
                      <div className="p6-corner-flourish p6-corner-flourish--tr" />
                      <div className="p6-corner-flourish p6-corner-flourish--bl" />
                      <div className="p6-corner-flourish p6-corner-flourish--br" />
                      <div className="ms-box-inner-rim" />
                      <div
                        className={`ms-ribbon-band-v p6-satin-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      {sealMonogram === 'PB' && (
                        <div className="p6-face-medallion" aria-hidden="true">
                          <PBHeartLogo
                            className="ms-pb-logo ms-pb-logo--box"
                            primaryColor="#FFF2D6"
                            accentColor="#F6B8CE"
                            outerStrokeWidth={4.2}
                          />
                        </div>
                      )}
                      <div className="p6-box-foot-trim" />
                    </div>

                    {/* BACK FACE */}
                    <div className="ms-box-face p6-velvet-body ms-box-face--back">
                      <div className="p6-face-molding" />
                      <div
                        className={`ms-ribbon-band-v p6-satin-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      {sealMonogram === 'PB' && (
                        <div className="p6-face-medallion" aria-hidden="true">
                          <PBHeartLogo
                            className="ms-pb-logo ms-pb-logo--box"
                            primaryColor="#FFF2D6"
                            accentColor="#F6B8CE"
                            outerStrokeWidth={4.2}
                          />
                        </div>
                      )}
                      <div className="p6-box-foot-trim" />
                    </div>

                    {/* LEFT FACE */}
                    <div className="ms-box-face p6-velvet-body ms-box-face--left">
                      <div className="p6-lid-cast-shadow" />
                      <div className="p6-face-molding" />
                      <div className="ms-box-inner-rim" />
                      <div
                        className={`ms-ribbon-band-v p6-satin-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      {sealMonogram === 'PB' && (
                        <div className="p6-face-medallion" aria-hidden="true">
                          <PBHeartLogo
                            className="ms-pb-logo ms-pb-logo--box"
                            primaryColor="#FFF2D6"
                            accentColor="#F6B8CE"
                            outerStrokeWidth={4.2}
                          />
                        </div>
                      )}
                      <div className="p6-box-foot-trim" />
                    </div>

                    {/* RIGHT FACE */}
                    <div className="ms-box-face p6-velvet-body ms-box-face--right">
                      <div className="p6-lid-cast-shadow" />
                      <div className="p6-face-molding" />
                      <div className="p6-velvet-sheen p6-velvet-sheen--delayed" />
                      <div className="p6-corner-flourish p6-corner-flourish--tl" />
                      <div className="p6-corner-flourish p6-corner-flourish--tr" />
                      <div className="p6-corner-flourish p6-corner-flourish--bl" />
                      <div className="p6-corner-flourish p6-corner-flourish--br" />
                      <div className="ms-box-inner-rim" />
                      <div
                        className={`ms-ribbon-band-v p6-satin-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      {sealMonogram === 'PB' && (
                        <div className="p6-face-medallion" aria-hidden="true">
                          <PBHeartLogo
                            className="ms-pb-logo ms-pb-logo--box"
                            primaryColor="#FFF2D6"
                            accentColor="#F6B8CE"
                            outerStrokeWidth={4.2}
                          />
                        </div>
                      )}
                      <div className="p6-box-foot-trim" />
                    </div>

                    {/* BOTTOM FACE */}
                    <div className="ms-box-face ms-box-face--bottom" />

                    {/* Sleek Chamfered Obsidian-Silver Plinth */}
                    <div className="p6-plinth-skirt" aria-hidden="true" />

                    {/* HINGED 3D OBSIDIAN-SAPPHIRE LID */}
                    <div
                      className={`ms-lid-hinge ${
                        isLidOpen
                          ? 'ms-lid-hinge--open'
                          : stage === 'untying'
                            ? 'ms-lid-hinge--untying'
                            : 'ms-lid-hinge--closed'
                      }`}
                    >
                      <div className="ms-lid-face p6-velvet-lid ms-lid-face--front">
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div className="p6-lid-pearl-flange" />
                        <div className="p6-lid-clasp" aria-hidden="true">
                          <span className="p6-lid-clasp-gem" />
                        </div>
                      </div>
                      <div className="ms-lid-face p6-velvet-lid ms-lid-face--back">
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div className="p6-lid-pearl-flange" />
                      </div>
                      <div className="ms-lid-face p6-velvet-lid ms-lid-face--left">
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div className="p6-lid-pearl-flange" />
                      </div>
                      <div className="ms-lid-face p6-velvet-lid ms-lid-face--right">
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div className="p6-lid-pearl-flange" />
                      </div>
                      <div className="ms-lid-face p6-velvet-lid p6-velvet-lid--top ms-lid-face--top">
                        <div className="p6-lid-top-border" />
                        <div className="p6-lid-top-filigree" />
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div
                          className={`ms-ribbon-band-lid-h p6-satin-horizontal ${
                            isUntied ? 'ms-ribbon-band-lid-h--loose' : ''
                          }`}
                        />
                      </div>
                      <div className="ms-lid-face ms-lid-face--underside" />

                      {/* SCULPTED 2-LOOP COUTURE OPALINE-SILVER & CHAMPAGNE BOW */}
                      <div className={`ms-bow-stage ${isUntied ? 'ms-bow-untied' : ''}`}>
                        <RomanticSilkBowDefs />
                        <div className="p6-bow-contact-shadow" aria-hidden="true" />

                        {/* Flowing Left Swallowtail Streamer */}
                        <div className="ms-bow-tail ms-bow-tail--left">
                          <svg viewBox="0 0 64 176" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M25 2 C19 42, 11 82, 4 162 L28 134 L50 168 C53 94, 49 44, 42 2 Z"
                              fill="url(#p6-tail-silk-l)"
                              stroke="rgba(245, 230, 200, 0.56)"
                              strokeWidth="0.9"
                            />
                            <path
                              d="M25 2 C19 42, 11 82, 4 162 L28 134 L50 168 C53 94, 49 44, 42 2 Z"
                              fill="url(#p6-silk-weave)"
                            />
                            <path
                              d="M31 8 C26 48, 20 92, 15 142"
                              stroke="#FFFFFF"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.54"
                            />
                            <path
                              d="M25 2 C24 14, 21 26, 19 36 L45 36 C44 24, 43 12, 42 2 Z"
                              fill="url(#p6-tail-shadow)"
                            />
                          </svg>
                        </div>

                        {/* Flowing Right Swallowtail Streamer */}
                        <div className="ms-bow-tail ms-bow-tail--right">
                          <svg viewBox="0 0 64 176" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M22 2 C15 44, 11 94, 14 168 L36 134 L60 162 C53 82, 45 42, 39 2 Z"
                              fill="url(#p6-tail-silk-r)"
                              stroke="rgba(245, 230, 200, 0.56)"
                              strokeWidth="0.9"
                            />
                            <path
                              d="M22 2 C15 44, 11 94, 14 168 L36 134 L60 162 C53 82, 45 42, 39 2 Z"
                              fill="url(#p6-silk-weave)"
                            />
                            <path
                              d="M33 8 C38 48, 44 92, 49 142"
                              stroke="#FFFFFF"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.54"
                            />
                            <path
                              d="M22 2 C21 12, 20 24, 19 36 L45 36 C43 26, 40 14, 39 2 Z"
                              fill="url(#p6-tail-shadow)"
                            />
                          </svg>
                        </div>

                        {/* Upper-Back Layered Couture Silk Wings for Plush 4-Loop Volume */}
                        <div className="ms-bow-loop ms-bow-loop--back-left">
                          <svg viewBox="0 0 156 90" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M150 64 C118 22, 62 6, 26 20 C8 28, 5 52, 24 68 C46 84, 92 82, 148 68 Z"
                              fill="url(#p6-wing-back-l)"
                              stroke="rgba(255, 232, 198, 0.56)"
                              strokeWidth="0.9"
                            />
                            <path
                              d="M142 58 C114 26, 66 14, 34 26 C18 32, 16 44, 24 54 C38 38, 82 28, 142 60 Z"
                              fill="url(#p6-silk-sheen)"
                              opacity="0.72"
                            />
                          </svg>
                        </div>
                        <div className="ms-bow-loop ms-bow-loop--back-right">
                          <svg viewBox="0 0 156 90" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M6 64 C38 22, 94 6, 130 20 C148 28, 151 52, 132 68 C110 84, 64 82, 8 68 Z"
                              fill="url(#p6-wing-back-r)"
                              stroke="rgba(255, 232, 198, 0.56)"
                              strokeWidth="0.9"
                            />
                            <path
                              d="M14 58 C42 26, 90 14, 122 26 C138 32, 140 44, 132 54 C118 38, 74 28, 14 60 Z"
                              fill="url(#p6-silk-sheen)"
                              opacity="0.72"
                            />
                          </svg>
                        </div>

                        {/* Graceful Left Sweeping Silk Wing */}
                        <div className="ms-bow-loop ms-bow-loop--left">
                          <svg viewBox="0 0 156 90" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M150 56 C122 18, 66 5, 28 16 C8 22, 3 44, 16 62 C32 82, 84 82, 148 64 Z"
                              fill="url(#p6-wing-back-l)"
                              stroke="rgba(245, 230, 200, 0.52)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M142 58 C108 72, 50 74, 24 56 C13 48, 16 30, 35 25 C64 18, 108 36, 144 54 Z"
                              fill="url(#p6-wing-hollow-l)"
                            />
                            <path
                              d="M150 52 C126 16, 68 4, 28 15 C6 22, 2 47, 17 65 C34 84, 92 84, 149 66 C132 61, 98 58, 68 58 C38 58, 25 49, 30 37 C35 25, 76 28, 150 56 Z"
                              fill="url(#p6-wing-front-l)"
                              stroke="rgba(255, 248, 236, 0.62)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M150 52 C126 16, 68 4, 28 15 C6 22, 2 47, 17 65 C34 84, 92 84, 149 66 C132 61, 98 58, 68 58 C38 58, 25 49, 30 37 C35 25, 76 28, 150 56 Z"
                              fill="url(#p6-silk-weave)"
                            />
                            <path
                              d="M142 49 C114 20, 64 11, 32 19 C17 23, 13 36, 20 46 C32 30, 74 22, 142 52 Z"
                              fill="url(#p6-silk-sheen)"
                            />
                            <path
                              d="M148 53 Q125 47 104 46 M148 59 Q124 60 100 62"
                              stroke="#1B2E58"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.54"
                            />
                          </svg>
                        </div>

                        {/* Graceful Right Sweeping Silk Wing */}
                        <div className="ms-bow-loop ms-bow-loop--right">
                          <svg viewBox="0 0 156 90" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M6 56 C34 18, 90 5, 128 16 C148 22, 153 44, 140 62 C124 82, 72 82, 8 64 Z"
                              fill="url(#p6-wing-back-r)"
                              stroke="rgba(245, 230, 200, 0.52)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M14 58 C48 72, 106 74, 132 56 C143 48, 140 30, 121 25 C92 18, 48 36, 12 54 Z"
                              fill="url(#p6-wing-hollow-r)"
                            />
                            <path
                              d="M6 52 C30 16, 88 4, 128 15 C150 22, 154 47, 139 65 C122 84, 64 84, 7 66 C24 61, 58 58, 88 58 C118 58, 131 49, 126 37 C121 25, 80 28, 6 56 Z"
                              fill="url(#p6-wing-front-r)"
                              stroke="rgba(255, 248, 236, 0.62)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M6 52 C30 16, 88 4, 128 15 C150 22, 154 47, 139 65 C122 84, 64 84, 7 66 C24 61, 58 58, 88 58 C118 58, 131 49, 126 37 C121 25, 80 28, 6 56 Z"
                              fill="url(#p6-silk-weave)"
                            />
                            <path
                              d="M14 49 C42 20, 92 11, 124 19 C139 23, 143 36, 136 46 C124 30, 82 22, 14 52 Z"
                              fill="url(#p6-silk-sheen)"
                            />
                            <path
                              d="M8 53 Q31 47 52 46 M8 59 Q32 60 56 62"
                              stroke="#1B2E58"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.54"
                            />
                          </svg>
                        </div>

                        {/* Pillowy Silk Knot with Faceted Moonstone-Champagne Brooch */}
                        <div className="ms-bow-knot">
                          <svg viewBox="0 0 60 54" className="ms-bow-svg" aria-hidden="true">
                            <rect
                              x="13"
                              y="5"
                              width="34"
                              height="44"
                              rx="14"
                              fill="url(#p6-knot-silk)"
                              stroke="rgba(245, 230, 200, 0.64)"
                              strokeWidth="0.9"
                            />
                            <g clipPath="url(#p6-knot-pill-clip)">
                              <rect x="10" y="0" width="40" height="54" fill="url(#p6-silk-weave)" />
                              <path
                                d="M10 18 Q30 28 50 14"
                                stroke="#1A2E58"
                                strokeWidth="1.25"
                                fill="none"
                                opacity="0.42"
                              />
                              <path
                                d="M10 34 Q30 26 50 38"
                                stroke="#1A2E58"
                                strokeWidth="1.15"
                                fill="none"
                                opacity="0.38"
                              />
                              <ellipse
                                cx="30"
                                cy="14"
                                rx="12"
                                ry="5"
                                fill="#FFFFFF"
                                opacity="0.48"
                              />
                            </g>
                            {/* Faceted Ruby-Rose Heart Jewel Brooch Centerpiece */}
                            <path
                              d="M30 39.5 C30 39.5, 16 30.8, 16 21.8 C16 17.2, 19.6 14, 23.8 14 C26.6 14, 28.8 15.6, 30 17.8 C31.2 15.6, 33.4 14, 36.2 14 C40.4 14, 44 17.2, 44 21.8 C44 30.8, 30 39.5, 30 39.5 Z"
                              fill="url(#p6-pearl-gem)"
                              stroke="url(#p6-brooch-bezel)"
                              strokeWidth="1.9"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M30 36 C30 36, 19.2 29, 19.2 22 C19.2 18.8, 21.6 16.8, 24.4 16.8 C26.5 16.8, 28.4 18, 30 20.4"
                              fill="none"
                              stroke="#FFFFFF"
                              strokeWidth="1.15"
                              strokeLinecap="round"
                              opacity="0.72"
                            />
                            <circle cx="24" cy="20.2" r="2.1" fill="#FFFFFF" opacity="0.92" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reflective Lake Mist Shadow & Soft Starlight Pool */}
              <div
                aria-hidden="true"
                className={`ms-pedestal-shadow ${isLidOpen ? 'ms-pedestal-shadow--lit' : ''}`}
              />
            </div>
          </div>

          {/* Editorial Invitation Copy & Frosted Moon-Glass Clasp Button */}
          <div className="ms-gift-footer">
            {stage !== 'opened' && stageCaption && (
              <p key={stage} className="ms-gift-caption">
                {renderWithTrailingEmoji(stageCaption)}
              </p>
            )}

            <div className="ms-gift-action-wrap">
              {isClosed ? (
                <button
                  type="button"
                  onClick={handleOpenSurprise}
                  className="ms-open-button"
                >
                  <span className="p6-btn-inner-frame" aria-hidden="true" />
                  <span className="ms-open-button-seal" aria-hidden="true">
                    {sealMonogram === 'PB' ? (
                      <PBHeartLogo
                        className="ms-pb-logo ms-pb-logo--button"
                        primaryColor="#FFF2D6"
                        accentColor="#F6B8CE"
                        outerStrokeWidth={5.2}
                      />
                    ) : (
                      sealMonogram
                    )}
                  </span>
                  <span className="p6-btn-heart" aria-hidden="true">
                    <svg viewBox="0 0 24 22" className="p6-btn-heart-svg">
                      <path d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z" />
                    </svg>
                  </span>
                  <span className="p6-open-button-text">{renderWithTrailingEmoji(buttonLabel)}</span>
                  <span className="p6-btn-heart p6-btn-heart--end" aria-hidden="true">
                    <svg viewBox="0 0 24 22" className="p6-btn-heart-svg">
                      <path d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z" />
                    </svg>
                  </span>
                </button>
              ) : stage !== 'opened' && watchText ? (
                <p className="ms-watch-label">{watchText}</p>
              ) : null}
            </div>

            {isClosed && hintText && <p className="ms-hint-text">{hintText}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

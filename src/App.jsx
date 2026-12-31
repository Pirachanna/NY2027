import React, { useCallback, useEffect, useRef, useState } from 'react';
import SkyBackdrop from './components/SkyBackdrop.jsx';
import FireworksCanvas from './components/FireworksCanvas.jsx';
import CoupleStage from './components/CoupleStage.jsx';
import RomanticAtmosphere from './components/RomanticAtmosphere.jsx';
import NewYearTitle from './components/NewYearTitle.jsx';
import NewYearWishes from './components/NewYearWishes.jsx';
import EntryOverlay from './components/EntryOverlay.jsx';
import { soundEngine } from './audio/SoundEngine.js';
import nyGiftBgLandscape from './assets/images/ny_gift_bg_landscape.jpg';
import nyGiftBgPortrait from './assets/images/ny_gift_bg_portrait.jpg';
import { pickFreshNonWishEmojis } from './utils/romanticEmojis.js';

// 👇 Change this name anytime to personalize your wish
const LOVED_ONE_NAME = 'Bhuvaneswari';

export default function App() {
  const [emojis] = useState(() => pickFreshNonWishEmojis());
  const [started, setStarted] = useState(false);
  const [overlayLeaving, setOverlayLeaving] = useState(false);
  const [titleVisible, setTitleVisible] = useState(false);
  const [celebrationKey] = useState(0);

  const [flashState, setFlashState] = useState({
    x: 0.5,
    y: 0.35,
    rgb: [255, 214, 148],
    intensity: 0,
  });

  const fireworksApiRef = useRef(null);
  const flashDecayTimerRef = useRef(null);

  useEffect(() => {
    // Try starting crackers sound immediately for gift-box background.
    // Browsers block Web Audio autoplay until a trusted gesture, so keep listening
    // across click/touchend/pointerdown/keydown until AudioContext is actually running!
    soundEngine.setSfxEnabled(true);
    soundEngine.setSfxVolume(0.36);
    soundEngine.start().catch(() => {});

    const events = ['click', 'touchend', 'pointerdown', 'keydown'];
    const detach = () => {
      events.forEach((ev) => window.removeEventListener(ev, unlockAudio));
    };
    const unlockAudio = async () => {
      await soundEngine.start().catch(() => {});
      soundEngine.setSfxEnabled(true);
      soundEngine.setSfxVolume(0.36);
      if (soundEngine.ctx?.state === 'running') {
        detach();
      }
    };
    events.forEach((ev) => window.addEventListener(ev, unlockAudio, { passive: true }));

    return () => {
      detach();
      if (flashDecayTimerRef.current) clearTimeout(flashDecayTimerRef.current);
    };
  }, []);

  const handleLaunch = useCallback((normX, intensity) => {
    soundEngine.playFireworkLaunch(normX, intensity);
  }, []);

  const handleExplosion = useCallback((normX, size, shellType, isHero) => {
    soundEngine.playFireworkExplosion(normX, size, shellType, isHero);
  }, []);

  const handleFlash = useCallback((payload) => {
    setFlashState((prev) => {
      if (payload.intensity < prev.intensity * 0.65) return prev;
      return payload;
    });
    if (flashDecayTimerRef.current) clearTimeout(flashDecayTimerRef.current);
    flashDecayTimerRef.current = window.setTimeout(() => {
      setFlashState((prev) => ({ ...prev, intensity: 0 }));
    }, 340);
  }, []);

  const handleEnter = useCallback(async () => {
    if (started) return;
    await soundEngine.start();
    soundEngine.setSfxEnabled(true);
    soundEngine.setSfxVolume(0.36);

    setOverlayLeaving(true);
    setStarted(true);

    window.setTimeout(() => setTitleVisible(true), 480);
  }, [started]);

  const handleSceneClick = useCallback(
    (e) => {
      if (!started) return;
      if (e.target.closest?.('.ny-wish-dock')) return;
      if (fireworksApiRef.current) {
        fireworksApiRef.current.launchAt(e.clientX, e.clientY);
      }
    },
    [started]
  );

  return (
    <main className={`ny-scene ${started ? 'is-celebrating' : ''}`} onClick={handleSceneClick}>
      {/* Deep midnight-blue, violet & magenta sky base */}
      <div className="midnight-base" aria-hidden="true" />

      {/* New Year gift-box backdrop placed BEHIND live FireworksCanvas so fireworks burst right in its sky! */}
      {!started && (
        <div className="ny-gift-bg-layer" aria-hidden="true">
          <picture>
            <source media="(orientation: portrait)" srcSet={nyGiftBgPortrait} />
            <img src={nyGiftBgLandscape} alt="" className="ny-gift-bg-img" />
          </picture>
          <div className="ny-gift-bg-scrim" />
        </div>
      )}

      {/* Photorealistic couple — completely hidden until the gift box is opened */}
      <CoupleStage
        visible={started}
        flashState={flashState}
        hasLandscapeBg={true}
        hasPortraitBg={true}
      />

      <SkyBackdrop />

      {/* Continuous animated physics fireworks */}
      <FireworksCanvas
        started={started}
        celebrationKey={celebrationKey}
        onLaunch={handleLaunch}
        onExplosion={handleExplosion}
        onFlash={handleFlash}
        apiRef={fireworksApiRef}
      />

      {/* Floating glowing bokeh motes & occasional romantic glowing hearts */}
      <RomanticAtmosphere started={started} />

      {/* Minimal champagne-gold & rose-pink New Year 2027 wish with editable name & looped emoji */}
      <NewYearTitle
        visible={titleVisible}
        animKey={celebrationKey}
        name={`${LOVED_ONE_NAME}...${emojis.name}`}
        loveText={`I LOVE YOU PONDATIII...${emojis.loveSub}`}
      />

      {/* Rotating romantic New Year wishes with dual Heartbeat ECG (no timer) */}
      <NewYearWishes visible={titleVisible} />

      {/* Soft cinema vignette & delicate film grain */}
      <div className="ny-vignette" aria-hidden="true" />
      <div className="ny-film-grain" aria-hidden="true" />

      {/* GitHub GiftBox entry screen with PB monogram, New Year vibe & looped emoji */}
      <EntryOverlay
        leaving={overlayLeaving}
        onEnter={handleEnter}
        outerTitleEmoji={emojis.outerTitle}
        outerCaptionEmoji={emojis.outerCaption}
        openEmoji={emojis.openButton}
        cardEmoji={emojis.cardLove}
      />
    </main>
  );
}

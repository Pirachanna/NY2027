import React from 'react';

export default function CoupleStage({
  visible = false,
  flashState,
  hasLandscapeBg = false,
  hasPortraitBg = false,
}) {
  const { x = 0.5, y = 0.25, rgb = [255, 214, 148], intensity = 0 } = flashState || {};

  // Atmospheric fireworks sky flash synced to each burst (screen-blended over the real night photo)
  const backGlowStyle = {
    opacity: visible ? Math.min(0.62, intensity * 0.58) : Math.min(0.45, intensity * 0.42),
    background: `radial-gradient(ellipse 56% 46% at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.54) 0%, rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.14) 48%, rgba(0, 0, 0, 0) 78%)`,
  };

  // Subtle colored rim-light glow wrapping softly around the couple's hair and shoulders during hero bursts
  const rimLightStyle = {
    opacity: visible ? Math.min(0.36, intensity * 0.34) : 0,
    background: `radial-gradient(ellipse 46% 52% at 50% 60%, rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.26) 0%, rgba(255, 194, 220, 0.08) 48%, rgba(0, 0, 0, 0) 76%)`,
  };

  return (
    <>
      {/* Photorealistic romantic couple — ONLY revealed after opening the gift box! */}
      {(hasLandscapeBg || hasPortraitBg) && (
        <div className={`couple-stage ${visible ? 'is-revealed' : ''}`} aria-hidden="true">
          <div className="couple-bg-layer">
            <picture>
              {hasPortraitBg && (
                <source
                  media="(orientation: portrait)"
                  srcSet={`${import.meta.env.BASE_URL}images/couple-portrait.jpg`}
                />
              )}
              <img
                src={`${import.meta.env.BASE_URL}images/${hasLandscapeBg ? 'couple-landscape.jpg' : 'couple-portrait.jpg'}`}
                alt="Romantic couple embracing tightly and deeply kissing beneath the New Year 2027 fireworks sky"
                className="couple-bg-img"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className="couple-sky-feather" />
        </div>
      )}

      {/* Dynamic atmospheric sky flash synced to each firework burst */}
      <div className="fw-back-glow" style={backGlowStyle} aria-hidden="true" />

      {/* Soft rim-light bounce synced to fireworks */}
      <div className="couple-rim-light" style={rimLightStyle} aria-hidden="true" />
    </>
  );
}

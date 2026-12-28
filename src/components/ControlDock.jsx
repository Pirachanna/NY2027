import React from 'react';
import {
  Music,
  VolumeX,
  Volume2,
  Sparkles,
  RotateCcw,
  Maximize2,
  Minimize2,
} from 'lucide-react';

export default function ControlDock({
  visible,
  musicEnabled,
  sfxEnabled,
  musicVolume,
  sfxVolume,
  isFullscreen,
  onToggleMusic,
  onToggleSfx,
  onMusicVolume,
  onSfxVolume,
  onReplay,
  onFinale,
  onToggleFullscreen,
}) {
  return (
    <nav
      className={`control-dock ${visible ? 'visible' : ''}`}
      aria-label="Celebration controls"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="dock-group">
        <button
          type="button"
          className={`dock-btn ${musicEnabled ? '' : 'off'}`}
          onClick={onToggleMusic}
          title={musicEnabled ? 'Mute Music' : 'Play Music'}
          aria-pressed={musicEnabled}
        >
          {musicEnabled ? <Music size={15} /> : <VolumeX size={15} />}
          <span className="dock-label">Music</span>
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={musicVolume}
          onChange={(e) => onMusicVolume(parseFloat(e.target.value))}
          className={`dock-slider ${musicEnabled ? '' : 'dimmed'}`}
          aria-label="Music volume"
        />
      </div>

      <span className="dock-divider" aria-hidden="true" />

      <div className="dock-group">
        <button
          type="button"
          className={`dock-btn ${sfxEnabled ? '' : 'off'}`}
          onClick={onToggleSfx}
          title={sfxEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
          aria-pressed={sfxEnabled}
        >
          {sfxEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span className="dock-label">SFX</span>
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={sfxVolume}
          onChange={(e) => onSfxVolume(parseFloat(e.target.value))}
          className={`dock-slider ${sfxEnabled ? '' : 'dimmed'}`}
          aria-label="Sound effects volume"
        />
      </div>

      <span className="dock-divider" aria-hidden="true" />

      <div className="dock-group">
        <button
          type="button"
          className="dock-btn accent"
          onClick={onFinale}
          title="Launch Fireworks Finale"
        >
          <Sparkles size={15} />
          <span className="dock-label">Finale</span>
        </button>
        <button
          type="button"
          className="dock-btn"
          onClick={onReplay}
          title="Replay Celebration"
        >
          <RotateCcw size={15} />
          <span className="dock-label">Replay</span>
        </button>
        <button
          type="button"
          className="dock-btn"
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
        >
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>
      </div>
    </nav>
  );
}

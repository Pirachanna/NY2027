// Web Audio API Cinematic Romantic Soundtrack & Synchronized Fireworks Sound Engine
// 100% real-time procedural synthesis: zero external audio URLs, zero CORS issues, works offline & mobile.

const NOTE_FREQ = {
  // Octave 2
  C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.0, A2: 110.0, Bb2: 116.54, B2: 123.47,
  // Octave 3
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08, B3: 246.94,
  // Octave 4
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
  // Octave 5
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, Bb5: 932.33, B5: 987.77,
  // Octave 6
  C6: 1046.5, D6: 1174.66, E6: 1318.51, F6: 1396.91, G6: 1567.98, A6: 1760.0,
};

// Romantic F major / D minor cinematic film-score progression (16 bars, ~4s per bar = ~64s loop)
const CHORD_SEQUENCE = [
  // Section A — Tender Midnight Wonder
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'E4'], arp: ['F3', 'C4', 'E4', 'A4', 'G4', 'E4', 'C4', 'G3'], melody: [{ beat: 0, note: 'A4', dur: 2.2 }, { beat: 2.5, note: 'C5', dur: 1.4 }] },
  { bass: 'E2', pad: ['E3', 'G3', 'C4', 'E4'], arp: ['E3', 'C4', 'G4', 'C5', 'G4', 'E4', 'C4', 'G3'], melody: [{ beat: 0, note: 'G4', dur: 2.8 }, { beat: 3, note: 'A4', dur: 1.0 }] },
  { bass: 'D2', pad: ['D3', 'F3', 'A3', 'C4'], arp: ['D3', 'A3', 'C4', 'F4', 'E4', 'C4', 'A3', 'F3'], melody: [{ beat: 0, note: 'F4', dur: 1.9 }, { beat: 2, note: 'A4', dur: 1.9 }] },
  { bass: 'Bb2', pad: ['Bb3', 'D4', 'F4', 'A4'], arp: ['Bb2', 'F3', 'A3', 'D4', 'F4', 'D4', 'A3', 'F3'], melody: [{ beat: 0, note: 'D5', dur: 2.0 }, { beat: 2, note: 'C5', dur: 1.1 }, { beat: 3.1, note: 'A4', dur: 0.9 }] },

  { bass: 'A2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['A2', 'F3', 'C4', 'F4', 'A4', 'F4', 'C4', 'A3'], melody: [{ beat: 0, note: 'C5', dur: 2.6 }, { beat: 2.75, note: 'D5', dur: 1.2 }] },
  { bass: 'G2', pad: ['G3', 'Bb3', 'D4', 'F4'], arp: ['G2', 'D3', 'F3', 'Bb3', 'D4', 'Bb3', 'F3', 'D3'], melody: [{ beat: 0, note: 'Bb4', dur: 2.0 }, { beat: 2, note: 'A4', dur: 1.0 }, { beat: 3, note: 'G4', dur: 1.0 }] },
  { bass: 'C2', pad: ['C3', 'G3', 'Bb3', 'F4'], arp: ['C3', 'G3', 'Bb3', 'F4', 'E4', 'Bb3', 'G3', 'C4'], melody: [{ beat: 0, note: 'F4', dur: 1.6 }, { beat: 1.75, note: 'G4', dur: 2.2 }] },
  { bass: 'C2', pad: ['C3', 'G3', 'Bb3', 'E4'], arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'E4', 'C4', 'G3'], melody: [{ beat: 0, note: 'E4', dur: 1.5 }, { beat: 1.75, note: 'G4', dur: 1.1 }, { beat: 3, note: 'C5', dur: 1.2 }] },

  // Section B — Soaring Emotional Swell
  { bass: 'D2', pad: ['D3', 'A3', 'C4', 'F4'], arp: ['D3', 'A3', 'F4', 'A4', 'C5', 'A4', 'F4', 'A3'], melody: [{ beat: 0, note: 'F5', dur: 2.2 }, { beat: 2.25, note: 'E5', dur: 1.6 }], swell: 1.25 },
  { bass: 'Bb2', pad: ['Bb2', 'F3', 'A3', 'D4'], arp: ['Bb2', 'F3', 'D4', 'F4', 'A4', 'F4', 'D4', 'F3'], melody: [{ beat: 0, note: 'D5', dur: 1.8 }, { beat: 2, note: 'F5', dur: 1.9 }], swell: 1.3 },
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'E4'], arp: ['F3', 'C4', 'A4', 'C5', 'E5', 'C5', 'A4', 'C4'], melody: [{ beat: 0, note: 'A5', dur: 2.1 }, { beat: 2.2, note: 'G5', dur: 1.7 }], swell: 1.35 },
  { bass: 'C2', pad: ['C3', 'G3', 'A3', 'E4'], arp: ['C3', 'G3', 'E4', 'G4', 'C5', 'G4', 'E4', 'G3'], melody: [{ beat: 0, note: 'E5', dur: 2.2 }, { beat: 2.5, note: 'D5', dur: 1.4 }], swell: 1.2 },

  { bass: 'G2', pad: ['G3', 'Bb3', 'D4', 'A4'], arp: ['G2', 'D3', 'Bb3', 'D4', 'F4', 'D4', 'Bb3', 'D3'], melody: [{ beat: 0, note: 'D5', dur: 2.2 }, { beat: 2.4, note: 'C5', dur: 1.5 }], swell: 1.15 },
  { bass: 'D2', pad: ['D3', 'F3', 'A3', 'C4'], arp: ['D3', 'A3', 'F4', 'A4', 'D5', 'A4', 'F4', 'A3'], melody: [{ beat: 0, note: 'A4', dur: 1.8 }, { beat: 2, note: 'F4', dur: 1.9 }], swell: 1.05 },
  { bass: 'Bb2', pad: ['Bb2', 'F3', 'A3', 'D4'], arp: ['Bb2', 'F3', 'A3', 'D4', 'F4', 'D4', 'A3', 'F3'], melody: [{ beat: 0, note: 'D5', dur: 1.9 }, { beat: 2, note: 'E5', dur: 1.9 }], swell: 1.12 },
  { bass: 'C2', pad: ['C3', 'G3', 'Bb3', 'E4'], arp: ['C3', 'G3', 'C4', 'F4', 'E4', 'C4', 'G3', 'C4'], melody: [{ beat: 0, note: 'F5', dur: 1.4 }, { beat: 1.5, note: 'E5', dur: 1.4 }, { beat: 3, note: 'C5', dur: 1.4 }], swell: 1.0 },
];

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.reverbNode = null;
    this.reverbSend = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.ambienceGain = null;
    this.noiseBuffer = null;
    this.brownNoiseBuffer = null;

    this.initialized = false;
    this.isPlaying = false;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.musicVolume = 0.72;
    this.sfxVolume = 0.78;

    this.chordIndex = 0;
    this.schedulerTimer = null;
    this.ambienceNodes = null;
    this.barDuration = 4.25; // Tender ~56.5 BPM felt-piano tempo
    this.nextBarTime = 0;
    this.lastBurstTime = 0;
  }

  init() {
    if (this.initialized) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    // Soft mastering compressor so grand finales feel rich & cinematic, never harsh or clipping
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -16;
    this.compressor.knee.value = 20;
    this.compressor.ratio.value = 4;
    this.compressor.attack.value = 0.012;
    this.compressor.release.value = 0.24;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.92;

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.musicEnabled ? this.musicVolume : 0;

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.sfxEnabled ? this.sfxVolume : 0;

    this.ambienceGain = this.ctx.createGain();
    this.ambienceGain.gain.value = this.sfxEnabled ? this.sfxVolume * 0.22 : 0;

    // Lush concert-hall / open-night-sky convolution reverb
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = this._createReverbImpulse(3.2, 2.35);

    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 0.56;

    // Signal graph
    this.musicGain.connect(this.compressor);
    this.sfxGain.connect(this.compressor);
    this.ambienceGain.connect(this.compressor);

    this.reverbSend.connect(this.reverbNode);
    this.reverbNode.connect(this.compressor);

    this.compressor.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    // Pre-generate reusable noise buffers for realistic fireworks & night ambience
    this.noiseBuffer = this._createWhiteNoiseBuffer(3.0);
    this.brownNoiseBuffer = this._createBrownNoiseBuffer(5.0);

    this.initialized = true;
  }

  _createReverbImpulse(duration, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay) * (1 - Math.exp(-i / (rate * 0.018)));
        // Gentle one-pole low-pass damping so tail sounds warm & silky
        const white = Math.random() * 2 - 1;
        prev = prev * 0.58 + white * 0.42;
        data[i] = prev * env * 0.8;
      }
    }
    return impulse;
  }

  _createWhiteNoiseBuffer(seconds) {
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  _createBrownNoiseBuffer(seconds) {
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(2, length, this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.025 * white) / 1.025;
        data[i] = last * 3.1;
      }
    }
    return buf;
  }

  async start() {
    this.init();
    if (!this.ctx) return;

    // Unlock audio on iOS Safari / Android Chrome / Desktop
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Ignore resume failure
      }
    }

    // Play a silent buffer to definitively unlock iOS WebKit audio hardware
    try {
      const unlockBuf = this.ctx.createBuffer(1, 1, 22050);
      const src = this.ctx.createBufferSource();
      src.buffer = unlockBuf;
      src.connect(this.ctx.destination);
      src.start(0);
    } catch {
      // Safe no-op
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    this._startAmbience();

    this.nextBarTime = this.ctx.currentTime + 0.14;
    this.chordIndex = 0;
    this._scheduleLoop();
    this.schedulerTimer = window.setInterval(() => this._scheduleLoop(), 400);
  }

  restartScore() {
    if (!this.ctx || !this.isPlaying) return;
    this.chordIndex = 0;
    this.nextBarTime = this.ctx.currentTime + 0.15;
    this.playMagicalSparkle(1.1);
  }

  stop() {
    this.isPlaying = false;
    if (this.schedulerTimer) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this._stopAmbience();
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = enabled;
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setTargetAtTime(enabled ? this.musicVolume : 0, now, 0.18);
  }

  setMusicVolume(vol) {
    this.musicVolume = Math.max(0, Math.min(1, vol));
    if (!this.ctx || !this.musicGain) return;
    if (this.musicEnabled) {
      this.musicGain.gain.setTargetAtTime(this.musicVolume, this.ctx.currentTime, 0.08);
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
    if (!this.ctx || !this.sfxGain || !this.ambienceGain) return;
    const now = this.ctx.currentTime;
    this.sfxGain.gain.cancelScheduledValues(now);
    this.sfxGain.gain.setTargetAtTime(enabled ? this.sfxVolume : 0, now, 0.12);
    this.ambienceGain.gain.cancelScheduledValues(now);
    this.ambienceGain.gain.setTargetAtTime(enabled ? this.sfxVolume * 0.22 : 0, now, 0.2);
  }

  setSfxVolume(vol) {
    this.sfxVolume = Math.max(0, Math.min(1, vol));
    if (!this.ctx || !this.sfxGain || !this.ambienceGain) return;
    if (this.sfxEnabled) {
      this.sfxGain.gain.setTargetAtTime(this.sfxVolume, this.ctx.currentTime, 0.08);
      this.ambienceGain.gain.setTargetAtTime(this.sfxVolume * 0.22, this.ctx.currentTime, 0.15);
    }
  }

  // ==================== Ambient Distant Celebration Bed ====================
  _startAmbience() {
    if (!this.ctx || this.ambienceNodes) return;

    const src = this.ctx.createBufferSource();
    src.buffer = this.brownNoiseBuffer;
    src.loop = true;

    // Soft night breeze
    const breezeFilter = this.ctx.createBiquadFilter();
    breezeFilter.type = 'lowpass';
    breezeFilter.frequency.value = 340;
    breezeFilter.Q.value = 0.7;

    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.09;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 120;
    lfo.connect(lfoGain);
    lfoGain.connect(breezeFilter.frequency);

    // Subtle distant city/harbor warmth murmur
    const murmurFilter = this.ctx.createBiquadFilter();
    murmurFilter.type = 'bandpass';
    murmurFilter.frequency.value = 520;
    murmurFilter.Q.value = 1.6;
    const murmurGain = this.ctx.createGain();
    murmurGain.gain.value = 0.18;

    const bedGain = this.ctx.createGain();
    bedGain.gain.value = 0.0001;
    bedGain.gain.exponentialRampToValueAtTime(0.42, this.ctx.currentTime + 2.5);

    src.connect(breezeFilter);
    breezeFilter.connect(bedGain);

    src.connect(murmurFilter);
    murmurFilter.connect(murmurGain);
    murmurGain.connect(bedGain);

    bedGain.connect(this.ambienceGain);

    src.start();
    lfo.start();
    this.ambienceNodes = { src, lfo, bedGain };
  }

  _stopAmbience() {
    if (!this.ambienceNodes || !this.ctx) return;
    try {
      this.ambienceNodes.src.stop();
      this.ambienceNodes.lfo.stop();
    } catch {
      // ignore
    }
    this.ambienceNodes = null;
  }

  // ==================== Emotional Soundtrack Scheduler ====================
  _scheduleLoop() {
    if (!this.ctx || !this.isPlaying) return;
    const lookAhead = 1.25;
    while (this.nextBarTime < this.ctx.currentTime + lookAhead) {
      const chord = CHORD_SEQUENCE[this.chordIndex % CHORD_SEQUENCE.length];
      this._playBar(chord, this.nextBarTime);
      this.chordIndex += 1;
      this.nextBarTime += this.barDuration;
    }
  }

  _playBar(chord, startTime) {
    const swell = chord.swell || 1.0;
    const dur = this.barDuration;

    // 1. Warm cello/sub bass foundation
    this._playBass(NOTE_FREQ[chord.bass], startTime, dur * 1.05, 0.16 * swell);

    // 2. Lush cinematic string pad
    chord.pad.forEach((n, idx) => {
      const pan = -0.45 + (idx / Math.max(1, chord.pad.length - 1)) * 0.9;
      this._playStringPad(NOTE_FREQ[n], startTime, dur * 1.15, (0.046 / Math.sqrt(chord.pad.length / 2)) * swell, pan);
    });

    // 3. Flowing intimate felt-piano arpeggio
    const step = dur / 8;
    chord.arp.forEach((n, i) => {
      const humanize = (Math.random() - 0.5) * 0.014;
      const vel = (i === 0 ? 0.16 : i % 2 === 0 ? 0.115 : 0.088) * (0.9 + swell * 0.15);
      const pan = -0.35 + (i / 7) * 0.7;
      this._playFeltPiano(NOTE_FREQ[n], startTime + i * step + humanize, step * 4.2, vel, pan);
    });

    // 4. Singing lyrical piano melody + subtle celesta double on emotional swells
    const beatDur = dur / 4;
    chord.melody.forEach((m) => {
      const t = startTime + m.beat * beatDur + (Math.random() - 0.5) * 0.01;
      const freq = NOTE_FREQ[m.note];
      if (!freq) return;
      this._playFeltPiano(freq, t, m.dur * beatDur * 1.35, 0.195 * swell, 0.08);
      if (swell > 1.1) {
        this._playCelesta(freq * 2, t + 0.015, 2.2, 0.032 * swell, (Math.random() - 0.5) * 0.5);
      }
    });

    // 5. Occasional crystalline music-box twinkle on beat 1 or 3
    if (this.chordIndex % 2 === 0) {
      const highNote = chord.arp[chord.arp.length - 1];
      const f = NOTE_FREQ[highNote];
      if (f) {
        this._playCelesta(f * 2, startTime + beatDur * 2, 2.6, 0.028, 0.35);
      }
    }
  }

  _playFeltPiano(freq, startTime, duration, velocity, pan = 0) {
    const ctx = this.ctx;
    const out = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const panner = this._createPanner(pan);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(4200, freq * 6.5), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(380, freq * 1.75), startTime + duration * 0.75);
    filter.Q.value = 0.65;

    // Warm hammer attack + natural string decay
    out.gain.setValueAtTime(0.0001, startTime);
    out.gain.linearRampToValueAtTime(velocity, startTime + 0.016);
    out.gain.exponentialRampToValueAtTime(velocity * 0.52, startTime + 0.22);
    out.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    // Dual slightly detuned oscillators for rich acoustic piano warmth
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.24;

    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 1.0018, startTime);
    const osc3Gain = ctx.createGain();
    osc3Gain.gain.value = 0.38;

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    osc3.connect(osc3Gain);
    osc3Gain.connect(filter);

    filter.connect(out);
    out.connect(panner);
    panner.connect(this.musicGain);

    // Generous reverb send so piano floats in the midnight sky
    const revTap = ctx.createGain();
    revTap.gain.value = 0.42;
    panner.connect(revTap);
    revTap.connect(this.reverbSend);

    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    osc1.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
    osc3.stop(startTime + duration + 0.05);
  }

  _playStringPad(freq, startTime, duration, volume, pan = 0) {
    const ctx = this.ctx;
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscB.type = 'triangle';
    oscA.frequency.setValueAtTime(freq, startTime);
    oscB.frequency.setValueAtTime(freq * 1.0032, startTime);
    oscA.detune.value = -5;
    oscB.detune.value = 5;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, startTime);
    filter.frequency.linearRampToValueAtTime(1080, startTime + duration * 0.45);
    filter.frequency.linearRampToValueAtTime(480, startTime + duration);
    filter.Q.value = 0.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + duration * 0.34);
    gain.gain.setValueAtTime(volume * 0.92, startTime + duration * 0.68);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const panner = this._createPanner(pan);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.musicGain);

    const revTap = ctx.createGain();
    revTap.gain.value = 0.62;
    panner.connect(revTap);
    revTap.connect(this.reverbSend);

    oscA.start(startTime);
    oscB.start(startTime);
    oscA.stop(startTime + duration + 0.1);
    oscB.stop(startTime + duration + 0.1);
  }

  _playBass(freq, startTime, duration, volume) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const oscWarm = ctx.createOscillator();
    oscWarm.type = 'triangle';
    oscWarm.frequency.setValueAtTime(freq * 2, startTime);
    const warmGain = ctx.createGain();
    warmGain.gain.value = 0.18;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    oscWarm.connect(warmGain);
    warmGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    oscWarm.start(startTime);
    osc.stop(startTime + duration + 0.1);
    oscWarm.stop(startTime + duration + 0.1);
  }

  _playCelesta(freq, startTime, duration, volume, pan = 0) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    osc.type = 'sine';
    overtone.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    overtone.frequency.setValueAtTime(freq * 3.0, startTime);

    const overGain = ctx.createGain();
    overGain.gain.value = 0.12;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const panner = this._createPanner(pan);
    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(panner);
    panner.connect(this.musicGain);

    const revTap = ctx.createGain();
    revTap.gain.value = 0.65;
    panner.connect(revTap);
    revTap.connect(this.reverbSend);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration + 0.05);
  }

  // ==================== Synchronized Realistic Fireworks SFX ====================
  playFireworkLaunch(normX = 0.5, intensity = 0.7) {
    if (!this.ctx || !this.sfxEnabled || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const pan = Math.max(-0.85, Math.min(0.85, (normX - 0.5) * 1.7));
    const panner = this._createPanner(pan);

    // Filtered rising whoosh
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1650 + Math.random() * 550, now + 0.55);
    filter.Q.value = 2.6;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055 * intensity, now + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);

    src.start(now, Math.random() * 1.5, 0.75);

    // Delicate distant rocket whistle (only on ~40% of launches for variety)
    if (Math.random() < 0.42) {
      const whistle = this.ctx.createOscillator();
      whistle.type = 'sine';
      const baseF = 1100 + Math.random() * 520;
      whistle.frequency.setValueAtTime(baseF, now);
      whistle.frequency.exponentialRampToValueAtTime(baseF * 1.85, now + 0.48);

      const wGain = this.ctx.createGain();
      wGain.gain.setValueAtTime(0.0001, now);
      wGain.gain.linearRampToValueAtTime(0.012 * intensity, now + 0.14);
      wGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

      whistle.connect(wGain);
      wGain.connect(panner);
      whistle.start(now);
      whistle.stop(now + 0.58);
    }
  }

  playFireworkExplosion(normX = 0.5, size = 1.0, shellType = 'chrysanthemum', isHero = false) {
    if (!this.ctx || !this.sfxEnabled || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    // Slight throttle to avoid harsh stacking during rapid finales while keeping every burst vivid
    if (now - this.lastBurstTime < 0.055 && !isHero) return;
    this.lastBurstTime = now;

    const clampedSize = Math.max(0.55, Math.min(1.55, size));
    const pan = Math.max(-0.9, Math.min(0.9, (normX - 0.5) * 1.8));
    const panner = this._createPanner(pan);
    panner.connect(this.sfxGain);

    const revSend = this.ctx.createGain();
    revSend.gain.value = isHero ? 0.8 : 0.55;
    panner.connect(revSend);
    revSend.connect(this.reverbSend);

    // 1. Sub-bass pressure thump
    const thump = this.ctx.createOscillator();
    thump.type = 'sine';
    const startPitch = (isHero ? 128 : 108) + Math.random() * 26;
    thump.frequency.setValueAtTime(startPitch, now);
    thump.frequency.exponentialRampToValueAtTime(28, now + 0.42 * clampedSize);

    const thumpGain = this.ctx.createGain();
    const tVol = (isHero ? 0.48 : 0.28) * clampedSize;
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.linearRampToValueAtTime(tVol, now + 0.009);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52 * clampedSize);

    thump.connect(thumpGain);
    thumpGain.connect(panner);
    thump.start(now);
    thump.stop(now + 0.6 * clampedSize);

    // 2. Sharp crisp initial air-crack transient
    const crack = this.ctx.createBufferSource();
    crack.buffer = this.noiseBuffer;
    const crackFilter = this.ctx.createBiquadFilter();
    crackFilter.type = 'bandpass';
    crackFilter.frequency.setValueAtTime(980 + Math.random() * 520, now);
    crackFilter.Q.value = 0.85;

    const crackGain = this.ctx.createGain();
    crackGain.gain.setValueAtTime(0.0001, now);
    crackGain.gain.linearRampToValueAtTime((isHero ? 0.34 : 0.2) * clampedSize, now + 0.006);
    crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24 * clampedSize);

    crack.connect(crackFilter);
    crackFilter.connect(crackGain);
    crackGain.connect(panner);
    crack.start(now, Math.random() * 1.2, 0.32 * clampedSize);

    // 3. Rolling atmospheric distant echo / boom tail
    const boom = this.ctx.createBufferSource();
    boom.buffer = this.brownNoiseBuffer;
    const boomFilter = this.ctx.createBiquadFilter();
    boomFilter.type = 'lowpass';
    boomFilter.frequency.setValueAtTime(isHero ? 680 : 480, now);
    boomFilter.frequency.exponentialRampToValueAtTime(95, now + 1.85 * clampedSize);

    const boomGain = this.ctx.createGain();
    boomGain.gain.setValueAtTime(0.0001, now);
    boomGain.gain.linearRampToValueAtTime((isHero ? 0.36 : 0.22) * clampedSize, now + 0.03);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0 * clampedSize);

    boom.connect(boomFilter);
    boomFilter.connect(boomGain);
    boomGain.connect(panner);
    boom.start(now, Math.random() * 2.0, 2.2 * clampedSize);

    // 4. Sparkling crackle tail (heavier for willow, strobe, palm, chrysanthemum)
    const crackleCount =
      shellType === 'willow' || shellType === 'strobe' || isHero
        ? Math.floor(8 + clampedSize * 6)
        : Math.floor(3 + Math.random() * 4);

    for (let i = 0; i < crackleCount; i++) {
      const delay = 0.16 + Math.random() * 1.05 * clampedSize;
      const pop = this.ctx.createBufferSource();
      pop.buffer = this.noiseBuffer;

      const pFilter = this.ctx.createBiquadFilter();
      pFilter.type = 'highpass';
      pFilter.frequency.value = 2400 + Math.random() * 2800;

      const pGain = this.ctx.createGain();
      const popVol = (0.045 + Math.random() * 0.06) * clampedSize * (1 - delay / (1.8 * clampedSize));
      if (popVol <= 0.005) continue;
      pGain.gain.setValueAtTime(0.0001, now + delay);
      pGain.gain.linearRampToValueAtTime(popVol, now + delay + 0.004);
      pGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.045 + Math.random() * 0.055);

      const pPan = this._createPanner(Math.max(-0.95, Math.min(0.95, pan + (Math.random() - 0.5) * 0.5)));
      pop.connect(pFilter);
      pFilter.connect(pGain);
      pGain.connect(pPan);
      pPan.connect(this.sfxGain);

      pop.start(now + delay, Math.random() * 2.0, 0.12);
    }

    // 5. Soft magical shimmer chime on hero bursts behind the couple
    if (isHero || shellType === 'heart') {
      this.playMagicalSparkle(isHero ? 0.9 : 0.55);
    }
  }

  playMagicalSparkle(intensity = 0.8) {
    if (!this.ctx || !this.sfxEnabled || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const notes = [NOTE_FREQ.C5, NOTE_FREQ.F5, NOTE_FREQ.A5, NOTE_FREQ.C6, NOTE_FREQ.E6, NOTE_FREQ.G6];
    const count = Math.floor(3 + Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const f = notes[Math.floor(Math.random() * notes.length)];
      const t = now + i * 0.065 + Math.random() * 0.04;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.028 * intensity, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3 + Math.random() * 0.5);

      const p = this._createPanner((Math.random() - 0.5) * 1.1);
      osc.connect(g);
      g.connect(p);
      p.connect(this.sfxGain);

      const rev = this.ctx.createGain();
      rev.gain.value = 0.72;
      p.connect(rev);
      rev.connect(this.reverbSend);

      osc.start(t);
      osc.stop(t + 1.9);
    }
  }

  _createPanner(value) {
    if (this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, value));
      return p;
    }
    const g = this.ctx.createGain();
    return g;
  }

  dispose() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.initialized = false;
  }
}

export const soundEngine = new SoundEngine();

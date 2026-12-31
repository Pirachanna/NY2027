// Web Audio API Pure Fireworks / Crackers Sound Engine
// 100% real-time procedural synthesis: zero melody, zero music, zero background hum.

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.reverbNode = null;
    this.reverbSend = null;
    this.sfxGain = null;
    this.noiseBuffer = null;
    this.brownNoiseBuffer = null;

    this.initialized = false;
    this.isPlaying = false;
    this.sfxEnabled = true;
    this.sfxVolume = 0.36;
    this.lastBurstTime = 0;
  }

  init() {
    if (this.initialized) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    // Smooth mastering compressor & limiter so overlapping bursts stay at a comfortable normal level
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -20;
    this.compressor.knee.value = 16;
    this.compressor.ratio.value = 6.0;
    this.compressor.attack.value = 0.006;
    this.compressor.release.value = 0.24;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.55;

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.sfxEnabled ? this.sfxVolume : 0;

    // Open-night-sky convolution reverb for natural firework echo
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = this._createReverbImpulse(2.8, 2.5);

    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 0.52;

    this.sfxGain.connect(this.compressor);
    this.reverbSend.connect(this.reverbNode);
    this.reverbNode.connect(this.compressor);

    this.compressor.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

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
        const env = Math.pow(1 - t, decay) * (1 - Math.exp(-i / (rate * 0.014)));
        const white = Math.random() * 2 - 1;
        prev = prev * 0.52 + white * 0.48;
        data[i] = prev * env * 0.85;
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

    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Ignore resume failure
      }
    }

    // Unlock iOS WebKit audio hardware with a silent 1-sample buffer
    try {
      const unlockBuf = this.ctx.createBuffer(1, 1, 22050);
      const src = this.ctx.createBufferSource();
      src.buffer = unlockBuf;
      src.connect(this.ctx.destination);
      src.start(0);
    } catch {
      // Safe no-op
    }

    this.isPlaying = true;
  }

  stop() {
    this.isPlaying = false;
  }

  // No-op stubs kept for API compatibility
  setMusicEnabled() {}
  setMusicVolume() {}
  playMagicalSparkle() {}
  restartScore() {}

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    this.sfxGain.gain.cancelScheduledValues(now);
    this.sfxGain.gain.setTargetAtTime(enabled ? this.sfxVolume : 0, now, 0.1);
  }

  setSfxVolume(vol) {
    this.sfxVolume = Math.max(0, Math.min(1, vol));
    if (!this.ctx || !this.sfxGain) return;
    if (this.sfxEnabled) {
      this.sfxGain.gain.setTargetAtTime(this.sfxVolume, this.ctx.currentTime, 0.06);
    }
  }

  // ==================== Synchronized Realistic Crackers / Fireworks SFX ====================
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
    filter.frequency.exponentialRampToValueAtTime(1750 + Math.random() * 600, now + 0.52);
    filter.Q.value = 2.5;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.072 * intensity, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);

    src.start(now, Math.random() * 1.5, 0.72);

    // Occasional distant rocket whistle
    if (Math.random() < 0.48) {
      const whistle = this.ctx.createOscillator();
      whistle.type = 'sine';
      const baseF = 1120 + Math.random() * 540;
      whistle.frequency.setValueAtTime(baseF, now);
      whistle.frequency.exponentialRampToValueAtTime(baseF * 1.9, now + 0.46);

      const wGain = this.ctx.createGain();
      wGain.gain.setValueAtTime(0.0001, now);
      wGain.gain.linearRampToValueAtTime(0.015 * intensity, now + 0.12);
      wGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.54);

      whistle.connect(wGain);
      wGain.connect(panner);
      whistle.start(now);
      whistle.stop(now + 0.56);
    }
  }

  playFireworkExplosion(normX = 0.5, size = 1.0, shellType = 'chrysanthemum', isHero = false) {
    if (!this.ctx || !this.sfxEnabled || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    // Throttle rapid overlapping explosions so crackers never get too loud or noisy
    if (now - this.lastBurstTime < (isHero ? 0.14 : 0.24)) return;
    this.lastBurstTime = now;

    const clampedSize = Math.max(0.55, Math.min(1.55, size));
    const pan = Math.max(-0.9, Math.min(0.9, (normX - 0.5) * 1.8));
    const panner = this._createPanner(pan);
    panner.connect(this.sfxGain);

    const revSend = this.ctx.createGain();
    revSend.gain.value = isHero ? 0.72 : 0.48;
    panner.connect(revSend);
    revSend.connect(this.reverbSend);

    // 1. Sub-bass pressure thump
    const thump = this.ctx.createOscillator();
    thump.type = 'sine';
    const startPitch = (isHero ? 132 : 112) + Math.random() * 28;
    thump.frequency.setValueAtTime(startPitch, now);
    thump.frequency.exponentialRampToValueAtTime(28, now + 0.44 * clampedSize);

    const thumpGain = this.ctx.createGain();
    const tVol = (isHero ? 0.28 : 0.18) * clampedSize;
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.linearRampToValueAtTime(tVol, now + 0.008);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52 * clampedSize);

    thump.connect(thumpGain);
    thumpGain.connect(panner);
    thump.start(now);
    thump.stop(now + 0.58 * clampedSize);

    // 2. Sharp crisp cracker snap transient
    const crack = this.ctx.createBufferSource();
    crack.buffer = this.noiseBuffer;
    const crackFilter = this.ctx.createBiquadFilter();
    crackFilter.type = 'bandpass';
    crackFilter.frequency.setValueAtTime(1120 + Math.random() * 640, now);
    crackFilter.Q.value = 0.8;

    const crackGain = this.ctx.createGain();
    crackGain.gain.setValueAtTime(0.0001, now);
    crackGain.gain.linearRampToValueAtTime((isHero ? 0.22 : 0.14) * clampedSize, now + 0.005);
    crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22 * clampedSize);

    crack.connect(crackFilter);
    crackFilter.connect(crackGain);
    crackGain.connect(panner);
    crack.start(now, Math.random() * 1.2, 0.3 * clampedSize);

    // 3. Rolling sky-boom tail
    const boom = this.ctx.createBufferSource();
    boom.buffer = this.brownNoiseBuffer;
    const boomFilter = this.ctx.createBiquadFilter();
    boomFilter.type = 'lowpass';
    boomFilter.frequency.setValueAtTime(isHero ? 720 : 520, now);
    boomFilter.frequency.exponentialRampToValueAtTime(90, now + 1.8 * clampedSize);

    const boomGain = this.ctx.createGain();
    boomGain.gain.setValueAtTime(0.0001, now);
    boomGain.gain.linearRampToValueAtTime((isHero ? 0.2 : 0.13) * clampedSize, now + 0.025);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.95 * clampedSize);

    boom.connect(boomFilter);
    boomFilter.connect(boomGain);
    boomGain.connect(panner);
    boom.start(now, Math.random() * 2.0, 2.1 * clampedSize);

    // 4. Gentle sparkling cracker pops tail
    const crackleCount =
      shellType === 'willow' || shellType === 'strobe' || isHero
        ? Math.floor(6 + clampedSize * 3)
        : Math.floor(3 + Math.random() * 3);

    for (let i = 0; i < crackleCount; i++) {
      const delay = 0.14 + Math.random() * 1.05 * clampedSize;
      const pop = this.ctx.createBufferSource();
      pop.buffer = this.noiseBuffer;

      const pFilter = this.ctx.createBiquadFilter();
      pFilter.type = 'highpass';
      pFilter.frequency.value = 2300 + Math.random() * 3000;

      const pGain = this.ctx.createGain();
      const popVol = (0.06 + Math.random() * 0.075) * clampedSize * (1 - delay / (1.85 * clampedSize));
      if (popVol <= 0.006) continue;
      pGain.gain.setValueAtTime(0.0001, now + delay);
      pGain.gain.linearRampToValueAtTime(popVol, now + delay + 0.003);
      pGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.04 + Math.random() * 0.055);

      const pPan = this._createPanner(
        Math.max(-0.95, Math.min(0.95, pan + (Math.random() - 0.5) * 0.55))
      );
      pop.connect(pFilter);
      pFilter.connect(pGain);
      pGain.connect(pPan);
      pPan.connect(this.sfxGain);

      pop.start(now + delay, Math.random() * 2.0, 0.11);
    }
  }

  _createPanner(value) {
    if (this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, value));
      return p;
    }
    return this.ctx.createGain();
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

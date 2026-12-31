import React, { useEffect, useRef } from 'react';

// Rich romantic fireworks color palettes (RGB triples for fast canvas alpha compositing)
const PALETTES = [
  // Champagne gold & warm amber (signature celebration palette)
  { name: 'gold', colors: [[255, 232, 168], [248, 200, 108], [255, 247, 224], [228, 166, 72]] },
  // Rose pink & champagne
  { name: 'rose', colors: [[255, 162, 196], [242, 102, 158], [255, 224, 186], [255, 240, 246]] },
  // Royal violet & magenta
  { name: 'violet', colors: [[210, 150, 255], [164, 96, 255], [248, 130, 210], [255, 228, 248]] },
  // Celestial sapphire blue & silver
  { name: 'blue', colors: [[138, 198, 255], [96, 152, 255], [228, 240, 255], [255, 226, 168]] },
  // Crimson ruby red & gold
  { name: 'red', colors: [[255, 106, 118], [238, 66, 92], [255, 208, 132], [255, 232, 220]] },
  // Pearl champagne & blush
  { name: 'champagne', colors: [[255, 242, 212], [248, 206, 156], [246, 184, 206], [255, 255, 255]] },
  // Sunset coral & magenta
  { name: 'coral', colors: [[255, 158, 128], [255, 110, 156], [255, 224, 166], [255, 244, 236]] },
];

const SHELL_TYPES = ['chrysanthemum', 'peony', 'willow', 'doubleRing', 'palm', 'strobe', 'heart'];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

export default function FireworksCanvas({
  started,
  celebrationKey,
  onLaunch,
  onExplosion,
  onFlash,
  apiRef,
}) {
  const backCanvasRef = useRef(null);
  const frontCanvasRef = useRef(null);
  const callbacksRef = useRef({ onLaunch, onExplosion, onFlash });

  useEffect(() => {
    callbacksRef.current = { onLaunch, onExplosion, onFlash };
  }, [onLaunch, onExplosion, onFlash]);

  useEffect(() => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!backCanvas || !frontCanvas) return;

    const backCtx = backCanvas.getContext('2d');
    const frontCtx = frontCanvas.getContext('2d');

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTime = performance.now();

    const rockets = [];
    const particles = [];
    const smokePuffs = [];
    const bursts = []; // brief core starburst flash halos

    let autoLaunchTimer = 0.25;
    let finaleQueue = [];
    let isMobile = window.innerWidth < 768;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      [backCanvas, frontCanvas].forEach((c) => {
        c.width = Math.floor(width * dpr);
        c.height = Math.floor(height * dpr);
        c.style.width = `${width}px`;
        c.style.height = `${height}px`;
      });
      backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const launchRocket = ({
      targetX,
      targetY,
      startX,
      palette,
      shellType,
      size = 1.0,
      layer = 'back', // 'back' explodes behind couple, 'front' high atmospheric glow
      isHero = false,
      silent = false,
    } = {}) => {
      const isPortrait = height > width;
      let tx = targetX;
      let ty = targetY;

      // Ironclad safe-corridors: keep ALL rockets AND explosions strictly in LEFT or RIGHT sky lanes!
      // Mathematically prevents any diagonal rocket trail or burst from ever crossing their faces or title!
      if (tx == null || ty == null) {
        const goLeft = Math.random() < 0.5;
        if (goLeft) {
          tx = tx ?? rand(width * 0.06, width * (isPortrait ? 0.25 : 0.28));
        } else {
          tx = tx ?? rand(width * (isPortrait ? 0.75 : 0.72), width * 0.94);
        }
        ty = ty ?? rand(height * 0.08, height * (isPortrait ? 0.25 : 0.42));
      }

      // Clamp automatic/non-user shots strictly outside the center couple + title corridor
      const minLeftMax = width * (isPortrait ? 0.26 : 0.29);
      const minRightStart = width * (isPortrait ? 0.74 : 0.71);
      if (tx > minLeftMax && tx < minRightStart) {
        tx = tx < width * 0.5 ? minLeftMax : minRightStart;
      }

      // Always launch vertically/gently within the SAME outer flank — ZERO cross-center diagonal trails!
      const sx =
        startX ??
        (tx < width * 0.5
          ? rand(width * 0.04, width * (isPortrait ? 0.22 : 0.25))
          : rand(width * (isPortrait ? 0.78 : 0.75), width * 0.96));
      const sy = height + 14;

      const travelTime = rand(0.92, 1.32) * (isHero ? 1.08 : 1.0);
      const gravity = 210;
      const vx = (tx - sx) / travelTime;
      const vy = (ty - sy - 0.5 * gravity * travelTime * travelTime) / travelTime;

      const chosenPalette = palette || pick(PALETTES);
      const chosenType = shellType || pick(SHELL_TYPES);

      rockets.push({
        x: sx,
        y: sy,
        vx,
        vy,
        gravity,
        age: 0,
        fuse: travelTime,
        trail: [],
        palette: chosenPalette,
        shellType: chosenType,
        size,
        layer,
        isHero,
        silent,
      });

      if (!silent && callbacksRef.current.onLaunch) {
        callbacksRef.current.onLaunch(tx / width, isHero ? 1.0 : size * 0.72);
      }
    };

    const spawnSmoke = (x, y, rgb, count, radiusBase, layer) => {
      const maxSmoke = isMobile ? 45 : 90;
      if (smokePuffs.length > maxSmoke) return;
      for (let i = 0; i < count; i++) {
        const ang = rand(0, Math.PI * 2);
        const spd = rand(12, 48);
        smokePuffs.push({
          x: x + Math.cos(ang) * rand(0, 14),
          y: y + Math.sin(ang) * rand(0, 14),
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - rand(6, 18),
          r: radiusBase * rand(0.75, 1.35),
          grow: rand(18, 34),
          life: 0,
          maxLife: rand(1.6, 2.7),
          alpha: rand(0.032, 0.062),
          rgb,
          layer,
        });
      }
    };

    const explode = (rocket) => {
      const { x, y, palette, shellType, size, layer, isHero, silent } = rocket;
      const colors = palette.colors;
      const primary = colors[0];
      const secondary = colors[1];
      const maxParticles = isMobile ? 1050 : 2100;
      if (particles.length > maxParticles) return;

      const scale = Math.min(width, height) / (isMobile ? 540 : 760);
      const speedScale = Math.max(0.72, Math.min(1.38, scale)) * size;
      const countMult = isMobile ? 0.62 : 1.0;

      // Central explosion flash halo
      bursts.push({
        x,
        y,
        r: (isHero ? 260 : 160) * speedScale,
        life: 0,
        maxLife: isHero ? 0.62 : 0.42,
        rgb: primary,
        layer,
        alpha: isHero ? 0.68 : 0.45,
      });

      // Soft lingering smoke cloud
      spawnSmoke(x, y, primary, isHero ? 6 : 4, (isHero ? 42 : 28) * speedScale, layer);

      const addParticle = (p) => {
        particles.push({
          x,
          y,
          trail: [{ x, y }],
          age: 0,
          layer,
          twinklePhase: Math.random() * Math.PI * 2,
          ...p,
        });
      };

      if (shellType === 'heart') {
        const count = Math.floor(82 * countMult * size);
        for (let i = 0; i < count; i++) {
          const t = (i / count) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const spd = rand(8.6, 10.6) * speedScale;
          addParticle({
            vx: hx * spd,
            vy: hy * spd,
            gravity: 68,
            drag: 0.968,
            maxLife: rand(1.75, 2.35),
            size: rand(2.0, 3.1),
            rgb: i % 3 === 0 ? colors[2] : secondary,
            trailLen: 6,
            sparkle: true,
          });
        }
        // Subtle inner champagne shimmer
        const inner = Math.floor(28 * countMult);
        for (let i = 0; i < inner; i++) {
          const a = rand(0, Math.PI * 2);
          const spd = rand(30, 88) * speedScale;
          addParticle({
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            gravity: 78,
            drag: 0.96,
            maxLife: rand(1.1, 1.7),
            size: rand(1.5, 2.4),
            rgb: colors[0],
            trailLen: 4,
            sparkle: true,
          });
        }
      } else if (shellType === 'willow') {
        const count = Math.floor((isHero ? 150 : 108) * countMult * size);
        const willowColor = PALETTES[0].colors; // golden willow always iconic
        for (let i = 0; i < count; i++) {
          const a = rand(0, Math.PI * 2);
          const spd = rand(72, 235) * speedScale * (0.45 + 0.55 * Math.pow(Math.random(), 0.45));
          addParticle({
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            gravity: 96,
            drag: 0.958,
            maxLife: rand(2.4, 3.7),
            size: rand(1.7, 2.8),
            rgb: pick(willowColor),
            trailLen: 12,
            sparkle: Math.random() < 0.65,
            droop: true,
          });
        }
      } else if (shellType === 'doubleRing') {
        const outerCount = Math.floor(78 * countMult * size);
        for (let i = 0; i < outerCount; i++) {
          const a = (i / outerCount) * Math.PI * 2 + rand(-0.04, 0.04);
          const spd = rand(188, 212) * speedScale;
          addParticle({
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            gravity: 88,
            drag: 0.966,
            maxLife: rand(1.65, 2.25),
            size: rand(2.1, 3.0),
            rgb: primary,
            trailLen: 7,
            sparkle: true,
          });
        }
        const innerCount = Math.floor(46 * countMult * size);
        for (let i = 0; i < innerCount; i++) {
          const a = (i / innerCount) * Math.PI * 2 + rand(-0.05, 0.05);
          const spd = rand(104, 122) * speedScale;
          addParticle({
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            gravity: 80,
            drag: 0.965,
            maxLife: rand(1.35, 1.85),
            size: rand(1.8, 2.5),
            rgb: secondary,
            trailLen: 6,
            sparkle: false,
          });
        }
      } else if (shellType === 'palm') {
        const arms = Math.floor(rand(8, 13));
        const perArm = Math.floor(14 * countMult * size);
        for (let j = 0; j < arms; j++) {
          const baseA = (j / arms) * Math.PI * 2 + rand(-0.12, 0.12);
          const armSpd = rand(170, 265) * speedScale;
          for (let k = 0; k < perArm; k++) {
            const frac = 0.25 + (k / perArm) * 0.85;
            const spread = rand(-0.08, 0.08);
            addParticle({
              vx: Math.cos(baseA + spread) * armSpd * frac,
              vy: Math.sin(baseA + spread) * armSpd * frac,
              gravity: 112,
              drag: 0.962,
              maxLife: rand(1.6, 2.45),
              size: rand(1.8, 3.1),
              rgb: k % 4 === 0 ? colors[2] : primary,
              trailLen: 9,
              sparkle: true,
            });
          }
        }
      } else if (shellType === 'strobe') {
        const count = Math.floor((isHero ? 145 : 98) * countMult * size);
        for (let i = 0; i < count; i++) {
          const a = rand(0, Math.PI * 2);
          const spd = rand(65, 250) * speedScale;
          addParticle({
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            gravity: 86,
            drag: 0.964,
            maxLife: rand(1.8, 2.9),
            size: rand(1.8, 3.0),
            rgb: pick(colors),
            trailLen: 6,
            strobe: true,
            sparkle: true,
          });
        }
      } else {
        // Chrysanthemum & Peony — classic multi-depth spherical bursts
        const isChrys = shellType === 'chrysanthemum';
        const count = Math.floor((isHero ? 168 : isChrys ? 124 : 96) * countMult * size);
        for (let i = 0; i < count; i++) {
          const a = rand(0, Math.PI * 2);
          const ringWeight = isChrys ? Math.pow(Math.random(), 0.26) : Math.pow(Math.random(), 0.5);
          const spd = rand(56, isHero ? 295 : 242) * speedScale * ringWeight;
          const color = i % 5 === 0 ? colors[2] : Math.random() < 0.65 ? primary : secondary;
          addParticle({
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            gravity: isChrys ? 92 : 76,
            drag: isChrys ? 0.966 : 0.96,
            maxLife: rand(1.5, isHero ? 2.85 : 2.35),
            size: rand(1.7, isHero ? 3.2 : 2.7),
            rgb: color,
            trailLen: isChrys ? 8 : 5,
            sparkle: Math.random() < 0.58,
          });
        }
        // Optional subtle crackling tip sparks for hero bursts
        if (isHero) {
          const extra = Math.floor(38 * countMult);
          for (let i = 0; i < extra; i++) {
            const a = rand(0, Math.PI * 2);
            const spd = rand(180, 315) * speedScale;
            addParticle({
              vx: Math.cos(a) * spd,
              vy: Math.sin(a) * spd,
              gravity: 118,
              drag: 0.955,
              maxLife: rand(0.95, 1.55),
              size: rand(1.4, 2.2),
              rgb: [255, 248, 224],
              trailLen: 4,
              strobe: true,
              sparkle: true,
            });
          }
        }
      }

      if (!silent && callbacksRef.current.onExplosion) {
        callbacksRef.current.onExplosion(x / width, size * (isHero ? 1.28 : 1.0), shellType, isHero);
      }
      if (callbacksRef.current.onFlash) {
        callbacksRef.current.onFlash({
          x: x / width,
          y: y / height,
          rgb: primary,
          intensity: isHero ? 0.92 : Math.min(0.65, 0.34 * size),
        });
      }
    };

    const scheduleFinale = (delayOffset = 0) => {
      const w = width;
      const h = height;
      const shots = [
        { dt: 0.0, tx: w * 0.16, ty: h * 0.26, p: PALETTES[1], type: 'chrysanthemum', size: 1.12, isHero: true, layer: 'back' },
        { dt: 0.16, tx: w * 0.84, ty: h * 0.26, p: PALETTES[2], type: 'chrysanthemum', size: 1.12, isHero: true, layer: 'back' },
        { dt: 0.58, tx: w * 0.22, ty: h * 0.17, p: PALETTES[0], type: 'willow', size: 1.15, isHero: true, layer: 'back' },
        { dt: 0.74, tx: w * 0.78, ty: h * 0.17, p: PALETTES[0], type: 'willow', size: 1.15, isHero: true, layer: 'back' },
        { dt: 1.25, tx: w * 0.14, ty: h * 0.36, p: PALETTES[3], type: 'doubleRing', size: 1.05, layer: 'back' },
        { dt: 1.4, tx: w * 0.86, ty: h * 0.36, p: PALETTES[4], type: 'palm', size: 1.08, layer: 'back' },
        { dt: 1.85, tx: w * 0.2, ty: h * 0.3, p: PALETTES[1], type: 'heart', size: 1.04, layer: 'front' },
        { dt: 2.02, tx: w * 0.8, ty: h * 0.3, p: PALETTES[1], type: 'heart', size: 1.04, layer: 'front' },
      ];
      const now = performance.now() * 0.001 + delayOffset;
      shots.forEach((s) => finaleQueue.push({ fireAt: now + s.dt, ...s }));
    };

    const scheduleCelebrationIntro = () => {
      const w = width;
      const h = height;
      const now = performance.now() * 0.001;
      const intro = [
        { dt: 0.05, tx: w * 0.17, ty: h * 0.28, p: PALETTES[1], type: 'chrysanthemum', size: 1.12, isHero: true, layer: 'back' },
        { dt: 0.22, tx: w * 0.83, ty: h * 0.27, p: PALETTES[0], type: 'chrysanthemum', size: 1.12, isHero: true, layer: 'back' },
        { dt: 0.82, tx: w * 0.22, ty: h * 0.19, p: PALETTES[0], type: 'willow', size: 1.08, layer: 'back' },
        { dt: 1.0, tx: w * 0.78, ty: h * 0.19, p: PALETTES[2], type: 'doubleRing', size: 1.05, layer: 'back' },
        { dt: 1.55, tx: w * 0.16, ty: h * 0.34, p: PALETTES[3], type: 'palm', size: 1.04, layer: 'back' },
        { dt: 1.72, tx: w * 0.84, ty: h * 0.34, p: PALETTES[1], type: 'heart', size: 1.02, layer: 'back' },
      ];
      intro.forEach((s) => finaleQueue.push({ fireAt: now + s.dt, ...s }));
    };

    // Expose interactive API to parent (click-to-launch & grand finale button)
    if (apiRef) {
      apiRef.current = {
        launchAt: (clientX, clientY) => {
          const isCenterHero = Math.abs(clientX / width - 0.5) < 0.2 && clientY / height < 0.5;
          launchRocket({
            targetX: clientX,
            targetY: Math.max(height * 0.08, Math.min(height * 0.58, clientY)),
            palette: pick(PALETTES),
            shellType: isCenterHero && Math.random() < 0.35 ? 'heart' : pick(SHELL_TYPES),
            size: rand(0.95, 1.28),
            layer: Math.random() < 0.7 ? 'back' : 'front',
            isHero: isCenterHero && Math.random() < 0.5,
          });
        },
        triggerFinale: () => scheduleFinale(0),
        triggerIntro: () => scheduleCelebrationIntro(),
      };
    }

    const drawLayer = (ctx, layerName, nowSec) => {
      // Soft trail fade on canvas (transparent clear so sky backdrop & photo shine cleanly through!)
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = layerName === 'back' ? 'rgba(0, 0, 0, 0.17)' : 'rgba(0, 0, 0, 0.21)';
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = 'source-over';

      // Draw smoke puffs softly
      for (let i = 0; i < smokePuffs.length; i++) {
        const s = smokePuffs[i];
        if (s.layer !== layerName) continue;
        const p = s.life / s.maxLife;
        const a = s.alpha * Math.sin(p * Math.PI) * (1 - p * 0.45);
        if (a <= 0.002) continue;
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        g.addColorStop(0, `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, ${a.toFixed(3)})`);
        g.addColorStop(0.55, `rgba(180, 170, 200, ${(a * 0.45).toFixed(3)})`);
        g.addColorStop(1, 'rgba(20, 16, 32, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'lighter';

      // Draw explosion burst core halos
      for (let i = 0; i < bursts.length; i++) {
        const b = bursts[i];
        if (b.layer !== layerName) continue;
        const p = b.life / b.maxLife;
        const fade = Math.pow(1 - p, 2.2);
        const radius = b.r * (0.38 + p * 0.85);
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, radius);
        g.addColorStop(0, `rgba(255, 250, 236, ${(b.alpha * fade).toFixed(3)})`);
        g.addColorStop(0.24, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, ${(b.alpha * 0.6 * fade).toFixed(3)})`);
        g.addColorStop(1, `rgba(${b.rgb[0]}, ${b.rgb[1]}, ${b.rgb[2]}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw rising rockets & glowing trails
      for (let i = 0; i < rockets.length; i++) {
        const r = rockets[i];
        if (r.layer !== layerName) continue;
        if (r.trail.length > 1) {
          for (let j = 1; j < r.trail.length; j++) {
            const p0 = r.trail[j - 1];
            const p1 = r.trail[j];
            const frac = j / r.trail.length;
            ctx.strokeStyle = `rgba(255, 224, 168, ${(frac * 0.85).toFixed(3)})`;
            ctx.lineWidth = 1.2 + frac * 1.9;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }
        // Bright rocket head
        ctx.fillStyle = 'rgba(255, 250, 232, 0.96)';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw particles & spark tails
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (pt.layer !== layerName) continue;
        const p = pt.age / pt.maxLife;
        let alpha = Math.pow(1 - p, pt.droop ? 1.35 : 1.55);

        if (pt.strobe && p > 0.25) {
          const strobeWave = Math.sin(nowSec * 32 + pt.twinklePhase);
          alpha *= strobeWave > 0.15 ? 1.15 : 0.18;
        } else if (pt.sparkle && p > 0.45) {
          alpha *= 0.65 + 0.35 * Math.sin(nowSec * 18 + pt.twinklePhase);
        }

        if (alpha <= 0.015) continue;
        const [cr, cg, cb] = pt.rgb;

        // Luminous tapered trail
        if (pt.trail.length > 1) {
          for (let j = 1; j < pt.trail.length; j++) {
            const t0 = pt.trail[j - 1];
            const t1 = pt.trail[j];
            const frac = j / pt.trail.length;
            ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${(alpha * frac * 0.92).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.85, pt.size * frac * 1.12);
            ctx.beginPath();
            ctx.moveTo(t0.x, t0.y);
            ctx.lineTo(t1.x, t1.y);
            ctx.stroke();
          }
        }

        // Hot white-tinted spark core
        const coreSize = Math.max(0.9, pt.size * (1 - p * 0.38));
        ctx.fillStyle = `rgba(${Math.min(255, cr + 38)}, ${Math.min(255, cg + 38)}, ${Math.min(255, cb + 38)}, ${Math.min(1, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, coreSize, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;
      const nowSec = now * 0.001;

      // Process queued finale / intro bursts
      for (let i = finaleQueue.length - 1; i >= 0; i--) {
        const q = finaleQueue[i];
        if (nowSec >= q.fireAt) {
          launchRocket({
            targetX: q.tx,
            targetY: q.ty,
            palette: q.p,
            shellType: q.type,
            size: q.size,
            isHero: q.isHero,
            layer: q.layer || 'back',
            silent: false,
          });
          finaleQueue.splice(i, 1);
        }
      }

      // Autonomous varied rhythmic launches
      autoLaunchTimer -= dt;
      if (autoLaunchTimer <= 0) {
        if (started) {
          // Vary between solo hero bursts, paired romantic bursts, and occasional grand trio
          const roll = Math.random();
          if (roll < 0.45) {
            // Symmetrical romantic pair strictly framing LEFT & RIGHT of the couple and title
            const isPortrait = height > width;
            const leftX = rand(width * 0.07, width * (isPortrait ? 0.22 : 0.25));
            const rightX = width - leftX + rand(-width * 0.02, width * 0.02);
            const sharedPalette = Math.random() < 0.55 ? pick(PALETTES) : null;
            const yBase = rand(height * 0.1, height * (isPortrait ? 0.24 : 0.38));
            launchRocket({
              targetX: leftX,
              targetY: yBase,
              palette: sharedPalette || pick(PALETTES),
              size: rand(0.95, 1.18),
              isHero: Math.random() < 0.22,
              layer: 'back',
            });
            launchRocket({
              targetX: rightX,
              targetY: yBase + rand(-22, 22),
              palette: sharedPalette || pick(PALETTES),
              size: rand(0.95, 1.18),
              isHero: Math.random() < 0.22,
              layer: 'back',
            });
            autoLaunchTimer = rand(1.4, 2.25);
          } else {
            // Varied single flank burst strictly clear of the couple & typography
            launchRocket({
              size: rand(0.86, 1.18),
              isHero: Math.random() < 0.18,
              layer: Math.random() < 0.78 ? 'back' : 'front',
            });
            autoLaunchTimer = rand(0.7, 1.38);
          }
        } else {
          // Lively romantic fireworks & crackers sound flanking the GiftBox right from the start!
          launchRocket({
            size: rand(0.92, 1.18),
            layer: 'back',
            isHero: Math.random() < 0.25,
            silent: false,
          });
          autoLaunchTimer = rand(1.05, 1.75);
        }
      }

      // Physics: rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.age += dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += r.gravity * dt;
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 14) r.trail.shift();

        if (r.age >= r.fuse) {
          explode(r);
          rockets.splice(i, 1);
        }
      }

      // Physics: particles
      const dragPow = dt * 60;
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.age += dt;
        if (pt.age >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        const drag = Math.pow(pt.drag, dragPow);
        pt.vx *= drag;
        pt.vy = pt.vy * drag + pt.gravity * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.trail.push({ x: pt.x, y: pt.y });
        if (pt.trail.length > pt.trailLen) pt.trail.shift();
      }

      // Physics: smoke
      for (let i = smokePuffs.length - 1; i >= 0; i--) {
        const s = smokePuffs[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          smokePuffs.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.985;
        s.vy *= 0.985;
        s.r += s.grow * dt;
      }

      // Physics: flash halos
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += dt;
        if (b.life >= b.maxLife) bursts.splice(i, 1);
      }

      drawLayer(backCtx, 'back', nowSec);
      drawLayer(frontCtx, 'front', nowSec);

      rafId = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);

    if (started) {
      scheduleCelebrationIntro();
    } else {
      // Quiet ambient side fireworks flanking the wrapped gift box
      launchRocket({ targetX: width * 0.18, targetY: height * 0.25, palette: PALETTES[0], shellType: 'willow', size: 0.92, layer: 'back', silent: true });
      launchRocket({ targetX: width * 0.82, targetY: height * 0.24, palette: PALETTES[1], shellType: 'chrysanthemum', size: 0.92, layer: 'back', silent: true });
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [started, celebrationKey, apiRef]);

  return (
    <>
      <canvas ref={backCanvasRef} className="fireworks-canvas fireworks-back" aria-hidden="true" />
      <canvas ref={frontCanvasRef} className="fireworks-canvas fireworks-front" aria-hidden="true" />
    </>
  );
}

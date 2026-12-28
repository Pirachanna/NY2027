import React, { useEffect, useRef } from 'react';

function createGlowSprite(rgb, size = 128, softRing = false) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const cx = c.getContext('2d');
  const r = size / 2;
  const g = cx.createRadialGradient(r, r, 0, r, r, r);
  g.addColorStop(0, `rgba(${rgb}, ${softRing ? 0.85 : 1})`);
  g.addColorStop(softRing ? 0.55 : 0.35, `rgba(${rgb}, ${softRing ? 0.38 : 0.48})`);
  if (softRing) g.addColorStop(0.84, `rgba(${rgb}, 0.16)`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  cx.fillStyle = g;
  cx.fillRect(0, 0, size, size);
  return c;
}

function drawHeart(ctx, x, y, size, color, alpha, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(size, size);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(0, 0.35);
  ctx.bezierCurveTo(-0.55, -0.15, -1.0, -0.55, -0.52, -0.92);
  ctx.bezierCurveTo(-0.18, -1.16, 0, -0.82, 0, -0.58);
  ctx.bezierCurveTo(0, -0.82, 0.18, -1.16, 0.52, -0.92);
  ctx.bezierCurveTo(1.0, -0.55, 0.55, -0.15, 0, 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPetal(ctx, x, y, w, h, color, alpha, rot, tilt) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(1, 0.65 + 0.35 * Math.cos(tilt));
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.6);
  ctx.bezierCurveTo(w * 0.75, -h * 0.55, w * 0.8, h * 0.35, 0, h * 0.65);
  ctx.bezierCurveTo(-w * 0.8, h * 0.35, -w * 0.75, -h * 0.55, 0, -h * 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function RomanticAtmosphere({ started }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTime = performance.now();

    // Pre-rendered glow sprites — 10x faster than per-frame createRadialGradient!
    const motePalette = [
      createGlowSprite('255, 226, 154', 32),
      createGlowSprite('255, 186, 214', 32),
      createGlowSprite('255, 246, 232', 32),
      createGlowSprite('216, 184, 255', 32),
    ];
    const bokehPalette = [
      createGlowSprite('255, 212, 138', 128, true),
      createGlowSprite('248, 136, 182', 128, true),
      createGlowSprite('192, 128, 255', 128, true),
      createGlowSprite('255, 236, 212', 128, true),
      createGlowSprite('228, 102, 154', 128, true),
    ];

    let motes = [];
    let bokehOrbs = [];
    let petals = [];
    let hearts = [];
    let heartTimer = 0.6;

    const pickSideX = () =>
      Math.random() < 0.5
        ? width * (0.04 + Math.random() * 0.27)
        : width * (0.69 + Math.random() * 0.27);

    const buildScene = () => {
      const mobile = width < 768;

      motes = Array.from({ length: mobile ? 56 : 112 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: (1.0 + Math.random() * 2.5) * 3.2,
        vy: -7 - Math.random() * 15,
        vx: (Math.random() - 0.5) * 8,
        phase: Math.random() * Math.PI * 2,
        sway: 10 + Math.random() * 20,
        alpha: 0.3 + Math.random() * 0.56,
        sprite: motePalette[Math.floor(Math.random() * motePalette.length)],
      }));

      bokehOrbs = Array.from({ length: mobile ? 20 : 38 }, () => {
        const edgeBand = Math.random() < 0.72;
        const x = edgeBand ? pickSideX() : Math.random() * width;
        const y = edgeBand ? Math.random() * height : height * (0.7 + Math.random() * 0.3);
        return {
          x,
          y,
          r: (mobile ? 22 : 30) + Math.random() * (mobile ? 44 : 76),
          vx: (Math.random() - 0.5) * 6,
          vy: -3 - Math.random() * 7,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.65,
          alpha: 0.1 + Math.random() * 0.14,
          sprite: bokehPalette[Math.floor(Math.random() * bokehPalette.length)],
        };
      });

      const petalColors = [
        'rgba(222, 62, 118, 0.84)',
        'rgba(248, 138, 178, 0.78)',
        'rgba(186, 36, 90, 0.78)',
        'rgba(255, 200, 218, 0.68)',
      ];
      petals = Array.from({ length: mobile ? 18 : 34 }, () => ({
        x: pickSideX(),
        y: Math.random() * height,
        w: 6.5 + Math.random() * 7.5,
        h: 8.5 + Math.random() * 9.5,
        vy: 14 + Math.random() * 20,
        vx: (Math.random() - 0.5) * 14,
        rot: Math.random() * Math.PI * 2,
        rotSpd: (Math.random() - 0.5) * 0.9,
        tilt: Math.random() * Math.PI * 2,
        tiltSpd: 0.9 + Math.random() * 1.4,
        sway: 14 + Math.random() * 24,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.42 + Math.random() * 0.4,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
      }));

      // Seed 4 lush initial hearts immediately so the background feels richly romantic on frame 1!
      hearts = [
        { x: width * 0.14, y: height * 0.62, size: 16, vy: -19, phase: 0.8, sway: 18, life: 1.5, maxLife: 7.4, rot: -0.08, color: 'rgba(255, 146, 192, 0.9)' },
        { x: width * 0.86, y: height * 0.54, size: 15, vy: -21, phase: 2.3, sway: 16, life: 1.8, maxLife: 7.2, rot: 0.1, color: 'rgba(255, 212, 168, 0.88)' },
        { x: width * 0.22, y: height * 0.34, size: 12, vy: -16, phase: 3.4, sway: 14, life: 2.0, maxLife: 7.5, rot: 0.08, color: 'rgba(232, 152, 255, 0.84)' },
        { x: width * 0.78, y: height * 0.74, size: 14, vy: -22, phase: 1.2, sway: 17, life: 1.2, maxLife: 7.0, rot: -0.1, color: 'rgba(248, 112, 164, 0.88)' },
      ];
    };

    const spawnHeart = () => {
      const colors = [
        'rgba(255, 146, 192, 0.88)',
        'rgba(248, 112, 164, 0.84)',
        'rgba(255, 212, 168, 0.84)',
        'rgba(232, 152, 255, 0.78)',
      ];
      hearts.push({
        x: pickSideX(),
        y: height * (0.68 + Math.random() * 0.28),
        size: 10 + Math.random() * 14,
        vy: -22 - Math.random() * 22,
        phase: Math.random() * Math.PI * 2,
        sway: 14 + Math.random() * 22,
        life: 0,
        maxLife: 5.8 + Math.random() * 3.2,
        rot: (Math.random() - 0.5) * 0.24,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
    };

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      // 1. Out-of-focus cinematic bokeh orbs (ultra-fast drawImage blit!)
      for (let i = 0; i < bokehOrbs.length; i++) {
        const b = bokehOrbs[i];
        b.y += b.vy * dt;
        b.x += b.vx * dt;
        if (b.y < -b.r * 1.4) {
          b.y = height + b.r * 1.2;
          b.x = pickSideX();
        }
        ctx.globalAlpha = b.alpha * (0.72 + 0.28 * Math.sin(t * b.speed + b.phase));
        const d = b.r * 2;
        ctx.drawImage(b.sprite, b.x - b.r, b.y - b.r, d, d);
      }

      // 2. Gentle falling crimson & blush-pink rose petals on the outer flanks
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(t * 0.8 + p.phase) * p.sway * 0.35) * dt;
        p.rot += p.rotSpd * dt;
        p.tilt += p.tiltSpd * dt;
        if (p.y > height + 24) {
          p.y = -24;
          p.x = pickSideX();
        }
        drawPetal(ctx, p.x, p.y, p.w, p.h, p.color, p.alpha, p.rot, p.tilt);
      }

      // 3. Shimmering golden & rose stardust motes (ultra-fast drawImage blit!)
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y += m.vy * dt;
        m.x += (m.vx + Math.sin(t * 0.72 + m.phase) * m.sway * 0.25) * dt;
        if (m.y < -12) {
          m.y = height + 12;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;
        ctx.globalAlpha = m.alpha * (0.58 + 0.42 * Math.sin(t * 1.6 + m.phase));
        const d = m.r * 2;
        ctx.drawImage(m.sprite, m.x - m.r, m.y - m.r, d, d);
      }

      ctx.globalAlpha = 1;

      // 4. Delicate glowing hearts floating gracefully both outside & inside
      heartTimer -= dt;
      const maxHearts = started ? 12 : 10;
      if (heartTimer <= 0 && hearts.length < maxHearts) {
        spawnHeart();
        heartTimer = started ? 1.45 + Math.random() * 1.65 : 1.35 + Math.random() * 1.5;
      }

      for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        h.life += dt;
        if (h.life >= h.maxLife) {
          hearts.splice(i, 1);
          continue;
        }
        const p = h.life / h.maxLife;
        const fade = Math.sin(p * Math.PI);
        const swayX = Math.sin(t * 0.9 + h.phase) * h.sway;
        h.y += h.vy * dt;
        drawHeart(
          ctx,
          h.x + swayX,
          h.y,
          h.size * (0.85 + 0.22 * fade),
          h.color,
          fade * (started ? 0.65 : 0.56),
          h.rot + Math.sin(t * 0.72 + h.phase) * 0.16
        );
      }

      rafId = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [started]);

  return <canvas ref={canvasRef} className="atmosphere-canvas" aria-hidden="true" />;
}

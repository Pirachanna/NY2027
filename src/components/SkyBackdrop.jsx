import React, { useEffect, useRef } from 'react';

export default function SkyBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let shootingStars = [];
    let rafId = null;
    let lastTime = performance.now();

    const buildStars = () => {
      const area = width * height;
      const count = Math.min(260, Math.max(95, Math.floor(area / 6200)));
      stars = Array.from({ length: count }, () => {
        const yBias = Math.pow(Math.random(), 1.35); // denser high in the sky
        const palette = [
          '255, 252, 245', // warm white
          '232, 236, 255', // cool starlight blue
          '255, 224, 198', // champagne tint
          '255, 214, 232', // faint rose star
        ];
        return {
          x: Math.random() * width,
          y: yBias * height * 0.78,
          r: Math.random() < 0.08 ? 1.6 + Math.random() * 0.9 : 0.45 + Math.random() * 1.1,
          baseAlpha: 0.25 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          speed: 0.55 + Math.random() * 1.85,
          color: palette[Math.floor(Math.random() * palette.length)],
          cross: Math.random() < 0.06,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    const maybeSpawnShootingStar = (dt) => {
      if (Math.random() < dt * 0.09 && shootingStars.length < 1) {
        const startX = width * (0.1 + Math.random() * 0.65);
        const startY = height * (0.04 + Math.random() * 0.26);
        const angle = 0.45 + Math.random() * 0.28;
        const speed = 380 + Math.random() * 220;
        shootingStars.push({
          x: startX,
          y: startY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.45,
          len: 90 + Math.random() * 60,
        });
      }
    };

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;
        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.cross && alpha > 0.55) {
          ctx.strokeStyle = `rgba(${s.color}, ${(alpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          const arm = s.r * 3.1;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      }

      maybeSpawnShootingStar(dt);
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.life += dt;
        st.x += st.vx * dt;
        st.y += st.vy * dt;
        const p = st.life / st.maxLife;
        if (p >= 1) {
          shootingStars.splice(i, 1);
          continue;
        }
        const fade = Math.sin(p * Math.PI);
        const speed = Math.hypot(st.vx, st.vy);
        const dx = (st.vx / speed) * st.len;
        const dy = (st.vy / speed) * st.len;
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - dx, st.y - dy);
        grad.addColorStop(0, `rgba(255, 246, 224, ${(0.9 * fade).toFixed(3)})`);
        grad.addColorStop(0.3, `rgba(247, 198, 220, ${(0.4 * fade).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 246, 224, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - dx, st.y - dy);
        ctx.stroke();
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
  }, []);

  return (
    <div className="sky-backdrop" aria-hidden="true">
      <div className="sky-gradient" />
      <div className="sky-aurora" />
      <div className="sky-clouds">
        <div className="cloud cloud-1" />
        <div className="cloud cloud-2" />
        <div className="cloud cloud-3" />
      </div>
      <canvas ref={canvasRef} className="stars-canvas" />
    </div>
  );
}

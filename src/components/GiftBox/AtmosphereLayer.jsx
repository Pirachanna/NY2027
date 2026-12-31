const PETALS = [
  { id: 1, left: '6%', size: 12, duration: '24s', delay: '0s', driftX: '34px', opacity: 0.56, fillStart: '#ff9ec2', fillEnd: '#8c1d4b', blur: 0 },
  { id: 2, left: '15%', size: 10, duration: '29s', delay: '-8s', driftX: '-26px', opacity: 0.44, fillStart: '#ffe4b8', fillEnd: '#a84274', blur: 0.3 },
  { id: 3, left: '84%', size: 11, duration: '26s', delay: '-14s', driftX: '-30px', opacity: 0.48, fillStart: '#ffadc9', fillEnd: '#7d1948', blur: 0.2 },
  { id: 4, left: '92%', size: 12, duration: '23s', delay: '-5s', driftX: '-32px', opacity: 0.54, fillStart: '#ffd4a6', fillEnd: '#9a295d', blur: 0 },
  { id: 5, left: '11%', size: 9, duration: '31s', delay: '-17s', driftX: '24px', opacity: 0.4, fillStart: '#ffb6d1', fillEnd: '#6e1745', blur: 0.5 },
  { id: 6, left: '89%', size: 9, duration: '27s', delay: '-11s', driftX: '-22px', opacity: 0.42, fillStart: '#ffe8bf', fillEnd: '#8d2252', blur: 0.4 },
  { id: 7, left: '24%', size: 8, duration: '28s', delay: '-3s', driftX: '20px', opacity: 0.38, fillStart: '#ff8fb8', fillEnd: '#68153e', blur: 0.4 },
  { id: 8, left: '76%', size: 8, duration: '25s', delay: '-12s', driftX: '-18px', opacity: 0.38, fillStart: '#ffd2b8', fillEnd: '#7e1e4a', blur: 0.3 },
];

const SPARKLES = [
  { id: 1, left: '8%', top: '14%', size: 2.5, duration: '4.6s', delay: '0.2s', color: '#fff8ea' },
  { id: 2, left: '17%', top: '32%', size: 2.2, duration: '5.6s', delay: '1.4s', color: '#ffaac9' },
  { id: 3, left: '27%', top: '13%', size: 2.3, duration: '5.0s', delay: '2.3s', color: '#ffe1aa' },
  { id: 4, left: '72%', top: '15%', size: 2.4, duration: '4.5s', delay: '0.7s', color: '#fff3d4' },
  { id: 5, left: '82%', top: '26%', size: 2.5, duration: '4.9s', delay: '1.9s', color: '#ffb6d2' },
  { id: 6, left: '91%', top: '18%', size: 2.1, duration: '5.4s', delay: '1.1s', color: '#ffdfaf' },
  { id: 7, left: '12%', top: '62%', size: 2.1, duration: '5.5s', delay: '0.6s', color: '#ff9ec2' },
  { id: 8, left: '88%', top: '64%', size: 2.3, duration: '4.8s', delay: '1.6s', color: '#ffe3b3' },
  { id: 9, left: '22%', top: '76%', size: 1.9, duration: '6.0s', delay: '2.8s', color: '#fff5e0' },
  { id: 10, left: '79%', top: '78%', size: 2.0, duration: '5.2s', delay: '0.9s', color: '#ffa8c8' },
];

export default function AtmosphereLayer({ illuminated = false, showPetals = false }) {
  return (
    <div aria-hidden="true" className="ms-atmosphere">
      <div
        className={`ms-atmosphere-bloom ${illuminated ? 'ms-atmosphere-bloom--active' : ''}`}
      />

      {/* Restrained moonlight & warm rose-gold floating particles */}
      {SPARKLES.map((s) => (
        <span
          key={s.id}
          className="ms-ambient-sparkle"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            boxShadow: `0 0 ${s.size * 3.5}px ${s.color}`,
            '--sparkle-duration': s.duration,
            '--sparkle-delay': s.delay,
          }}
        />
      ))}

      {/* Very restrained dark-crimson rose petals along outer edges */}
      {showPetals &&
        PETALS.map((petal) => (
          <svg
            key={petal.id}
            viewBox="0 0 28 28"
            className="ms-floating-petal"
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              filter: petal.blur > 0 ? `blur(${petal.blur}px)` : undefined,
              '--petal-duration': petal.duration,
              '--petal-delay': petal.delay,
              '--drift-x': petal.driftX,
              '--petal-opacity': petal.opacity,
            }}
          >
            <defs>
              <linearGradient
                id={`p6-petal-grad-${petal.id}`}
                x1="10%"
                y1="0%"
                x2="90%"
                y2="100%"
              >
                <stop offset="0%" stopColor={petal.fillStart} />
                <stop offset="100%" stopColor={petal.fillEnd} />
              </linearGradient>
            </defs>
            <path
              d="M14 2 C21 6, 25 14, 20 22 C17 26, 11 26, 8 22 C3 14, 7 6, 14 2 Z"
              fill={`url(#p6-petal-grad-${petal.id})`}
            />
          </svg>
        ))}
    </div>
  );
}

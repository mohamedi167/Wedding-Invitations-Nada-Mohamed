import { useMemo } from 'react';

interface PetalSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  driftPx: number;
  rotateDeg: number;
  color: string;
  opacity: number;
}

/**
 * Drifting deep-burgundy and blush rose petals floating gently across the invitation
 * matching the reference screenshots. Respects prefers-reduced-motion.
 */
export function FloatingPetals() {
  const petals = useMemo<PetalSpec[]>(() => {
    const colors = ['#5E1624', '#8F293B', '#D4A5AD', '#E8C5CB', '#4C1420'];
    return Array.from({ length: 14 }, (_, i) => {
      const seed = (i * 73 + 19) % 100;
      const color = colors[i % colors.length];
      return {
        id: i,
        leftPct: (i * 7.2 + (seed % 5)) % 96,
        sizePx: 12 + (seed % 11),
        durationSec: 13 + (i % 6) * 2.5,
        delaySec: -(i * 1.7),
        driftPx: (i % 2 === 0 ? 1 : -1) * (24 + (seed % 38)),
        rotateDeg: (i % 2 === 0 ? 1 : -1) * (160 + (seed % 140)),
        color,
        opacity: color === '#E8C5CB' || color === '#D4A5AD' ? 0.62 : 0.72,
      };
    });
  }, []);

  return (
    <div
      className="floating-petals-layer pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-drift absolute -top-8 block will-change-transform"
          style={
            {
              left: `${p.leftPct}%`,
              width: `${p.sizePx}px`,
              height: `${p.sizePx * 1.25}px`,
              opacity: p.opacity,
              animationDuration: `${p.durationSec}s`,
              animationDelay: `${p.delaySec}s`,
              '--petal-drift': `${p.driftPx}px`,
              '--petal-rot': `${p.rotateDeg}deg`,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 32 40" className="h-full w-full drop-shadow-[0_2px_5px_rgba(32,10,16,0.28)]">
            <path
              d="M16 2 C25 8, 31 20, 24 31 C20 37, 12 38, 7 32 C1 24, 3 11, 16 2 Z"
              fill={p.color}
            />
            <path
              d="M16 7 C17.5 16, 17 24, 14.5 32"
              stroke="rgba(255,238,226,0.25)"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

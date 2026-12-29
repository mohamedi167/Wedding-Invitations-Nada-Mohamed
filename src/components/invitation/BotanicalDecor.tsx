interface CurvedWaveProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
  className?: string;
}

/**
 * Smooth organic curved transition between deep burgundy (#3E1A22) and off-white (#F8F5EF).
 */
export function CurvedWave({ topColor, bottomColor, flip = false, className = '' }: CurvedWaveProps) {
  return (
    <div
      className={`relative -my-px w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 86"
        preserveAspectRatio="none"
        className={`block h-10 w-full sm:h-14 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,34 C240,86 480,0 720,42 C960,84 1200,12 1440,48 L1440,86 L0,86 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

interface FloralSprigProps {
  side: 'left' | 'right';
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Botanical olive branch + burgundy/blush rose sprig entering delicately from section sides.
 */
export function FloralSprig({ side, tone = 'light', className = '' }: FloralSprigProps) {
  const leafFill = tone === 'light' ? '#7D8263' : '#969B7B';
  const stemColor = tone === 'light' ? '#5E6348' : '#7D8263';
  const roseMain = tone === 'light' ? '#3E1A22' : '#C9A0A8';
  const roseSoft = tone === 'light' ? '#C9A0A8' : '#E5CFD4';

  return (
    <svg
      viewBox="0 0 160 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${side === 'right' ? 'scale-x-[-1]' : ''} ${className}`}
    >
      {/* Graceful olive stem */}
      <path
        d="M8,18 C34,62 56,112 72,176 C78,196 86,208 98,216"
        stroke={stemColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M36,72 C62,68 88,58 112,38"
        stroke={stemColor}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M52,118 C82,116 108,108 134,92"
        stroke={stemColor}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Olive leaves */}
      <ellipse cx="48" cy="40" rx="18" ry="6.5" transform="rotate(-38 48 40)" fill={leafFill} opacity="0.78" />
      <ellipse cx="26" cy="88" rx="19" ry="6.8" transform="rotate(24 26 88)" fill={leafFill} opacity="0.72" />
      <ellipse cx="86" cy="52" rx="17" ry="6" transform="rotate(-24 86 52)" fill={leafFill} opacity="0.82" />
      <ellipse cx="114" cy="36" rx="14" ry="5.2" transform="rotate(-40 114 36)" fill={leafFill} opacity="0.68" />
      <ellipse cx="96" cy="108" rx="18" ry="6.2" transform="rotate(-14 96 108)" fill={leafFill} opacity="0.75" />
      <ellipse cx="128" cy="90" rx="15" ry="5.2" transform="rotate(-28 128 90)" fill={leafFill} opacity="0.66" />
      <ellipse cx="44" cy="148" rx="17" ry="6.2" transform="rotate(32 44 148)" fill={leafFill} opacity="0.72" />
      <ellipse cx="86" cy="164" rx="15" ry="5.6" transform="rotate(-18 86 164)" fill={leafFill} opacity="0.68" />

      {/* Main rose blossom */}
      <g transform="translate(54, 122)">
        <circle cx="0" cy="0" r="19" fill={roseMain} opacity="0.92" />
        <path
          d="M-8,-6 C-2,-13 8,-11 10,-3 C12,5 4,12 -4,10 C-11,8 -12,0 -5,-3 C0,-5 4,-2 3,2"
          stroke={roseSoft}
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.78"
        />
      </g>

      {/* Blush secondary bud */}
      <g transform="translate(76, 86)">
        <circle cx="0" cy="0" r="12" fill={roseSoft} opacity="0.9" />
        <circle cx="1" cy="1" r="5" fill={roseMain} opacity="0.55" />
      </g>

      {/* Tiny accent buds */}
      <circle cx="34" cy="54" r="5.5" fill={roseSoft} opacity="0.82" />
      <circle cx="108" cy="128" r="4.5" fill={roseMain} opacity="0.65" />
    </svg>
  );
}

interface OrnateCornersProps {
  color?: string;
}

/**
 * Delicate corner flourishes for classic romantic bordered cards.
 */
export function OrnateCorners({ color = '#C9A45C' }: OrnateCornersProps) {
  const cornerPath = 'M2,22 L2,2 L22,2 M6,16 C6,10 10,6 16,6';
  return (
    <div className="pointer-events-none absolute inset-2.5" aria-hidden="true">
      <svg className="absolute top-0 left-0 h-6 w-6" viewBox="0 0 24 24" fill="none">
        <path d={cornerPath} stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <svg className="absolute top-0 right-0 h-6 w-6 -scale-x-100" viewBox="0 0 24 24" fill="none">
        <path d={cornerPath} stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <svg className="absolute bottom-0 left-0 h-6 w-6 -scale-y-100" viewBox="0 0 24 24" fill="none">
        <path d={cornerPath} stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <svg className="absolute bottom-0 right-0 h-6 w-6 scale-[-1]" viewBox="0 0 24 24" fill="none">
        <path d={cornerPath} stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function OrnamentalRule({
  color = '#7D8263',
  accent = '#C9A0A8',
  className = '',
}: {
  color?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <div className={`mx-auto flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-16" style={{ backgroundColor: color, opacity: 0.45 }} />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 1.5 L10 6 L14.5 8 L10 10 L8 14.5 L6 10 L1.5 8 L6 6 Z"
          stroke={accent}
          strokeWidth="1.1"
          fill={accent}
          fillOpacity="0.28"
        />
      </svg>
      <span className="h-px w-12 sm:w-16" style={{ backgroundColor: color, opacity: 0.45 }} />
    </div>
  );
}

/**
 * Bespoke architectural illustration of Four Seasons Alexandria, San Stefano —
 * twin neoclassical curved wings, central grand dome pavilion, colonnade arches,
 * Mediterranean palms, warm sunset halo, and gentle sea waves along the base.
 * Placed directly on the page background with zero heavy box/frame.
 */
export function VenueGraphic() {
  return (
    <div
      className="mx-auto w-full max-w-[460px] select-none"
      role="img"
      aria-label="رسم معماري لفندق فور سيزونز الإسكندرية سان ستيفانو"
    >
      <svg viewBox="0 0 520 270" fill="none" className="h-auto w-full">
        <defs>
          <radialGradient id="vgSun" cx="50%" cy="62%" r="46%">
            <stop offset="0%" stopColor="#FFD8A8" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#F4B284" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FBF1E4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="vgBuilding" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF7ED" />
            <stop offset="100%" stopColor="#EEDCCA" />
          </linearGradient>
          <linearGradient id="vgRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D2F3B" />
            <stop offset="100%" stopColor="#3E1A22" />
          </linearGradient>
          <linearGradient id="vgWindow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE0A6" />
            <stop offset="100%" stopColor="#C9A45C" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="vgSea" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7D8263" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#C9A0A8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7D8263" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Warm sunset sky glow behind the palace */}
        <circle cx="260" cy="142" r="126" fill="url(#vgSun)" />
        {/* Delicate horizontal sky lines & birds */}
        <path
          d="M118 82 Q124 76 130 82 Q136 76 142 82"
          stroke="#7D8263"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M372 68 Q377 63 382 68 Q387 63 392 68"
          stroke="#7D8263"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.48"
        />
        <path
          d="M148 96 Q152 92 156 96 Q160 92 164 96"
          stroke="#C9A0A8"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Grand Central Spire & Twin Upper Towers (San Stefano iconic silhouette) */}
        <path d="M260 22 L260 44" stroke="#C9A45C" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="260" cy="20" r="3.2" fill="#C9A45C" />
        {/* Central neoclassical dome */}
        <path
          d="M222 86 C222 52 298 52 298 86 Z"
          fill="url(#vgRoof)"
          stroke="#3E1A22"
          strokeWidth="1.4"
        />
        <path d="M242 86 C242 60 278 60 278 86" stroke="#F3D999" strokeWidth="0.9" opacity="0.55" />
        <path d="M260 56 L260 86" stroke="#F3D999" strokeWidth="0.9" opacity="0.55" />

        {/* Central Tower Body */}
        <rect
          x="212"
          y="86"
          width="96"
          height="130"
          fill="url(#vgBuilding)"
          stroke="#3E1A22"
          strokeWidth="1.5"
        />
        {/* Ornamental cornice bands */}
        <path d="M206 86 H314 M209 116 H311 M209 156 H311" stroke="#3E1A22" strokeWidth="1.2" />

        {/* Left Iconic Curved Twin Wing */}
        <path
          d="M106 116 C106 94 148 94 148 116 L148 216 H106 Z"
          fill="url(#vgBuilding)"
          stroke="#3E1A22"
          strokeWidth="1.4"
        />
        <path
          d="M110 112 C110 92 144 92 144 112 Z"
          fill="url(#vgRoof)"
          stroke="#3E1A22"
          strokeWidth="1.2"
        />
        {/* Connector Left Wing */}
        <rect
          x="148"
          y="128"
          width="64"
          height="88"
          fill="url(#vgBuilding)"
          stroke="#3E1A22"
          strokeWidth="1.4"
        />
        <path d="M144 128 H212 M148 164 H212" stroke="#3E1A22" strokeWidth="1.1" />

        {/* Right Iconic Curved Twin Wing */}
        <path
          d="M372 116 C372 94 414 94 414 116 L414 216 H372 Z"
          fill="url(#vgBuilding)"
          stroke="#3E1A22"
          strokeWidth="1.4"
        />
        <path
          d="M376 112 C376 92 410 92 410 112 Z"
          fill="url(#vgRoof)"
          stroke="#3E1A22"
          strokeWidth="1.2"
        />
        {/* Connector Right Wing */}
        <rect
          x="308"
          y="128"
          width="64"
          height="88"
          fill="url(#vgBuilding)"
          stroke="#3E1A22"
          strokeWidth="1.4"
        />
        <path d="M308 128 H376 M308 164 H372" stroke="#3E1A22" strokeWidth="1.1" />

        {/* Outer low garden colonnade wings */}
        <rect
          x="64"
          y="168"
          width="42"
          height="48"
          fill="url(#vgBuilding)"
          stroke="#3E1A22"
          strokeWidth="1.3"
        />
        <rect
          x="414"
          y="168"
          width="42"
          height="48"
          fill="url(#vgBuilding)"
          stroke="#3E1A22"
          strokeWidth="1.3"
        />
        <path d="M60 168 H106 M414 168 H460" stroke="#3E1A22" strokeWidth="1.2" />

        {/* Glowing Arched Windows — Central Tower */}
        {[224, 248, 272].map((x) => (
          <path
            key={`tw1-${x}`}
            d={`M${x} 110 V98 C${x} 91 ${x + 14} 91 ${x + 14} 98 V110 Z`}
            fill="url(#vgWindow)"
            stroke="#3E1A22"
            strokeWidth="1"
          />
        ))}
        {[224, 248, 272].map((x) => (
          <path
            key={`tw2-${x}`}
            d={`M${x} 148 V130 C${x} 122 ${x + 14} 122 ${x + 14} 130 V148 Z`}
            fill="url(#vgWindow)"
            stroke="#3E1A22"
            strokeWidth="1"
          />
        ))}

        {/* Grand Entrance Ballroom Arch & Porte-Cochère */}
        <path
          d="M236 216 V180 C236 164 284 164 284 180 V216 Z"
          fill="#3E1A22"
          stroke="#C9A45C"
          strokeWidth="1.5"
        />
        <path
          d="M244 216 V184 C244 172 276 172 276 184 V216 Z"
          fill="url(#vgWindow)"
          opacity="0.88"
        />
        {/* Decorative warm chandelier dot inside grand arch */}
        <circle cx="260" cy="186" r="3" fill="#FFF7ED" />
        <path d="M260 174 V183" stroke="#FFF7ED" strokeWidth="1" />

        {/* Arched windows on side wings */}
        {[117, 130].map((x) => (
          <path
            key={`lw-${x}`}
            d={`M${x} 152 V136 C${x} 130 ${x + 9} 130 ${x + 9} 136 V152 Z`}
            fill="url(#vgWindow)"
            stroke="#3E1A22"
            strokeWidth="0.9"
          />
        ))}
        {[382, 395].map((x) => (
          <path
            key={`rw-${x}`}
            d={`M${x} 152 V136 C${x} 130 ${x + 9} 130 ${x + 9} 136 V152 Z`}
            fill="url(#vgWindow)"
            stroke="#3E1A22"
            strokeWidth="0.9"
          />
        ))}
        {[160, 178, 196].map((x) => (
          <path
            key={`lc-${x}`}
            d={`M${x} 156 V140 C${x} 135 ${x + 10} 135 ${x + 10} 140 V156 Z`}
            fill="url(#vgWindow)"
            stroke="#3E1A22"
            strokeWidth="0.9"
          />
        ))}
        {[316, 334, 352].map((x) => (
          <path
            key={`rc-${x}`}
            d={`M${x} 156 V140 C${x} 135 ${x + 10} 135 ${x + 10} 140 V156 Z`}
            fill="url(#vgWindow)"
            stroke="#3E1A22"
            strokeWidth="0.9"
          />
        ))}

        {/* Ground Floor Colonnade Arches */}
        {[115, 130, 158, 178, 196, 316, 334, 352, 381, 396].map((x) => (
          <path
            key={`col-${x}`}
            d={`M${x} 216 V186 C${x} 179 ${x + 10} 179 ${x + 10} 186 V216 Z`}
            fill="#5D2935"
            fillOpacity="0.22"
            stroke="#3E1A22"
            strokeWidth="0.95"
          />
        ))}
        {[72, 88, 422, 438].map((x) => (
          <path
            key={`og-${x}`}
            d={`M${x} 216 V190 C${x} 184 ${x + 9} 184 ${x + 9} 190 V216 Z`}
            fill="#5D2935"
            fillOpacity="0.2"
            stroke="#3E1A22"
            strokeWidth="0.9"
          />
        ))}

        {/* Mediterranean Palm Trees flanking the palace */}
        <g stroke="#5E6348" strokeWidth="1.8" strokeLinecap="round" fill="none">
          {/* Left palm */}
          <path d="M46 216 C44 196 48 176 44 156" />
          <path d="M44 156 C30 148 20 152 14 162" stroke="#7D8263" strokeWidth="2.1" />
          <path d="M44 156 C32 142 22 140 16 144" stroke="#7D8263" strokeWidth="1.9" />
          <path d="M44 156 C46 138 56 134 66 138" stroke="#7D8263" strokeWidth="2" />
          <path d="M44 156 C56 148 66 152 72 162" stroke="#7D8263" strokeWidth="2.1" />
          {/* Right palm */}
          <path d="M474 216 C476 196 472 176 476 156" />
          <path d="M476 156 C490 148 500 152 506 162" stroke="#7D8263" strokeWidth="2.1" />
          <path d="M476 156 C488 142 498 140 504 144" stroke="#7D8263" strokeWidth="1.9" />
          <path d="M476 156 C474 138 464 134 454 138" stroke="#7D8263" strokeWidth="2" />
          <path d="M476 156 C464 148 454 152 448 162" stroke="#7D8263" strokeWidth="2.1" />
        </g>

        {/* Ground promenade line & subtle Alexandria sea waves */}
        <path d="M18 216 H502" stroke="#3E1A22" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M28 228 Q78 220 128 228 T228 228 T328 228 T428 228 T492 228"
          stroke="url(#vgSea)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M52 242 Q104 235 156 242 T260 242 T364 242 T468 242"
          stroke="#7D8263"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M110 253 Q160 247 210 253 T310 253 T410 253"
          stroke="#C9A0A8"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}

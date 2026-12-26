import { useId } from 'react';

interface GoldDefsProps {
  id: string;
}

function GoldGradientDefs({ id }: GoldDefsProps) {
  return (
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#B38728" />
        <stop offset="45%" stopColor="#E7CA78" />
        <stop offset="75%" stopColor="#C89F45" />
        <stop offset="100%" stopColor="#F3DC99" />
      </linearGradient>
    </defs>
  );
}

/**
 * Refined Islamic pointed ogee/Mihrab arch crown with double hairline strokes,
 * scalloped inner cusps, apex 8-point star jewel, and symmetrical botanical sprigs.
 */
export function MihrabArchCrown({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `mihrab-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 360 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <GoldGradientDefs id={gradId} />

      {/* Apex 8-point star jewel */}
      <g transform="translate(180 15)">
        <path
          d="M0 -8 L2.1 -2.1 L8 0 L2.1 2.1 L0 8 L-2.1 2.1 L-8 0 L-2.1 -2.1 Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M0 -5.5 L1.5 -1.5 L5.5 0 L1.5 1.5 L0 5.5 L-1.5 1.5 L-5.5 0 L-1.5 -1.5 Z"
          transform="rotate(45)"
          stroke={`url(#${gradId})`}
          strokeWidth="0.9"
          fill="none"
        />
        <circle cx="0" cy="0" r="1.4" fill="#FDFBF7" />
      </g>

      {/* Outer pointed ogee arch */}
      <path
        d="M16 96 C46 96 68 78 96 58 C126 36 154 32 180 24 C206 32 234 36 264 58 C292 78 314 96 344 96"
        stroke={`url(#${gradId})`}
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Inner companion hairline */}
      <path
        d="M32 96 C60 94 80 78 106 60 C132 42 156 38 180 31 C204 38 228 42 254 60 C280 78 300 94 328 96"
        stroke={`url(#${gradId})`}
        strokeWidth="0.75"
        strokeOpacity="0.78"
        strokeLinecap="round"
      />

      {/* Delicate scalloped inner cusps */}
      <path
        d="M66 86 Q80 74 96 71 Q110 56 128 54 Q142 41 160 42 Q170 35 180 35 Q190 35 200 42 Q218 41 232 54 Q250 56 264 71 Q280 74 294 86"
        stroke={`url(#${gradId})`}
        strokeWidth="0.7"
        strokeOpacity="0.58"
        strokeLinecap="round"
      />

      {/* Symmetrical botanical leaf flourishes flanking apex */}
      <path
        d="M154 24 C143 17 132 17 124 23 C133 25 143 26 154 24 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="0.9"
        fill={`url(#${gradId})`}
        fillOpacity="0.16"
      />
      <path
        d="M206 24 C217 17 228 17 236 23 C227 25 217 26 206 24 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="0.9"
        fill={`url(#${gradId})`}
        fillOpacity="0.16"
      />

      {/* Left & right delicate floral buds */}
      <circle cx="114" cy="27" r="1.5" fill={`url(#${gradId})`} />
      <circle cx="246" cy="27" r="1.5" fill={`url(#${gradId})`} />
      <circle cx="16" cy="96" r="2" fill={`url(#${gradId})`} />
      <circle cx="344" cy="96" r="2" fill={`url(#${gradId})`} />
    </svg>
  );
}

/**
 * Delicate crescent moon & star flanked by fine gold botanical sprigs and hairlines.
 */
export function CrescentBotanicalDivider({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `crescent-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 320 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <GoldGradientDefs id={gradId} />

      {/* Tapering left hairline */}
      <line
        x1="12"
        y1="22"
        x2="112"
        y2="22"
        stroke={`url(#${gradId})`}
        strokeWidth="0.85"
        strokeOpacity="0.72"
      />
      {/* Tapering right hairline */}
      <line
        x1="208"
        y1="22"
        x2="308"
        y2="22"
        stroke={`url(#${gradId})`}
        strokeWidth="0.85"
        strokeOpacity="0.72"
      />

      {/* Left botanical sprig */}
      <path
        d="M116 22 C122 15 130 14 136 18 C130 22 122 23 116 22 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="0.85"
        fill={`url(#${gradId})`}
        fillOpacity="0.15"
      />
      <path
        d="M124 22 C128 28 135 29 140 25 C135 22 129 21 124 22 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="0.85"
        fill={`url(#${gradId})`}
        fillOpacity="0.15"
      />

      {/* Right botanical sprig */}
      <path
        d="M204 22 C198 15 190 14 184 18 C190 22 198 23 204 22 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="0.85"
        fill={`url(#${gradId})`}
        fillOpacity="0.15"
      />
      <path
        d="M196 22 C192 28 185 29 180 25 C185 22 191 21 196 22 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="0.85"
        fill={`url(#${gradId})`}
        fillOpacity="0.15"
      />

      {/* Center crescent moon */}
      <path
        d="M161.5 10.5 A11.5 11.5 0 1 0 169.5 30.8 A9.2 9.2 0 1 1 161.5 10.5 Z"
        fill={`url(#${gradId})`}
      />
      {/* Companion 6-point star */}
      <path
        d="M166.5 15 L167.8 18.2 L171 19.5 L167.8 20.8 L166.5 24 L165.2 20.8 L162 19.5 L165.2 18.2 Z"
        fill={`url(#${gradId})`}
      />

      <circle cx="12" cy="22" r="1.4" fill={`url(#${gradId})`} />
      <circle cx="308" cy="22" r="1.4" fill={`url(#${gradId})`} />
    </svg>
  );
}

/**
 * Minimal horizontal gold hairline with centered diamond floral filigree.
 */
export function BotanicalDivider({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `divider-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 280 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <GoldGradientDefs id={gradId} />
      <line
        x1="8"
        y1="12"
        x2="116"
        y2="12"
        stroke={`url(#${gradId})`}
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
      <line
        x1="164"
        y1="12"
        x2="272"
        y2="12"
        stroke={`url(#${gradId})`}
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
      {/* Center diamond */}
      <path
        d="M140 5 L146 12 L140 19 L134 12 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="0.95"
        fill={`url(#${gradId})`}
        fillOpacity="0.18"
      />
      <circle cx="140" cy="12" r="1.6" fill={`url(#${gradId})`} />
      <circle cx="124" cy="12" r="1.3" fill={`url(#${gradId})`} />
      <circle cx="156" cy="12" r="1.3" fill={`url(#${gradId})`} />
    </svg>
  );
}

type CornerPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

/**
 * Symmetrical botanical corner scroll filigree.
 */
export function CornerFiligree({
  position,
  className = '',
}: {
  position: CornerPosition;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `corner-gold-${uid}`;

  const transforms: Record<CornerPosition, string> = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      <GoldGradientDefs id={gradId} />
      <path
        d="M6 52 V14 C6 9.5 9.5 6 14 6 H52"
        stroke={`url(#${gradId})`}
        strokeWidth="1.05"
        strokeOpacity="0.72"
        strokeLinecap="round"
      />
      <path
        d="M12 40 V17 C12 14.2 14.2 12 17 12 H40"
        stroke={`url(#${gradId})`}
        strokeWidth="0.7"
        strokeOpacity="0.52"
        strokeLinecap="round"
      />
      {/* Corner botanical curl & petal */}
      <path
        d="M12 12 C18 12 22 15 24 20 C19 20 14 17 12 12 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="0.8"
        fill={`url(#${gradId})`}
        fillOpacity="0.2"
      />
      <path
        d="M22 6 C25 10 28 11 32 10"
        stroke={`url(#${gradId})`}
        strokeWidth="0.75"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <path
        d="M6 22 C10 25 11 28 10 32"
        stroke={`url(#${gradId})`}
        strokeWidth="0.75"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1.6" fill={`url(#${gradId})`} />
    </svg>
  );
}

/**
 * Double-ringed gold wreath with botanical leaves and metallic foil "A & S" center.
 */
export function MonogramCrest({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `crest-gold-${uid}`;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <GoldGradientDefs id={gradId} />
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke={`url(#${gradId})`}
          strokeWidth="1.15"
          strokeOpacity="0.8"
        />
        <circle
          cx="60"
          cy="60"
          r="46"
          stroke={`url(#${gradId})`}
          strokeWidth="0.75"
          strokeDasharray="2.5 3.5"
          strokeOpacity="0.75"
        />
        {/* Cardinal floral diamonds */}
        <path
          d="M60 4 L63 8 L60 12 L57 8 Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M60 108 L63 112 L60 116 L57 112 Z"
          fill={`url(#${gradId})`}
        />
        {/* Left & right delicate wreath leaves */}
        <path
          d="M16 44 C10 47 8 53 11 58 C16 55 18 49 16 44 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="0.85"
          fill={`url(#${gradId})`}
          fillOpacity="0.18"
        />
        <path
          d="M16 76 C10 73 8 67 11 62 C16 65 18 71 16 76 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="0.85"
          fill={`url(#${gradId})`}
          fillOpacity="0.18"
        />
        <path
          d="M104 44 C110 47 112 53 109 58 C104 55 102 49 104 44 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="0.85"
          fill={`url(#${gradId})`}
          fillOpacity="0.18"
        />
        <path
          d="M104 76 C110 73 112 67 109 62 C104 65 102 71 104 76 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="0.85"
          fill={`url(#${gradId})`}
          fillOpacity="0.18"
        />
      </svg>
      <span
        className="font-script text-gold-foil absolute select-none text-3xl sm:text-[2.15rem] tracking-wide leading-none"
        aria-label="A and S monogram"
      >
        A &amp; S
      </span>
    </div>
  );
}

/**
 * Multi-layered organic scalloped metallic gold wax seal with recessed inner bevel ring,
 * beaded pearl border, and embossed "A & S" monogram.
 */
export function WaxSealEmblem({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const outerGradId = `wax-outer-${uid}`;
  const innerGradId = `wax-inner-${uid}`;
  const rimGradId = `wax-rim-${uid}`;

  // 16-lobe organic wax edge generated cleanly around r=54
  const scallopedPath =
    'M60 4 C66 4 69 7.5 74 8.5 C79.5 9.5 84 6.5 89 9.5 C94 12.5 94 18 98 22 C102 26 107.5 26 110.5 31 C113.5 36 110.5 40.5 111.5 46 C112.5 51 116 54 116 60 C116 66 112.5 69 111.5 74 C110.5 79.5 113.5 84 110.5 89 C107.5 94 102 94 98 98 C94 102 94 107.5 89 110.5 C84 113.5 79.5 110.5 74 111.5 C69 112.5 66 116 60 116 C54 116 51 112.5 46 111.5 C40.5 110.5 36 113.5 31 110.5 C26 107.5 26 102 22 98 C18 94 12.5 94 9.5 89 C6.5 84 9.5 79.5 8.5 74 C7.5 69 4 66 4 60 C4 54 7.5 51 8.5 46 C9.5 40.5 6.5 36 9.5 31 C12.5 26 18 26 22 22 C26 18 26 12.5 31 9.5 C36 6.5 40.5 9.5 46 8.5 C51 7.5 54 4 60 4 Z';

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_12px_22px_rgba(155,114,32,0.34)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={outerGradId} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#B38728" />
            <stop offset="35%" stopColor="#E7CA78" />
            <stop offset="68%" stopColor="#C89F45" />
            <stop offset="100%" stopColor="#F3DC99" />
          </linearGradient>
          <radialGradient id={innerGradId} cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#F6E3AA" />
            <stop offset="48%" stopColor="#D7B15A" />
            <stop offset="100%" stopColor="#A97B20" />
          </radialGradient>
          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#9A6E1B" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFF0C2" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Scalloped outer wax body */}
        <path
          d={scallopedPath}
          fill={`url(#${outerGradId})`}
          stroke="#9A6E1B"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Raised bevel ring */}
        <circle
          cx="60"
          cy="60"
          r="43"
          fill={`url(#${innerGradId})`}
          stroke={`url(#${rimGradId})`}
          strokeWidth="1.6"
        />

        {/* Beaded pearl inner border */}
        <circle
          cx="60"
          cy="60"
          r="38"
          stroke="#FFF4CF"
          strokeOpacity="0.65"
          strokeWidth="1.15"
          strokeDasharray="1.5 3.2"
          strokeLinecap="round"
        />

        {/* Subtle recessed inner medallion */}
        <circle
          cx="60"
          cy="60"
          r="33.5"
          stroke="#8C6214"
          strokeOpacity="0.35"
          strokeWidth="0.9"
        />
      </svg>

      {/* Embossed A & S monogram */}
      <span
        className="font-script absolute select-none text-[1.95rem] sm:text-[2.15rem] leading-none tracking-tight text-[#3A2810] drop-shadow-[0_1px_0_rgba(255,246,214,0.65)]"
        aria-hidden="true"
      >
        A &amp; S
      </span>
    </div>
  );
}

/**
 * Bespoke sculpted gold-and-pearl filigree section divider (transparent PNG).
 */
export function CoastalWaveFloralDivider({ className = '' }: { className?: string }) {
  return (
    <img
      src="/images/section-divider-gold.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="lazy"
      decoding="async"
      className={`select-none pointer-events-none ${className}`}
    />
  );
}

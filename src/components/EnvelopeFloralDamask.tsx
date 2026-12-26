import { useId } from 'react';

interface BouquetProps {
  mode: 'embossed' | 'gold-shimmer';
  className?: string;
}

/**
 * Symmetrical Baroque bridal rose/peony damask composition tailored for
 * triangular envelope flaps. Renders either blind letterpress relief
 * (ivory highlight + champagne-taupe shadow) or luminous liquid-gold illumination.
 */
export function EnvelopeFloralBouquet({ mode, className = '' }: BouquetProps) {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `bouquet-gold-${uid}`;
  const goldSoftId = `bouquet-gold-soft-${uid}`;

  const isGold = mode === 'gold-shimmer';

  const renderSymmetricalFloralPaths = (
    strokeColor: string,
    fillColor: string,
    strokeWidth: number,
    fillOpacity: number
  ) => (
    <>
      {/* Central layered bridal rose / peony medallion (centered around 180, 122) */}
      <g transform="translate(180 122)">
        {/* Outer scalloped peony petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={`outer-${deg}`}
            d="M0 0 C-11 -16 -14 -34 0 -42 C14 -34 11 -16 0 0 Z"
            transform={`rotate(${deg})`}
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        ))}
        {/* Mid ruffled petals */}
        {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg) => (
          <path
            key={`mid-${deg}`}
            d="M0 0 C-8 -11 -10 -24 0 -30 C10 -24 8 -11 0 0 Z"
            transform={`rotate(${deg})`}
            fill={fillColor}
            fillOpacity={fillOpacity * 0.92}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.9}
          />
        ))}
        {/* Inner rose spiral */}
        <circle
          cx="0"
          cy="0"
          r="13.5"
          fill={fillColor}
          fillOpacity={fillOpacity}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />
        <path
          d="M-5 -2 C-5 -7 5 -7 6 -1 C7 5 -2 8 -7 4 C-10 0 -6 -9 2 -9 C9 -9 11 1 6 7"
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth * 0.85}
          strokeLinecap="round"
        />
        <circle cx="0" cy="0" r="3" fill={strokeColor} fillOpacity={isGold ? 0.95 : 0.45} />
      </g>

      {/* Upper & lower secondary accent blooms */}
      <g transform="translate(180 56) scale(0.56)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={`top-b-${deg}`}
            d="M0 0 C-8 -12 -10 -24 0 -30 C10 -24 8 -12 0 0 Z"
            transform={`rotate(${deg})`}
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 1.1}
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill={strokeColor} fillOpacity={isGold ? 0.9 : 0.4} />
      </g>

      {/* Side companion rosebuds (left & right symmetry) */}
      {[1, -1].map((dir) => (
        <g key={`side-${dir}`} transform={`translate(180 0) scale(${dir} 1) translate(-180 0)`}>
          {/* Swooping baroque acanthus vine & tendrils */}
          <path
            d="M150 108 C126 92 96 76 58 64 C42 58 28 64 22 76"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth * 1.15}
            strokeLinecap="round"
          />
          <path
            d="M144 134 C118 144 92 152 68 146 C52 142 44 130 50 120"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d="M164 88 C154 66 138 48 112 36 C96 29 80 34 74 44"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.95}
            strokeLinecap="round"
          />
          <path
            d="M162 152 C152 174 146 192 158 206 C166 215 174 212 176 202"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.95}
            strokeLinecap="round"
          />

          {/* Sculpted acanthus & rose leaves */}
          <path
            d="M126 92 C118 74 100 66 86 72 C96 86 112 94 126 92 Z"
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.9}
          />
          <path
            d="M96 76 C84 58 64 52 50 60 C62 74 80 80 96 76 Z"
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.9}
          />
          <path
            d="M132 138 C118 156 102 168 84 166 C94 150 112 138 132 138 Z"
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.9}
          />
          <path
            d="M148 70 C134 56 116 52 104 60 C116 70 132 74 148 70 Z"
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.85}
          />
          <path
            d="M156 164 C140 176 132 192 138 204 C150 194 158 178 156 164 Z"
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.85}
          />

          {/* Secondary side blossom */}
          <g transform="translate(88 110) scale(0.68)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={`sub-${deg}`}
                d="M0 0 C-8 -12 -10 -24 0 -30 C10 -24 8 -12 0 0 Z"
                transform={`rotate(${deg})`}
                fill={fillColor}
                fillOpacity={fillOpacity}
                stroke={strokeColor}
                strokeWidth={strokeWidth * 1.15}
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill={strokeColor} fillOpacity={isGold ? 0.92 : 0.42} />
          </g>

          {/* Outer teardrop rosebuds & pearl berries */}
          <path
            d="M44 82 C36 74 30 78 32 88 C36 94 44 92 44 82 Z"
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.85}
          />
          <path
            d="M66 132 C56 128 50 134 54 142 C60 146 68 140 66 132 Z"
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.85}
          />
          <circle cx="24" cy="64" r="2.6" fill={fillColor} stroke={strokeColor} strokeWidth={strokeWidth * 0.75} />
          <circle cx="72" cy="40" r="2.4" fill={fillColor} stroke={strokeColor} strokeWidth={strokeWidth * 0.75} />
          <circle cx="114" cy="24" r="2.2" fill={fillColor} stroke={strokeColor} strokeWidth={strokeWidth * 0.75} />
          <circle cx="136" cy="186" r="2.2" fill={fillColor} stroke={strokeColor} strokeWidth={strokeWidth * 0.75} />
        </g>
      ))}
    </>
  );

  return (
    <svg
      viewBox="0 0 360 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5CC" />
          <stop offset="35%" stopColor="#E7CA78" />
          <stop offset="70%" stopColor="#C89F45" />
          <stop offset="100%" stopColor="#F8E7AE" />
        </linearGradient>
        <linearGradient id={goldSoftId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF8DF" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#E7CA78" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#C89F45" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {isGold ? (
        <g style={{ filter: 'drop-shadow(0 0 6px rgba(231, 202, 120, 0.7))' }}>
          {renderSymmetricalFloralPaths(`url(#${goldGradId})`, `url(#${goldSoftId})`, 1.45, 0.55)}
        </g>
      ) : (
        <>
          {/* Debossed shadow pass (offset bottom-right) */}
          <g transform="translate(1.1 1.25)">
            {renderSymmetricalFloralPaths('rgba(162, 138, 128, 0.34)', 'rgba(222, 203, 196, 0.25)', 1.25, 0.45)}
          </g>
          {/* Raised letterpress highlight pass (offset top-left) */}
          <g transform="translate(-0.75 -0.75)">
            {renderSymmetricalFloralPaths('rgba(255, 255, 255, 0.9)', 'rgba(252, 245, 242, 0.92)', 1.15, 0.92)}
          </g>
        </>
      )}
    </svg>
  );
}

/**
 * Sculpted organic ivory-pearl & champagne-gold wax seal emblem
 * featuring embossed metallic gold "S & A" initials in the center.
 */
export function IvoryGoldWaxSeal({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const waxBodyId = `ivory-wax-body-${uid}`;
  const waxWellId = `ivory-wax-well-${uid}`;
  const goldRimId = `ivory-wax-rim-${uid}`;

  // Organic hand-poured melted wax silhouette
  const organicWaxPath =
    'M70 5 C79 5 84 9 91 10.5 C99 12 106 8.5 113 13 C120 17.5 121 25 126.5 30.5 C132 36 138.5 38 142 45.5 C145.5 53 141.5 60 142.5 67.5 C143.5 75 147 81 144.5 89 C142 97 136 100.5 133 107.5 C130 114.5 131.5 122 125 127.5 C118.5 133 111.5 131.5 104.5 135 C97.5 138.5 92.5 144 84.5 144.5 C76.5 145 71 140.5 63.5 140.5 C56 140.5 49 144.5 41.5 141.5 C34 138.5 31.5 131 24.5 126.5 C17.5 122 10.5 120.5 7.5 112.5 C4.5 104.5 8.5 97.5 7.5 90 C6.5 82.5 2.5 76.5 4 68.5 C5.5 60.5 10.5 56 11.5 48 C12.5 40 9.5 32.5 14.5 25.5 C19.5 18.5 27.5 19 33.5 14 C39.5 9 43.5 4.5 51.5 4.5 C59.5 4.5 63 5 70 5 Z';

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 150 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_14px_24px_rgba(92,72,64,0.28)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={waxBodyId} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="42%" stopColor="#F5EAD8" />
            <stop offset="78%" stopColor="#E6D2BA" />
            <stop offset="100%" stopColor="#D3B99B" />
          </radialGradient>
          <radialGradient id={waxWellId} cx="62%" cy="66%" r="70%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="55%" stopColor="#F3E6D3" />
            <stop offset="100%" stopColor="#DFC7AB" />
          </radialGradient>
          <linearGradient id={goldRimId} x1="12%" y1="10%" x2="88%" y2="90%">
            <stop offset="0%" stopColor="#FFF4CD" />
            <stop offset="38%" stopColor="#D9B155" />
            <stop offset="72%" stopColor="#F3DC99" />
            <stop offset="100%" stopColor="#A67A22" />
          </linearGradient>
        </defs>

        {/* Outer sculpted wax edge highlight */}
        <path
          d={organicWaxPath}
          fill={`url(#${waxBodyId})`}
          stroke="rgba(255, 252, 245, 0.9)"
          strokeWidth="1.2"
        />

        {/* Soft recessed stamp well */}
        <circle
          cx="75"
          cy="75"
          r="46"
          fill={`url(#${waxWellId})`}
          stroke="rgba(182, 146, 102, 0.32)"
          strokeWidth="2.4"
        />

        {/* Fine gold bevel ring */}
        <circle
          cx="75"
          cy="75"
          r="44.5"
          stroke={`url(#${goldRimId})`}
          strokeWidth="1.35"
          strokeOpacity="0.82"
        />

        {/* Delicate pearl inner ring */}
        <circle
          cx="75"
          cy="75"
          r="39.5"
          stroke={`url(#${goldRimId})`}
          strokeWidth="0.95"
          strokeOpacity="0.55"
          strokeDasharray="1.5 3.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Embossed Metallic Gold "S & A" Initials */}
      <span
        className="font-script text-gold-foil absolute inset-0 flex items-center justify-center whitespace-nowrap select-none leading-none tracking-normal"
        style={{
          fontSize: 'clamp(1.5rem, 4.8vw, 1.9rem)',
          paddingRight: '0.12em',
          filter:
            'drop-shadow(0 1px 0 rgba(255, 253, 245, 0.85)) drop-shadow(0 1px 2px rgba(145, 106, 30, 0.35))',
        }}
        aria-hidden="true"
      >
        S&thinsp;&amp;&thinsp;A
      </span>
    </div>
  );
}

interface SparkleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
}

const ENVELOPE_SPARKLES: SparkleSpec[] = [
  { id: 1, left: '50%', top: '34%', size: 16, duration: '3.0s', delay: '0.1s' },
  { id: 2, left: '41%', top: '43%', size: 14, duration: '3.6s', delay: '0.6s' },
  { id: 3, left: '59%', top: '43%', size: 14, duration: '3.3s', delay: '1.1s' },
  { id: 4, left: '42%', top: '57%', size: 13, duration: '3.8s', delay: '0.4s' },
  { id: 5, left: '58%', top: '57%', size: 15, duration: '3.2s', delay: '1.5s' },
  { id: 6, left: '50%', top: '66%', size: 16, duration: '3.5s', delay: '0.9s' },
  { id: 7, left: '30%', top: '26%', size: 12, duration: '4.1s', delay: '0.3s' },
  { id: 8, left: '70%', top: '26%', size: 12, duration: '3.9s', delay: '1.4s' },
  { id: 9, left: '22%', top: '48%', size: 13, duration: '3.4s', delay: '0.8s' },
  { id: 10, left: '78%', top: '48%', size: 13, duration: '3.7s', delay: '1.9s' },
  { id: 11, left: '28%', top: '74%', size: 12, duration: '4.0s', delay: '0.5s' },
  { id: 12, left: '72%', top: '74%', size: 12, duration: '3.6s', delay: '1.2s' },
  { id: 13, left: '46%', top: '22%', size: 11, duration: '3.3s', delay: '1.7s' },
  { id: 14, left: '54%', top: '78%', size: 11, duration: '3.8s', delay: '0.2s' },
  { id: 15, left: '16%', top: '34%', size: 10, duration: '4.2s', delay: '1.0s' },
  { id: 16, left: '84%', top: '34%', size: 10, duration: '4.1s', delay: '2.1s' },
  { id: 17, left: '16%', top: '64%', size: 10, duration: '3.9s', delay: '0.7s' },
  { id: 18, left: '84%', top: '64%', size: 10, duration: '3.5s', delay: '1.6s' },
  { id: 19, left: '36%', top: '36%', size: 13, duration: '2.9s', delay: '1.3s' },
  { id: 20, left: '64%', top: '36%', size: 13, duration: '3.1s', delay: '0.4s' },
  { id: 21, left: '36%', top: '64%', size: 13, duration: '3.2s', delay: '1.8s' },
  { id: 22, left: '64%', top: '64%', size: 13, duration: '3.0s', delay: '0.9s' },
];

/**
 * Twinkling 4-point golden fairy-light sparkles floating over the embossed florals
 * and along the X envelope creases.
 */
export function GoldenSparkleField({ isIgniting }: { isIgniting: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {ENVELOPE_SPARKLES.map((sparkle) => (
        <svg
          key={sparkle.id}
          viewBox="0 0 24 24"
          className={`animate-sparkle-twinkle absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ${
            isIgniting ? 'scale-125' : ''
          }`}
          style={
            {
              left: sparkle.left,
              top: sparkle.top,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              '--sparkle-duration': isIgniting ? '1.2s' : sparkle.duration,
              '--sparkle-delay': isIgniting ? '0s' : sparkle.delay,
              filter: 'drop-shadow(0 0 5px rgba(243, 220, 153, 0.95))',
            } as React.CSSProperties
          }
          fill="none"
        >
          <path
            d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
            fill="#FFF7D6"
          />
          <circle cx="12" cy="12" r="2.2" fill="#E7CA78" />
        </svg>
      ))}
    </div>
  );
}

import { useId } from 'react';

interface FloatingPetal {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  color: string;
  stroke: string;
}

const FLOATING_PETALS: FloatingPetal[] = [
  { id: 1, left: '6%', size: 15, duration: '17s', delay: '0s', sway: '26px', color: '#F7C5DC', stroke: '#E7CA78' },
  { id: 2, left: '15%', size: 12, duration: '21s', delay: '3.2s', sway: '-24px', color: '#E6D4F6', stroke: '#C89F45' },
  { id: 3, left: '24%', size: 14, duration: '18s', delay: '7.5s', sway: '22px', color: '#FDFBF7', stroke: '#E7CA78' },
  { id: 4, left: '34%', size: 11, duration: '22s', delay: '1.8s', sway: '-20px', color: '#D6ECFA', stroke: '#C89F45' },
  { id: 5, left: '46%', size: 13, duration: '19s', delay: '9.1s', sway: '28px', color: '#F9D5E5', stroke: '#E7CA78' },
  { id: 6, left: '56%', size: 12, duration: '20s', delay: '4.6s', sway: '-26px', color: '#E6D4F6', stroke: '#E7CA78' },
  { id: 7, left: '67%', size: 15, duration: '16.5s', delay: '11.4s', sway: '24px', color: '#F7C5DC', stroke: '#C89F45' },
  { id: 8, left: '76%', size: 11, duration: '23s', delay: '2.4s', sway: '-22px', color: '#D4F0EC', stroke: '#E7CA78' },
  { id: 9, left: '84%', size: 14, duration: '17.5s', delay: '6.3s', sway: '20px', color: '#FDFBF7', stroke: '#C89F45' },
  { id: 10, left: '92%', size: 13, duration: '19.5s', delay: '12.8s', sway: '-28px', color: '#F9D5E5', stroke: '#E7CA78' },
  { id: 11, left: '12%', size: 11, duration: '24s', delay: '14.2s', sway: '18px', color: '#D6ECFA', stroke: '#E7CA78' },
  { id: 12, left: '89%', size: 12, duration: '20.5s', delay: '8.7s', sway: '-19px', color: '#E6D4F6', stroke: '#C89F45' },
];

/**
 * Painted pastel watercolor blossom SVG with gold stamen center and gentle bloom breathe animation.
 */
function WatercolorBlossom({
  cx,
  cy,
  scale = 1,
  petalColor,
  innerColor,
  goldId,
}: {
  cx: number;
  cy: number;
  scale?: number;
  petalColor: string;
  innerColor: string;
  goldId: string;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <g className="animate-flower-breathe">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <path
            key={angle}
            d="M0 0 C-7 -12 -10 -24 0 -30 C10 -24 7 -12 0 0 Z"
            transform={`rotate(${angle})`}
            fill={petalColor}
            fillOpacity="0.88"
            stroke={`url(#${goldId})`}
            strokeWidth="0.65"
            strokeOpacity="0.6"
          />
        ))}
        {[30, 90, 150, 210, 270, 330].map((angle) => (
          <path
            key={`inner-${angle}`}
            d="M0 0 C-5 -8 -6 -16 0 -20 C6 -16 5 -8 0 0 Z"
            transform={`rotate(${angle})`}
            fill={innerColor}
            fillOpacity="0.86"
          />
        ))}
        <circle cx="0" cy="0" r="4.6" fill={`url(#${goldId})`} />
        <circle cx="0" cy="0" r="2.1" fill="#FDFBF7" fillOpacity="0.9" />
      </g>
    </g>
  );
}

/**
 * Reusable painted coastal eucalyptus & blossom spray for card/cover corners.
 */
export function BotanicalCornerSpray({
  variant = 'eucalyptus',
  className = '',
}: {
  variant?: 'eucalyptus' | 'palm';
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const goldId = `spray-gold-${uid}`;
  const sageId = `spray-sage-${uid}`;
  const seafoamId = `spray-seafoam-${uid}`;
  const blushId = `spray-blush-${uid}`;

  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B38728" />
          <stop offset="50%" stopColor="#E7CA78" />
          <stop offset="100%" stopColor="#C89F45" />
        </linearGradient>
        <linearGradient id={sageId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9DC3B5" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#CBE3DB" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={seafoamId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B5D9D1" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#D4F0EC" stopOpacity="0.74" />
        </linearGradient>
        <linearGradient id={blushId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F6C6DC" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F9D5E5" stopOpacity="0.75" />
        </linearGradient>
      </defs>

      {variant === 'eucalyptus' ? (
        <>
          {/* Curved botanical stems */}
          <path
            d="M8 10 C64 44 128 84 218 118"
            stroke={`url(#${goldId})`}
            strokeWidth="1.25"
            strokeOpacity="0.78"
            strokeLinecap="round"
          />
          <path
            d="M10 14 C36 74 66 146 112 224"
            stroke={`url(#${goldId})`}
            strokeWidth="1.15"
            strokeOpacity="0.72"
            strokeLinecap="round"
          />
          <path
            d="M44 36 C96 22 146 28 202 52"
            stroke={`url(#${goldId})`}
            strokeWidth="0.9"
            strokeOpacity="0.6"
            strokeLinecap="round"
          />

          {/* Painted sage & seafoam coastal leaves */}
          <path d="M52 38 C56 18 76 12 88 26 C72 38 60 40 52 38 Z" fill={`url(#${sageId})`} stroke={`url(#${goldId})`} strokeWidth="0.6" strokeOpacity="0.5" />
          <path d="M88 54 C96 34 118 30 130 46 C114 58 98 58 88 54 Z" fill={`url(#${seafoamId})`} stroke={`url(#${goldId})`} strokeWidth="0.6" strokeOpacity="0.5" />
          <path d="M126 74 C138 56 160 56 170 72 C154 82 138 80 126 74 Z" fill={`url(#${sageId})`} stroke={`url(#${goldId})`} strokeWidth="0.6" strokeOpacity="0.5" />
          <path d="M168 96 C182 82 204 86 212 102 C194 108 178 104 168 96 Z" fill={`url(#${seafoamId})`} stroke={`url(#${goldId})`} strokeWidth="0.6" strokeOpacity="0.5" />

          {/* Lower branch leaves */}
          <path d="M32 62 C12 72 8 92 24 104 C38 88 38 72 32 62 Z" fill={`url(#${seafoamId})`} stroke={`url(#${goldId})`} strokeWidth="0.6" strokeOpacity="0.5" />
          <path d="M52 102 C30 112 28 134 44 146 C58 130 58 114 52 102 Z" fill={`url(#${sageId})`} stroke={`url(#${goldId})`} strokeWidth="0.6" strokeOpacity="0.5" />
          <path d="M74 146 C52 158 52 180 68 190 C82 174 82 158 74 146 Z" fill={`url(#${seafoamId})`} stroke={`url(#${goldId})`} strokeWidth="0.6" strokeOpacity="0.5" />
          <path d="M98 188 C84 202 88 222 106 228 C114 212 108 198 98 188 Z" fill={`url(#${sageId})`} stroke={`url(#${goldId})`} strokeWidth="0.6" strokeOpacity="0.5" />

          {/* Side sprig leaves */}
          <path d="M138 30 C148 14 168 14 176 28 C162 36 148 36 138 30 Z" fill={`url(#${sageId})`} stroke={`url(#${goldId})`} strokeWidth="0.55" strokeOpacity="0.45" />
          <path d="M174 42 C188 30 206 34 212 48 C196 54 182 50 174 42 Z" fill={`url(#${seafoamId})`} stroke={`url(#${goldId})`} strokeWidth="0.55" strokeOpacity="0.45" />

          {/* Layered cotton-candy blossoms */}
          <WatercolorBlossom cx={54} cy={46} scale={1.12} petalColor="#F9D5E5" innerColor="#FDFBF7" goldId={goldId} />
          <WatercolorBlossom cx={124} cy={48} scale={0.78} petalColor="#EAD8F8" innerColor="#FDFBF7" goldId={goldId} />
          <WatercolorBlossom cx={64} cy={126} scale={0.86} petalColor={`url(#${blushId})`} innerColor="#FCEAF2" goldId={goldId} />
          <WatercolorBlossom cx={182} cy={104} scale={0.65} petalColor="#DCEEFB" innerColor="#FDFBF7" goldId={goldId} />
        </>
      ) : (
        <>
          {/* Coastal palm frond & sea-lavender stems */}
          <path
            d="M10 10 C72 34 144 74 226 138"
            stroke={`url(#${goldId})`}
            strokeWidth="1.2"
            strokeOpacity="0.74"
            strokeLinecap="round"
          />
          <path
            d="M12 14 C48 82 88 152 138 230"
            stroke={`url(#${goldId})`}
            strokeWidth="1.1"
            strokeOpacity="0.68"
            strokeLinecap="round"
          />

          {/* Tapered coastal palm leaflets */}
          <path d="M48 28 C78 12 114 10 144 22 C108 32 76 34 48 28 Z" fill={`url(#${seafoamId})`} stroke={`url(#${goldId})`} strokeWidth="0.55" strokeOpacity="0.48" />
          <path d="M84 44 C118 28 156 30 186 44 C150 52 114 52 84 44 Z" fill={`url(#${sageId})`} stroke={`url(#${goldId})`} strokeWidth="0.55" strokeOpacity="0.48" />
          <path d="M120 66 C154 52 192 56 220 74 C184 80 148 76 120 66 Z" fill={`url(#${seafoamId})`} stroke={`url(#${goldId})`} strokeWidth="0.55" strokeOpacity="0.48" />
          <path d="M156 92 C188 82 220 90 242 112 C210 112 178 104 156 92 Z" fill={`url(#${sageId})`} stroke={`url(#${goldId})`} strokeWidth="0.55" strokeOpacity="0.48" />

          {/* Lower palm leaflets */}
          <path d="M36 58 C16 86 12 122 24 152 C38 118 42 86 36 58 Z" fill={`url(#${sageId})`} stroke={`url(#${goldId})`} strokeWidth="0.55" strokeOpacity="0.48" />
          <path d="M58 96 C38 128 36 164 50 194 C64 160 66 126 58 96 Z" fill={`url(#${seafoamId})`} stroke={`url(#${goldId})`} strokeWidth="0.55" strokeOpacity="0.48" />
          <path d="M84 138 C68 170 70 204 86 230 C96 198 94 166 84 138 Z" fill={`url(#${sageId})`} stroke={`url(#${goldId})`} strokeWidth="0.55" strokeOpacity="0.48" />

          {/* Sea-lavender & cotton-candy floral cluster */}
          <WatercolorBlossom cx={76} cy={62} scale={1.06} petalColor="#EAD8F8" innerColor="#FDFBF7" goldId={goldId} />
          <WatercolorBlossom cx={144} cy={78} scale={0.76} petalColor="#F6C6DC" innerColor="#FDFBF7" goldId={goldId} />
          <WatercolorBlossom cx={72} cy={136} scale={0.82} petalColor="#DCEEFB" innerColor="#FDFBF7" goldId={goldId} />
        </>
      )}
    </svg>
  );
}

/**
 * Viewport-framing live swaying botanical clusters + floating cotton-candy petals.
 */
export function LiveBotanicals() {
  return (
    <div
      className="fixed inset-0 z-[5] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Top-Left Live Eucalyptus & Blush Peony Cluster */}
      <div className="animate-leaf-sway-a origin-top-left absolute -top-4 -left-4 w-[160px] sm:w-[250px] lg:w-[320px] opacity-75 sm:opacity-90">
        <BotanicalCornerSpray variant="eucalyptus" className="w-full h-auto" />
      </div>

      {/* Top-Right Live Coastal Palm & Sea-Lavender Cluster (tucked clear of MusicControl) */}
      <div className="animate-leaf-sway-b origin-top-right absolute top-10 -right-6 sm:top-8 sm:-right-4 w-[150px] sm:w-[240px] lg:w-[305px] opacity-72 sm:opacity-88">
        <div style={{ transform: 'scaleX(-1)' }}>
          <BotanicalCornerSpray variant="palm" className="w-full h-auto" />
        </div>
      </div>

      {/* Bottom-Left Shoreline Palm & Blossom Cluster */}
      <div className="animate-leaf-sway-b origin-bottom-left absolute -bottom-6 -left-5 w-[165px] sm:w-[260px] lg:w-[330px] opacity-78 sm:opacity-92">
        <div style={{ transform: 'scaleY(-1)' }}>
          <BotanicalCornerSpray variant="palm" className="w-full h-auto" />
        </div>
      </div>

      {/* Bottom-Right Shoreline Eucalyptus & Peony Cluster */}
      <div className="animate-leaf-sway-a origin-bottom-right absolute -bottom-6 -right-5 w-[165px] sm:w-[260px] lg:w-[330px] opacity-78 sm:opacity-92">
        <div style={{ transform: 'scale(-1, -1)' }}>
          <BotanicalCornerSpray variant="eucalyptus" className="w-full h-auto" />
        </div>
      </div>

      {/* Drifting Cotton-Candy Flower Petals */}
      {FLOATING_PETALS.map((petal) => (
        <svg
          key={petal.id}
          viewBox="0 0 24 24"
          className="animate-petal-fall absolute -top-8"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              '--petal-duration': petal.duration,
              '--petal-delay': petal.delay,
              '--petal-sway': petal.sway,
            } as React.CSSProperties
          }
          fill="none"
        >
          <path
            d="M12 2 C6 7 5 15 12 21 C19 15 18 7 12 2 Z"
            fill={petal.color}
            fillOpacity="0.82"
            stroke={petal.stroke}
            strokeWidth="0.7"
            strokeOpacity="0.55"
          />
        </svg>
      ))}
    </div>
  );
}

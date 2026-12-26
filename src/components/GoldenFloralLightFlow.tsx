import { useId } from 'react';
import { motion } from 'framer-motion';

interface GoldenFloralLightFlowProps {
  phase: 'illuminating' | 'unfolding';
}

const ORBIT_EASE = [0.35, 0.08, 0.25, 1] as const;
const WAVE_EASE = [0.36, 0.14, 0.64, 0.88] as const;
const FADE_EASE = [0.22, 1, 0.36, 1] as const;

interface Point {
  x: number;
  y: number;
}

// 72 points tracing the exact circular ornate gold medallion outer rim in /images/envelope-cover.jpg
// Centered at (288, 513.5), starting at 6 o'clock (Math.PI / 2) and stepping clockwise so
// the 2x revolving shimmer stays in exact lockstep with emblemSweepMaskId (rotate: 0 -> 720).
function buildCircularPoints(
  cx: number,
  cy: number,
  radius: number,
  steps = 72
): Point[] {
  const points: Point[] = [];
  for (let i = 0; i < steps; i++) {
    const angle = Math.PI / 2 + (i / steps) * Math.PI * 2;
    points.push({
      x: Number((cx + radius * Math.cos(angle)).toFixed(2)),
      y: Number((cy + radius * Math.sin(angle)).toFixed(2)),
    });
  }
  return points;
}

const WAX_SEAL_CENTER = { x: 288, y: 513.5 };
const MONOGRAM_CENTER = { x: 287.5, y: 512.5 };
const WAX_SEAL_CONTOUR_POINTS: Point[] = buildCircularPoints(
  MONOGRAM_CENTER.x,
  MONOGRAM_CENTER.y,
  74.5,
  72
);
const WAX_SEAL_CLIP_POINTS: Point[] = buildCircularPoints(
  WAX_SEAL_CENTER.x,
  WAX_SEAL_CENTER.y,
  138.5,
  72
);

function buildSmoothClosedPath(points: Point[]): string {
  const n = points.length;
  const mid = (a: Point, b: Point) => ({
    x: Number(((a.x + b.x) / 2).toFixed(2)),
    y: Number(((a.y + b.y) / 2).toFixed(2)),
  });

  const startMid = mid(points[n - 1], points[0]);
  const segments: string[] = [`M ${startMid.x} ${startMid.y}`];

  for (let i = 0; i < n; i++) {
    const ctrl = points[i];
    const nextMid = mid(ctrl, points[(i + 1) % n]);
    segments.push(`Q ${ctrl.x} ${ctrl.y} ${nextMid.x} ${nextMid.y}`);
  }

  segments.push('Z');
  return segments.join(' ');
}

const WAX_SEAL_EDGE_PATH = buildSmoothClosedPath(WAX_SEAL_CONTOUR_POINTS);

export const WAX_SEAL_CLIP_POLYGON = `polygon(${WAX_SEAL_CLIP_POINTS.map(
  (pt) => `${((pt.x / 576) * 100).toFixed(2)}% ${((pt.y / 1024) * 100).toFixed(2)}%`
).join(', ')})`;

interface StagedSparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

// Each starlight glint blooms right as r(t) crosses its radial distance from (288, 513.5)
// on the Islamic geometric star-lattice nodes, diagonal gold bands, cartouche & corners.
const STAGED_FLORAL_SPARKLES: StagedSparkle[] = [
  { id: 1, x: 288, y: 728, size: 15, delay: 1.92 },
  { id: 2, x: 100, y: 396, size: 14, delay: 1.95 },
  { id: 3, x: 476, y: 396, size: 14, delay: 1.95 },
  { id: 4, x: 100, y: 628, size: 14, delay: 1.95 },
  { id: 5, x: 476, y: 628, size: 14, delay: 1.95 },
  { id: 6, x: 288, y: 258, size: 16, delay: 2.12 },
  { id: 7, x: 88, y: 260, size: 14, delay: 2.45 },
  { id: 8, x: 488, y: 260, size: 14, delay: 2.45 },
  { id: 9, x: 88, y: 765, size: 14, delay: 2.45 },
  { id: 10, x: 488, y: 765, size: 14, delay: 2.45 },
  { id: 11, x: 150, y: 215, size: 14, delay: 2.49 },
  { id: 12, x: 426, y: 215, size: 14, delay: 2.49 },
  { id: 13, x: 150, y: 812, size: 14, delay: 2.49 },
  { id: 14, x: 426, y: 812, size: 14, delay: 2.49 },
  { id: 15, x: 288, y: 162, size: 17, delay: 2.60 },
  { id: 16, x: 288, y: 868, size: 17, delay: 2.62 },
  { id: 17, x: 56, y: 92, size: 15, delay: 3.25 },
  { id: 18, x: 520, y: 92, size: 15, delay: 3.25 },
  { id: 19, x: 56, y: 936, size: 15, delay: 3.25 },
  { id: 20, x: 520, y: 936, size: 15, delay: 3.25 },
];

const DIAGONAL_SEAM_PATHS = [
  { id: 'seam-tl', d: 'M 218 395 L 16 16', isTop: true },
  { id: 'seam-tr', d: 'M 358 395 L 560 16', isTop: true },
  { id: 'seam-bl', d: 'M 218 632 L 16 1008', isTop: false },
  { id: 'seam-br', d: 'M 358 632 L 560 1008', isTop: false },
] as const;

const HORIZONTAL_BAND_PATHS = [
  { id: 'band-ul', d: 'M 146 260 L 16 260' },
  { id: 'band-ur', d: 'M 430 260 L 560 260' },
  { id: 'band-ll', d: 'M 146 772 L 16 772' },
  { id: 'band-lr', d: 'M 430 772 L 560 772' },
] as const;

const CARTOUCHE_BOT_PATHS = [
  { id: 'cartouche-bot-l', d: 'M 102 162 L 288 162' },
  { id: 'cartouche-bot-r', d: 'M 474 162 L 288 162' },
] as const;

const CARTOUCHE_TOP_PATHS = [
  { id: 'cartouche-top-l', d: 'M 102 42 L 288 42' },
  { id: 'cartouche-top-r', d: 'M 474 42 L 288 42' },
] as const;

const OUTER_BORDER_PATHS = [
  { id: 'border-top-l', d: 'M 16 16 L 288 16' },
  { id: 'border-top-r', d: 'M 560 16 L 288 16' },
  { id: 'border-bot-l', d: 'M 16 1008 L 288 1008' },
  { id: 'border-bot-r', d: 'M 560 1008 L 288 1008' },
  { id: 'edge-l-top', d: 'M 16 16 L 16 513.5' },
  { id: 'edge-l-bot', d: 'M 16 1008 L 16 513.5' },
  { id: 'edge-r-top', d: 'M 560 16 L 560 513.5' },
  { id: 'edge-r-bot', d: 'M 560 1008 L 560 513.5' },
] as const;

/**
 * iOS-Safari-optimized 576x1024 golden light choreography synchronized 1:1 to the
 * Islamic geometric star-lattice & ornate gold A & S medallion envelope:
 *   Act 1 (0.00s - 1.53s): Softly smudged golden light (tightly scoped 266x266 blur)
 *                          traces the inner A & S monogram ring for TWO full revolutions,
 *                          illuminating the carved wreath & inner A & S in lockstep.
 *   Act 2 (1.52s - 3.95s): Pure-GPU radial-gradient ring mask reveals the molten-gold
 *                          lattice shockwave, paired with layered translucent vector
 *                          tracers (zero per-path SVG blurs) and gradient-halo sparkles.
 *   Act 3 (3.95s+):        Dissolves smoothly as the hardware-accelerated Top flap lifts.
 */
export function GoldenFloralLightFlow({ phase }: GoldenFloralLightFlowProps) {
  const uid = useId().replace(/:/g, '');
  const smudgeWideId = `tw-smudge-wide-${uid}`;
  const smudgeSoftId = `tw-smudge-soft-${uid}`;

  const waveBandGradId = `tw-wave-band-grad-${uid}`;
  const subtleWakeGradId = `tw-subtle-wake-grad-${uid}`;
  const waveBandMaskId = `tw-wave-band-mask-${uid}`;
  const subtleWakeMaskId = `tw-subtle-wake-mask-${uid}`;
  const emblemSpotGradId = `tw-emblem-spot-grad-${uid}`;
  const emblemSweepMaskId = `tw-emblem-sweep-mask-${uid}`;
  const sparkleHaloGradId = `tw-sparkle-halo-grad-${uid}`;

  const isUnfolding = phase === 'unfolding';

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={
        isUnfolding
          ? {
              opacity: 0,
              transition: { duration: 0.37, ease: FADE_EASE },
            }
          : { opacity: 1 }
      }
      className="pointer-events-none absolute inset-0 z-35 overflow-hidden"
    >
      {/* Subtle radial ignition halo softly warming across both revolutions (0.00s - 1.65s) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{
          opacity: [0, 0.28, 0.55, 0],
          scale: [0.72, 1.0, 1.2, 1.48],
          transition: { duration: 1.65, times: [0, 0.55, 0.86, 1], ease: ORBIT_EASE },
        }}
        className="absolute top-[50.05%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-[20%] w-[35%] rounded-full"
        style={{
          mixBlendMode: 'screen',
          willChange: 'transform, opacity',
          background:
            'radial-gradient(circle, rgba(255, 248, 212, 0.62) 0%, rgba(244, 208, 108, 0.34) 48%, transparent 74%)',
        }}
      />

      {/* Precision 576x1024 SVG: Act 1 Scoped Smudged 2x Orbit + Act 2 GPU Vector/Gradient Shockwave */}
      <svg
        viewBox="0 0 576 1024"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          {/* Tightly scoped 266x266 blur filters around the A & S medallion ONLY (~88% less pixel area on iOS) */}
          <filter
            id={smudgeWideId}
            filterUnits="userSpaceOnUse"
            x="155"
            y="380"
            width="266"
            height="266"
          >
            <feGaussianBlur stdDeviation="9" />
          </filter>

          <filter
            id={smudgeSoftId}
            filterUnits="userSpaceOnUse"
            x="155"
            y="380"
            width="266"
            height="266"
          >
            <feGaussianBlur stdDeviation="5" />
          </filter>

          {/* Soft feathered radial light spot for A & S revolving shimmer */}
          <radialGradient id={emblemSpotGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Pure-GPU hollow feathered ring gradient replacing feGaussianBlur stdDeviation=24 inside mask */}
          <radialGradient id={waveBandGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="64%" stopColor="#FFFFFF" stopOpacity="0.58" />
            <stop offset="76%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="88%" stopColor="#FFFFFF" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Pure-GPU soft trailing afterglow disk gradient replacing mask blur */}
          <radialGradient id={subtleWakeGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="66%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="86%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Shared soft golden halo behind every starlight glint (zero per-sparkle SVG blurs) */}
          <radialGradient id={sparkleHaloGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0.92" />
            <stop offset="35%" stopColor="#FFE99E" stopOpacity="0.55" />
            <stop offset="72%" stopColor="#F2CE68" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F2CE68" stopOpacity="0" />
          </radialGradient>

          {/* Mask for inner A & S letter monogram: revolves clockwise TWICE (0 -> 720 deg) in 100% lockstep */}
          <mask id={emblemSweepMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="576" height="1024">
            <rect x="0" y="0" width="576" height="1024" fill="#000000" />
            <g transform="translate(287.5 512.5)">
              <motion.g
                initial={{ rotate: 0 }}
                animate={{
                  rotate: 720,
                  transition: { duration: 1.53, ease: ORBIT_EASE },
                }}
                style={{ transformOrigin: '0px 0px' }}
              >
                <ellipse cx="0" cy="36" rx="58" ry="48" fill={`url(#${emblemSpotGradId})`} />
              </motion.g>
            </g>
          </mask>

          {/* Mask A: GPU-scaled Traveling Hollow Ring Band (starts at 1.52s right after 2nd revolution) */}
          <mask id={waveBandMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="576" height="1024">
            <rect x="0" y="0" width="576" height="1024" fill="#000000" />
            <g transform="translate(288 513.5)">
              <motion.g
                style={{ transformOrigin: '0px 0px' }}
                initial={{ scale: 0.22, opacity: 0 }}
                animate={{
                  scale: 1.28,
                  opacity: [0, 1, 1, 0],
                  transition: {
                    scale: { delay: 1.52, duration: 2.43, ease: WAVE_EASE },
                    opacity: { delay: 1.52, duration: 2.43, times: [0, 0.06, 0.88, 1] },
                  },
                }}
              >
                <circle cx="0" cy="0" r="640" fill={`url(#${waveBandGradId})`} />
              </motion.g>
            </g>
          </mask>

          {/* Mask B: GPU-scaled Whisper-Soft Afterglow Wake trailing behind the moving ring */}
          <mask id={subtleWakeMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="576" height="1024">
            <rect x="0" y="0" width="576" height="1024" fill="#000000" />
            <g transform="translate(288 513.5)">
              <motion.g
                style={{ transformOrigin: '0px 0px' }}
                initial={{ scale: 0.16, opacity: 0 }}
                animate={{
                  scale: 1.15,
                  opacity: [0, 1, 1],
                  transition: {
                    scale: { delay: 1.52, duration: 2.43, ease: WAVE_EASE },
                    opacity: { delay: 1.52, duration: 0.27 },
                  },
                }}
              >
                <circle cx="0" cy="0" r="640" fill={`url(#${subtleWakeGradId})`} />
              </motion.g>
            </g>
          </mask>
        </defs>

        {/* =================================================================
            ACT 1 (0.00s - 1.53s): SMUDGED GOLDEN LIGHT TRACING A & S MONOGRAM RING x2
           ================================================================= */}
        <g style={{ mixBlendMode: 'screen' }}>
          {/* Single wide scoped blur pass: full inner monogram ring warming across Rev 1 & peaking Rev 2 */}
          <g filter={`url(#${smudgeWideId})`}>
            <motion.path
              d={WAX_SEAL_EDGE_PATH}
              stroke="#FFE896"
              strokeWidth="14"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.28, 0.62, 0.78, 0],
                transition: {
                  duration: 1.7,
                  times: [0, 0.35, 0.7, 0.88, 1],
                  ease: ORBIT_EASE,
                },
              }}
            />
          </g>

          {/* Single soft scoped blur pass grouping all 3 orbiting comet arcs */}
          <g filter={`url(#${smudgeSoftId})`}>
            {/* Layer 1: Wide smudged golden haze tail — 2 full revolutions (100 -> -100) */}
            <motion.path
              d={WAX_SEAL_EDGE_PATH}
              pathLength={100}
              stroke="#F5CC5C"
              strokeWidth="18"
              strokeLinecap="round"
              strokeDasharray="44 56"
              initial={{ strokeDashoffset: 100, opacity: 0 }}
              animate={{
                strokeDashoffset: -100,
                opacity: [0, 0.78, 0.88, 0.95, 0.15],
                transition: {
                  strokeDashoffset: { duration: 1.53, ease: ORBIT_EASE },
                  opacity: { duration: 1.59, times: [0, 0.08, 0.5, 0.9, 1] },
                },
              }}
            />

            {/* Layer 2: Diffused mid-gold mist trail — 2 full revolutions */}
            <motion.path
              d={WAX_SEAL_EDGE_PATH}
              pathLength={100}
              stroke="#FFE99E"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="28 72"
              initial={{ strokeDashoffset: 100, opacity: 0 }}
              animate={{
                strokeDashoffset: -100,
                opacity: [0, 0.82, 0.92, 1, 0.1],
                transition: {
                  strokeDashoffset: { duration: 1.53, ease: ORBIT_EASE },
                  opacity: { duration: 1.59, times: [0, 0.08, 0.5, 0.9, 1] },
                },
              }}
            />

            {/* Layer 3: Soft glowing head smudge (zero sharp/crisp edges) — 2 full revolutions */}
            <motion.path
              d={WAX_SEAL_EDGE_PATH}
              pathLength={100}
              stroke="#FFF7D4"
              strokeWidth="13"
              strokeLinecap="round"
              strokeDasharray="11 89"
              initial={{ strokeDashoffset: 100, opacity: 0 }}
              animate={{
                strokeDashoffset: -100,
                opacity: [0, 0.9, 1, 1, 0],
                transition: {
                  strokeDashoffset: { duration: 1.53, ease: ORBIT_EASE },
                  opacity: { duration: 1.59, times: [0, 0.08, 0.5, 0.88, 1] },
                },
              }}
            />
          </g>
        </g>

        {/* Inner A & S Emblem & Sprigs Molten-Gold Shimmer synchronized to the 2x revolution (single GPU image each) */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.25, 0.68, 0.82, 0.24, 0],
            transition: {
              duration: 2.0,
              times: [0, 0.35, 0.72, 0.85, 0.94, 1],
              ease: ORBIT_EASE,
            },
          }}
        >
          <image
            href="/images/envelope-emblem-gold.png?v=geo-v1"
            x="0"
            y="0"
            width="576"
            height="1024"
            style={{
              mixBlendMode: 'screen',
              filter: 'brightness(1.22) saturate(1.38)',
            }}
          />
        </motion.g>

        <motion.g
          mask={`url(#${emblemSweepMaskId})`}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 1, 0.25, 0],
            transition: {
              duration: 1.85,
              times: [0, 0.08, 0.78, 0.9, 1],
              ease: ORBIT_EASE,
            },
          }}
        >
          <image
            href="/images/envelope-emblem-gold.png?v=geo-v1"
            x="0"
            y="0"
            width="576"
            height="1024"
            opacity="1"
            style={{
              mixBlendMode: 'screen',
              filter: 'brightness(1.42) saturate(1.52)',
            }}
          />
        </motion.g>

        {/* =================================================================
            ACT 2 (1.52s - 3.95s): TRAVELING-BAND GOLDEN SHOCKWAVE (GPU-ONLY)
           ================================================================= */}
        {/* Whisper-soft warm afterglow left behind the passing wave */}
        <g mask={`url(#${subtleWakeMaskId})`}>
          <image
            href="/images/envelope-floral-gold.png?v=geo-v1"
            x="0"
            y="0"
            width="576"
            height="1024"
            opacity="0.28"
            style={{
              mixBlendMode: 'screen',
              filter: 'saturate(1.32)',
            }}
          />
        </g>

        {/* Bright molten-gold geometric lattice revealed ONLY inside the GPU-scaled ring band */}
        <g mask={`url(#${waveBandMaskId})`}>
          <image
            href="/images/envelope-floral-gold.png?v=geo-v1"
            x="0"
            y="0"
            width="576"
            height="1024"
            opacity="1"
            style={{
              mixBlendMode: 'screen',
              filter: 'brightness(1.42) saturate(1.5)',
            }}
          />
        </g>

        {/* Precision golden light tracers using layered translucent vector strokes (zero SVG blurs) */}
        <g style={{ mixBlendMode: 'screen' }}>
          {/* 1. Primary 4 Diagonal X-Fold Opening Seams (launching off medallion rim at 1.52s) */}
          {DIAGONAL_SEAM_PATHS.map((seam) => (
            <g key={seam.id}>
              {/* Subtle persistent traced-seam afterglow on the Top V-Flap seams */}
              {seam.isTop && (
                <motion.path
                  d={seam.d}
                  stroke="#FFE896"
                  strokeWidth="6"
                  strokeOpacity="0.45"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: 1,
                    opacity: [0, 0.72, 0.62, 0.35],
                    transition: {
                      pathLength: { delay: 1.58, duration: 1.48, ease: WAVE_EASE },
                      opacity: {
                        delay: 1.58,
                        duration: 2.32,
                        times: [0, 0.18, 0.65, 1],
                        ease: FADE_EASE,
                      },
                    },
                  }}
                />
              )}

              {/* Wide soft golden outer halo */}
              <motion.path
                d={seam.d}
                pathLength={100}
                stroke="#F5CC5C"
                strokeWidth="15"
                strokeOpacity="0.24"
                strokeLinecap="round"
                strokeDasharray="34 120"
                initial={{ strokeDashoffset: 34, opacity: 0 }}
                animate={{
                  strokeDashoffset: -104,
                  opacity: [0, 0.9, 1, 0],
                  transition: {
                    strokeDashoffset: { delay: 1.52, duration: 1.55, ease: WAVE_EASE },
                    opacity: { delay: 1.52, duration: 1.55, times: [0, 0.12, 0.82, 1] },
                  },
                }}
              />

              {/* Warm molten-gold luminous body */}
              <motion.path
                d={seam.d}
                pathLength={100}
                stroke="#FFE99E"
                strokeWidth="6.5"
                strokeOpacity="0.58"
                strokeLinecap="round"
                strokeDasharray="24 120"
                initial={{ strokeDashoffset: 24, opacity: 0 }}
                animate={{
                  strokeDashoffset: -104,
                  opacity: [0, 0.95, 1, 0],
                  transition: {
                    strokeDashoffset: { delay: 1.52, duration: 1.55, ease: WAVE_EASE },
                    opacity: { delay: 1.52, duration: 1.55, times: [0, 0.1, 0.85, 1] },
                  },
                }}
              />

              {/* Bright champagne-gold comet head */}
              <motion.path
                d={seam.d}
                pathLength={100}
                stroke="#FFFDF0"
                strokeWidth="2.8"
                strokeOpacity="0.95"
                strokeLinecap="round"
                strokeDasharray="11 120"
                initial={{ strokeDashoffset: 11, opacity: 0 }}
                animate={{
                  strokeDashoffset: -104,
                  opacity: [0, 1, 0.95, 0],
                  transition: {
                    strokeDashoffset: { delay: 1.52, duration: 1.55, ease: WAVE_EASE },
                    opacity: { delay: 1.52, duration: 1.55, times: [0, 0.08, 0.86, 1] },
                  },
                }}
              />
            </g>
          ))}

          {/* 2. Horizontal Braided Gold Bands (branching outward at 2.08s) */}
          {HORIZONTAL_BAND_PATHS.map((band) => (
            <g key={band.id}>
              <motion.path
                d={band.d}
                pathLength={100}
                stroke="#FFE99E"
                strokeWidth="10"
                strokeOpacity="0.28"
                strokeLinecap="round"
                strokeDasharray="28 120"
                initial={{ strokeDashoffset: 28, opacity: 0 }}
                animate={{
                  strokeDashoffset: -105,
                  opacity: [0, 0.95, 0],
                  transition: {
                    strokeDashoffset: { delay: 2.08, duration: 0.95, ease: WAVE_EASE },
                    opacity: { delay: 2.08, duration: 0.95, times: [0, 0.2, 1] },
                  },
                }}
              />
              <motion.path
                d={band.d}
                pathLength={100}
                stroke="#FFFDF0"
                strokeWidth="2.5"
                strokeOpacity="0.95"
                strokeLinecap="round"
                strokeDasharray="14 120"
                initial={{ strokeDashoffset: 14, opacity: 0 }}
                animate={{
                  strokeDashoffset: -105,
                  opacity: [0, 0.95, 0],
                  transition: {
                    strokeDashoffset: { delay: 2.08, duration: 0.95, ease: WAVE_EASE },
                    opacity: { delay: 2.08, duration: 0.95, times: [0, 0.2, 1] },
                  },
                }}
              />
            </g>
          ))}

          {/* 3a. Bismillah Lower Cartouche Frame (meeting cleanly at x = 288) */}
          {CARTOUCHE_BOT_PATHS.map((seg) => (
            <g key={seg.id}>
              <motion.path
                d={seg.d}
                pathLength={100}
                stroke="#FFE99E"
                strokeWidth="10"
                strokeOpacity="0.28"
                strokeLinecap="round"
                strokeDasharray="28 120"
                initial={{ strokeDashoffset: 28, opacity: 0 }}
                animate={{
                  strokeDashoffset: -105,
                  opacity: [0, 0.95, 0],
                  transition: {
                    strokeDashoffset: { delay: 2.42, duration: 1.05, ease: WAVE_EASE },
                    opacity: { delay: 2.42, duration: 1.05, times: [0, 0.22, 1] },
                  },
                }}
              />
              <motion.path
                d={seg.d}
                pathLength={100}
                stroke="#FFFDF0"
                strokeWidth="2.5"
                strokeOpacity="0.95"
                strokeLinecap="round"
                strokeDasharray="14 120"
                initial={{ strokeDashoffset: 14, opacity: 0 }}
                animate={{
                  strokeDashoffset: -105,
                  opacity: [0, 0.95, 0],
                  transition: {
                    strokeDashoffset: { delay: 2.42, duration: 1.05, ease: WAVE_EASE },
                    opacity: { delay: 2.42, duration: 1.05, times: [0, 0.22, 1] },
                  },
                }}
              />
            </g>
          ))}

          {/* 3b. Bismillah Upper Cartouche Frame (meeting cleanly at x = 288) */}
          {CARTOUCHE_TOP_PATHS.map((seg) => (
            <g key={seg.id}>
              <motion.path
                d={seg.d}
                pathLength={100}
                stroke="#FFE99E"
                strokeWidth="10"
                strokeOpacity="0.28"
                strokeLinecap="round"
                strokeDasharray="28 120"
                initial={{ strokeDashoffset: 28, opacity: 0 }}
                animate={{
                  strokeDashoffset: -105,
                  opacity: [0, 0.95, 0],
                  transition: {
                    strokeDashoffset: { delay: 2.75, duration: 1.05, ease: WAVE_EASE },
                    opacity: { delay: 2.75, duration: 1.05, times: [0, 0.22, 1] },
                  },
                }}
              />
              <motion.path
                d={seg.d}
                pathLength={100}
                stroke="#FFFDF0"
                strokeWidth="2.5"
                strokeOpacity="0.95"
                strokeLinecap="round"
                strokeDasharray="14 120"
                initial={{ strokeDashoffset: 14, opacity: 0 }}
                animate={{
                  strokeDashoffset: -105,
                  opacity: [0, 0.95, 0],
                  transition: {
                    strokeDashoffset: { delay: 2.75, duration: 1.05, ease: WAVE_EASE },
                    opacity: { delay: 2.75, duration: 1.05, times: [0, 0.22, 1] },
                  },
                }}
              />
            </g>
          ))}

          {/* 4. Outer Top/Bottom & Left/Right Gold Perimeter Border Frame (completing at 3.90s) */}
          {OUTER_BORDER_PATHS.map((seg) => (
            <g key={seg.id}>
              <motion.path
                d={seg.d}
                pathLength={100}
                stroke="#FFE99E"
                strokeWidth="10"
                strokeOpacity="0.28"
                strokeLinecap="round"
                strokeDasharray="28 120"
                initial={{ strokeDashoffset: 28, opacity: 0 }}
                animate={{
                  strokeDashoffset: -105,
                  opacity: [0, 0.95, 0],
                  transition: {
                    strokeDashoffset: { delay: 2.85, duration: 1.05, ease: WAVE_EASE },
                    opacity: { delay: 2.85, duration: 1.05, times: [0, 0.22, 1] },
                  },
                }}
              />
              <motion.path
                d={seg.d}
                pathLength={100}
                stroke="#FFFDF0"
                strokeWidth="2.5"
                strokeOpacity="0.95"
                strokeLinecap="round"
                strokeDasharray="14 120"
                initial={{ strokeDashoffset: 14, opacity: 0 }}
                animate={{
                  strokeDashoffset: -105,
                  opacity: [0, 0.95, 0],
                  transition: {
                    strokeDashoffset: { delay: 2.85, duration: 1.05, ease: WAVE_EASE },
                    opacity: { delay: 2.85, duration: 1.05, times: [0, 0.22, 1] },
                  },
                }}
              />
            </g>
          ))}
        </g>

        {/* Starlight glints using shared radial-gradient halos (zero per-sparkle SVG blurs) */}
        {STAGED_FLORAL_SPARKLES.map((sparkle) => (
          <motion.g
            key={sparkle.id}
            transform={`translate(${sparkle.x} ${sparkle.y})`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.15, 0.65],
              opacity: [0, 0.95, 0],
              transition: {
                delay: sparkle.delay,
                duration: 0.57,
                times: [0, 0.4, 1],
                ease: FADE_EASE,
              },
            }}
          >
            <g transform={`scale(${sparkle.size / 24})`}>
              <circle cx="0" cy="0" r="13" fill={`url(#${sparkleHaloGradId})`} />
              <path
                d="M0 -11 L2.4 -2.4 L11 0 L2.4 2.4 L0 11 L-2.4 2.4 L-11 0 L-2.4 -2.4 Z"
                fill="#FFFDF2"
              />
              <circle cx="0" cy="0" r="2.3" fill="#F2CE68" />
            </g>
          </motion.g>
        ))}
      </svg>
    </motion.div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from '../utils/motion';
import { GoldenFloralLightFlow, WAX_SEAL_CLIP_POLYGON } from './GoldenFloralLightFlow';

interface CoverOverlayProps {
  onStartOpening: () => void;
  onRevealMain: () => void;
  onFinish: () => void;
}

type CoverPhase = 'idle' | 'illuminating' | 'unfolding';

const FLAP_EASE = [0.28, 0.05, 0.25, 1] as const;
const PREDECODE_ASSETS = [
  '/images/envelope-open-base.jpg?v=geo-v1',
  '/images/envelope-emblem-gold.png?v=geo-v1',
  '/images/envelope-floral-gold.png?v=geo-v1',
] as const;

export function CoverOverlay({
  onStartOpening,
  onRevealMain,
  onFinish,
}: CoverOverlayProps) {
  const [phase, setPhase] = useState<CoverPhase>('idle');
  const [isDesktopBackdrop, setIsDesktopBackdrop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(min-width: 768px)').matches;
  });
  const shouldReduceMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    // Pre-decode envelope & golden relief textures so tap & Act 3 flap lift have zero decode hitch on iOS
    PREDECODE_ASSETS.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      if (typeof img.decode === 'function') {
        void img.decode().catch(() => {});
      }
    });

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      const mq = window.matchMedia('(min-width: 768px)');
      const onChange = (event: MediaQueryListEvent) => {
        setIsDesktopBackdrop(event.matches);
      };
      setIsDesktopBackdrop(mq.matches);
      mq.addEventListener('change', onChange);
      return () => {
        mq.removeEventListener('change', onChange);
      };
    }
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const isBusy = phase !== 'idle';
  const isUnfolding = phase === 'unfolding';

  const handleTriggerOpen = () => {
    if (isBusy) return;
    onStartOpening();

    if (shouldReduceMotion) {
      onRevealMain();
      setPhase('unfolding');
      timersRef.current.push(window.setTimeout(() => onFinish(), 400));
      return;
    }

    // Act 1 & 2 (0.00s - 3.95s): Smudged golden light revolves twice around A & S emblem
    // + shimmers A & S inside, then glides as a shockwave through the embossed florals & text.
    setPhase('illuminating');

    // Act 3 (3.95s - 5.02s): Top flap lifts upward while the entire envelope dissolves
    // simultaneously directly into the painted pastel coastal Nikah invitation.
    timersRef.current.push(
      window.setTimeout(() => {
        onRevealMain();
        setPhase('unfolding');
      }, 3950),
      window.setTimeout(() => onFinish(), 5020)
    );
  };

  return (
    <motion.div
      key="envelope-cover-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Nikah Invitation Envelope — Afrah Zameen and Suhail Ahamed"
      initial={{ opacity: 1 }}
      animate={
        isUnfolding
          ? {
              opacity: 0,
              transition: {
                delay: shouldReduceMotion ? 0 : 0.12,
                duration: shouldReduceMotion ? 0.35 : 0.88,
                ease: LUXURY_EASE,
              },
            }
          : { opacity: 1 }
      }
      className="fixed inset-0 z-50 flex items-center justify-center h-[100dvh] w-full overflow-hidden p-0 select-none"
      style={{
        background:
          'linear-gradient(180deg, #F0EADF 0%, #ECE5D7 22%, #E8E0D0 52%, #E3D9C6 82%, #DDD2BD 100%)',
      }}
    >
      {/* ENVELOPE LAYER (Pure GPU opacity dissolve directly into the Hero page while top flap opens) */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
          {/* Widescreen ambient blurred geometric parchment backdrop filling edge-to-edge on desktop only */}
          {isDesktopBackdrop && (
            <>
              <img
                src="/images/envelope-cover.jpg?v=geo-v1"
                alt=""
                aria-hidden="true"
                decoding="async"
                className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover scale-110 blur-2xl opacity-55 saturate-110"
                draggable={false}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-0 bg-[#EFE9DC]/35"
              />
            </>
          )}

          {/* Full-Height Pixel-Exact Center Envelope Stage (576x1024, 9:16) */}
          <div
            className="envelope-stage envelope-fullbleed-feather relative z-10 shrink-0"
            style={{
              height: '100dvh',
              width: 'calc(100dvh * 576 / 1024)',
            }}
          >
            <div
              className="relative h-full w-full"
              style={{
                transformStyle: 'preserve-3d',
                WebkitTransformStyle: 'preserve-3d',
              }}
            >
              {/* Soft Pearlescent Champagne-Ivory Interior Paper Surface */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                  background:
                    'linear-gradient(180deg, #FBF7EE 0%, #F5EEE0 55%, #EDE4D3 100%)',
                }}
              />

              {/* CLOSED / ILLUMINATING BASE ENVELOPE IMAGE */}
              {!isUnfolding && (
                <div
                  onClick={handleTriggerOpen}
                  className={`group absolute inset-0 z-20 overflow-hidden touch-manipulation [-webkit-tap-highlight-color:transparent] ${
                    isBusy ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <img
                    src="/images/envelope-cover.jpg?v=geo-v1"
                    alt="Nikah Invitation Envelope — Afrah Zameen and Suhail Ahamed"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                      isBusy ? '' : 'group-hover:scale-[1.008]'
                    }`}
                    draggable={false}
                  />

                  {/* Idle gentle shimmer before tap */}
                  {phase === 'idle' && (
                    <>
                      <div
                        aria-hidden="true"
                        className="animate-floral-gold-sweep pointer-events-none absolute top-[12%] left-1/2 -translate-x-1/2 h-[30%] w-[78%] rounded-full"
                        style={{
                          background:
                            'radial-gradient(ellipse at center, rgba(255, 243, 198, 0.26) 0%, rgba(231, 202, 120, 0.11) 55%, transparent 78%)',
                        }}
                      />

                      <div
                        aria-hidden="true"
                        className="animate-seal-golden-aura pointer-events-none absolute top-[50.15%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-[34%] w-[60%] rounded-full"
                        style={{
                          background:
                            'radial-gradient(circle, rgba(255, 244, 198, 0.52) 0%, rgba(231, 202, 120, 0.24) 48%, transparent 74%)',
                        }}
                      />

                      <div
                        aria-hidden="true"
                        className="animate-floral-gold-sweep pointer-events-none absolute bottom-[8%] left-1/2 -translate-x-1/2 h-[32%] w-[78%] rounded-full"
                        style={{
                          background:
                            'radial-gradient(ellipse at center, rgba(255, 243, 198, 0.24) 0%, rgba(231, 202, 120, 0.10) 55%, transparent 78%)',
                        }}
                      />
                    </>
                  )}

                  {/* Accessible Interactive Hotspot on Circular Gold Medallion (active only while idle) */}
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTriggerOpen();
                    }}
                    aria-label="Open Nikah Invitation — Tap A and S Wax Seal"
                    className="absolute top-[50.15%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-[27.2%] w-[48.4%] rounded-full touch-manipulation [-webkit-tap-highlight-color:transparent] transition-shadow duration-300 hover:shadow-[0_0_28px_rgba(231,202,120,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89F45] cursor-pointer disabled:cursor-default"
                  />
                </div>
              )}

              {/* ACT 1 & 2 GOLDEN LIGHT CHOREOGRAPHY OVERLAY */}
              {isBusy && !shouldReduceMotion && (
                <GoldenFloralLightFlow
                  phase={isUnfolding ? 'unfolding' : 'illuminating'}
                />
              )}

              {/* ACT 3: TOP FLAP + INTACT ORNATE GOLD MEDALLION LIFT FIRST IN 3D */}
              {isUnfolding && (
                <>
                  {/* Left Flap — seal-free geometric lattice stays calmly in place */}
                  <div
                    aria-hidden="true"
                    className="envelope-flap-3d pointer-events-none absolute inset-0 z-20"
                  >
                    <div
                      className="h-full w-full overflow-hidden"
                      style={{ clipPath: 'polygon(0% 0%, 50.5% 50.15%, 0% 100%)' }}
                    >
                      <img
                        src="/images/envelope-open-base.jpg?v=geo-v1"
                        alt=""
                        className="h-full w-full object-cover"
                        draggable={false}
                      />
                    </div>
                  </div>

                  {/* Right Flap — seal-free geometric lattice stays calmly in place */}
                  <div
                    aria-hidden="true"
                    className="envelope-flap-3d pointer-events-none absolute inset-0 z-20"
                  >
                    <div
                      className="h-full w-full overflow-hidden"
                      style={{ clipPath: 'polygon(100% 0%, 49.5% 50.15%, 100% 100%)' }}
                    >
                      <img
                        src="/images/envelope-open-base.jpg?v=geo-v1"
                        alt=""
                        className="h-full w-full object-cover"
                        draggable={false}
                      />
                    </div>
                  </div>

                  {/* Bottom Flap — seal-free geometric lattice pocket stays calmly in place */}
                  <div
                    aria-hidden="true"
                    className="envelope-flap-3d pointer-events-none absolute inset-0 z-30"
                  >
                    <div
                      className="h-full w-full overflow-hidden"
                      style={{ clipPath: 'polygon(0% 100%, 50% 49.8%, 100% 100%)' }}
                    >
                      <img
                        src="/images/envelope-open-base.jpg?v=geo-v1"
                        alt=""
                        className="h-full w-full object-cover"
                        draggable={false}
                      />
                    </div>
                  </div>

                  {/* Top Flap + Intact Circular Gold Medallion — TWO-SIDED 3D FLAP LIFTS UPWARD FIRST */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ rotateX: 0, y: '0%' }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 0, transition: { duration: 0.3 } }
                        : {
                            rotateX: 108,
                            y: '-1.5%',
                            transition: {
                              delay: 0.01,
                              duration: 0.92,
                              ease: FLAP_EASE,
                            },
                          }
                    }
                    style={{
                      transformOrigin: 'top center',
                      transformStyle: 'preserve-3d',
                      WebkitTransformStyle: 'preserve-3d',
                      willChange: 'transform',
                    }}
                    className="pointer-events-none absolute inset-0 z-35"
                  >
                    {/* Front Face: Geometric Top V-Flap + Exact circular gold A & S Medallion (no drop-shadow filter so iOS stays in 3D GPU layer) */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                      }}
                    >
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 50.5%)' }}
                      >
                        <img
                          src="/images/envelope-cover.jpg?v=geo-v1"
                          alt=""
                          className="h-full w-full object-cover"
                          draggable={false}
                        />
                      </div>

                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ clipPath: WAX_SEAL_CLIP_POLYGON }}
                      >
                        <img
                          src="/images/envelope-cover.jpg?v=geo-v1"
                          alt=""
                          className="h-full w-full object-cover"
                          draggable={false}
                        />
                      </div>

                      {!shouldReduceMotion && (
                        <motion.svg
                          viewBox="0 0 576 1024"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          initial={{ opacity: 0.78 }}
                          animate={{ opacity: 0 }}
                          transition={{ duration: 0.68, ease: FLAP_EASE }}
                          className="pointer-events-none absolute inset-0 h-full w-full"
                          fill="none"
                        >
                          <path
                            d="M 16 16 L 218 395 M 560 16 L 358 395 M 218 395 A 137.5 137.5 0 1 0 358 395"
                            stroke="#FFE99E"
                            strokeWidth="12"
                            strokeOpacity="0.34"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 16 16 L 218 395 M 560 16 L 358 395 M 218 395 A 137.5 137.5 0 1 0 358 395"
                            stroke="#FFFDF0"
                            strokeWidth="2.8"
                            strokeOpacity="0.85"
                            strokeLinecap="round"
                          />
                        </motion.svg>
                      )}
                    </div>

                    {/* Back Face: Soft warm champagne-ivory cotton paper lining visible past 90deg */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        transform: 'rotateX(180deg)',
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        clipPath: 'polygon(0% 0%, 100% 0%, 50% 50.5%)',
                        background:
                          'linear-gradient(180deg, #F7F2E8 0%, #EDE5D5 100%)',
                        boxShadow: 'inset 0 -10px 24px rgba(168, 146, 112, 0.14)',
                      }}
                    />
                  </motion.div>
                </>
              )}
            </div>
          </div>
        </div>
    </motion.div>
  );
}

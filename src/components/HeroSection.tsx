import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useViewportVideo } from '../hooks/useViewportVideo';
import { INVITATION_DATA } from '../utils/calendar';
import { LUXURY_EASE } from '../utils/motion';
import { VideoWatermarkPatchFilter } from './VideoWatermarkPatchFilter';

interface HeroSectionProps {
  isRevealed: boolean;
}

const HERO_ENGLISH_SIZE = 'clamp(1.12rem, 4.45vw, 1.52rem)';
const HERO_TAMIL_SIZE = 'clamp(1.18rem, 4.7vw, 1.60rem)';

function detectIOSWebKit(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

type SegmenterCtor = new (
  locale: string,
  options: { granularity: 'grapheme' }
) => { segment(input: string): Iterable<{ segment: string }> };

function splitGraphemes(text: string, locale: string): string[] {
  const Seg = (Intl as { Segmenter?: SegmenterCtor }).Segmenter;
  if (typeof Seg === 'function') {
    const segmenter = new Seg(locale, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

interface AnimatedHeroNameProps {
  text: string;
  isRevealed: boolean;
  startDelay: number;
  shouldReduceMotion: boolean;
  locale?: string;
  staggerStep?: number;
  foilClassName?: string;
}

function AnimatedHeroName({
  text,
  isRevealed,
  startDelay,
  shouldReduceMotion,
  locale = 'en',
  staggerStep = 0.055,
  foilClassName = 'text-gold-foil-hero',
}: AnimatedHeroNameProps) {
  const graphemes = useMemo(() => splitGraphemes(text, locale), [text, locale]);
  const isTamil = locale === 'ta';

  return (
    <>
      {graphemes.map((unit, index) => {
        if (unit === ' ') {
          return (
            <span
              key={`space-${index}`}
              aria-hidden="true"
              className="inline-block"
            >
              {'\u00A0'}
            </span>
          );
        }

        return (
          <motion.span
            key={`${unit}-${index}`}
            aria-hidden="true"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.96 }
            }
            animate={
              shouldReduceMotion
                ? isRevealed
                  ? { opacity: 1 }
                  : { opacity: 0 }
                : isRevealed
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 10, scale: 0.96 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.35, delay: 0 }
                : {
                    delay: startDelay + index * staggerStep,
                    duration: 0.62,
                    ease: LUXURY_EASE,
                  }
            }
            className={`inline-block ${foilClassName} ${
              isTamil
                ? 'px-[0.04em] py-[0.1em]'
                : foilClassName === 'text-gold-foil-hero'
                  ? 'px-[0.05em] -mx-[0.03em] py-[0.06em]'
                  : ''
            }`}
          >
            {unit}
          </motion.span>
        );
      })}
    </>
  );
}

export function HeroSection({ isRevealed }: HeroSectionProps) {
  const hasResetOnRevealRef = useRef(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isIOSWebKit = useMemo(() => detectIOSWebKit(), []);
  const filterUid = useId().replace(/:/g, '');
  const sharpenFilterId = `hero-arch-sharpen-${filterUid}`;
  const watermarkFilterId = `hero-wm-patch-${filterUid}`;

  const { sectionRef, foregroundVideoRef, backdropVideoRef, isDesktop } =
    useViewportVideo({
      enabled: isRevealed,
      shouldReduceMotion,
    });

  useEffect(() => {
    if (!isRevealed || hasScrolled) return;

    const handleScroll = () => {
      if (window.scrollY > 40) {
        setHasScrolled(true);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isRevealed, hasScrolled]);

  const handleScrollDown = () => {
    setHasScrolled(true);
    const behavior: ScrollBehavior = shouldReduceMotion ? 'auto' : 'smooth';
    const countdownSection = document.querySelector(
      'section[aria-label="Countdown to the Nikah Ceremony"]'
    );
    if (countdownSection) {
      countdownSection.scrollIntoView({ behavior, block: 'start' });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior });
    }
  };

  useEffect(() => {
    const video = foregroundVideoRef.current;
    if (!video) return;

    if (shouldReduceMotion) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata finishes loading
      }
      return;
    }

    if (isRevealed && !hasResetOnRevealRef.current) {
      hasResetOnRevealRef.current = true;
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata finishes loading
      }
      if (backdropVideoRef.current) {
        try {
          backdropVideoRef.current.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata finishes loading
        }
      }
      void video.play().catch(() => {});
    }
  }, [backdropVideoRef, foregroundVideoRef, isRevealed, shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Formal Nikah Announcement"
      className="relative z-10 w-full h-[100dvh] min-h-[640px] overflow-hidden flex items-center justify-center bg-[#F5EFE5] [contain:layout_paint]"
    >
      {/* Widescreen ambient blurred video backdrop filling edge-to-edge on desktop */}
      {isDesktop && (
        <video
          ref={backdropVideoRef}
          src="/videos/hero-nikah-roses.mp4"
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full object-cover scale-110 blur-2xl opacity-55 saturate-110"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-0 bg-[#F5EFE5]/30"
      />
      {/* Seamless bottom feather melting Hero into warm ivory divider canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[11%]"
        style={{
          background:
            'linear-gradient(0deg, #F5EFE5 0%, rgba(245, 239, 229, 0.78) 38%, rgba(245, 239, 229, 0.25) 72%, transparent 100%)',
        }}
      />

      <div className="fullpage-video-feather relative z-10 h-full w-full sm:w-[calc(100dvh*9/16)] sm:max-w-full overflow-hidden flex flex-col items-center justify-start text-center">
        {/* Real-time GPU 8-neighbor unsharp-mask filter (skipped on iOS WebKit to avoid CPU convolve lag) */}
        {!isIOSWebKit && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute h-0 w-0 overflow-hidden"
          >
            <defs>
              <filter id={sharpenFilterId} colorInterpolationFilters="sRGB">
                <feConvolveMatrix
                  order="3"
                  kernelMatrix="-0.06 -0.18 -0.06 -0.18 1.96 -0.18 -0.06 -0.18 -0.06"
                  preserveAlpha="true"
                />
              </filter>
            </defs>
          </svg>
        )}

        {/* Real-time GPU clone-patch removing the bottom-right sparkle watermark on all devices */}
        <VideoWatermarkPatchFilter
          id={watermarkFilterId}
          x={0.83}
          y={0.88}
          width={0.16}
          height={0.11}
          dx={0}
          dy={0.075}
        />

        {/* Full-page 9:16 crimson-rose Mughal arch wedding animation (strictly muted for Naan Un audio) */}
        <video
          ref={foregroundVideoRef}
          src="/videos/hero-nikah-roses.mp4"
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          style={{
            filter: isIOSWebKit
              ? `url(#${watermarkFilterId}) contrast(1.06) saturate(1.08) brightness(1.01)`
              : `url(#${sharpenFilterId}) url(#${watermarkFilterId}) contrast(1.04) saturate(1.06) brightness(1.01)`,
            transform: 'translateZ(0)',
          }}
        />

        {/* Whisper-thin center ivory highlight preserving razor-sharp Mughal arch relief */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18.4%] left-1/2 -translate-x-1/2 h-[32%] w-[58%] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255, 252, 246, 0.18) 0%, rgba(253, 248, 240, 0.08) 56%, transparent 80%)',
          }}
        />

        {/* Blessing line, equal-sized English & Tamil names, and invitation line centered inside the wide open cream arch */}
        <div className="absolute inset-x-0 top-[19.0%] sm:top-[17.5%] z-10 flex flex-col items-center px-10 sm:px-12">
          <motion.p
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8 }
            }
            animate={
              shouldReduceMotion
                ? isRevealed
                  ? { opacity: 1 }
                  : { opacity: 0 }
                : isRevealed
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 8 }
            }
            transition={{
              delay: shouldReduceMotion ? 0 : 0.14,
              duration: shouldReduceMotion ? 0.35 : 0.7,
              ease: LUXURY_EASE,
            }}
            className="font-serif-editorial italic font-medium hero-name-glow tracking-[0.06em] text-[#6E5023] mb-1.5 sm:mb-2 select-none"
            style={{ fontSize: 'clamp(0.84rem, 2.95vw, 1.06rem)' }}
          >
            With the blessing of Allah
          </motion.p>

          <h1
            aria-label={INVITATION_DATA.bride}
            className="font-display-royal font-bold hero-name-glow mx-auto whitespace-nowrap select-none tracking-[0.04em]"
            style={{ fontSize: HERO_ENGLISH_SIZE }}
          >
            <AnimatedHeroName
              text={INVITATION_DATA.bride}
              isRevealed={isRevealed}
              startDelay={0.32}
              shouldReduceMotion={shouldReduceMotion}
              staggerStep={0.05}
            />
          </h1>

          <p
            lang="ta"
            aria-label={INVITATION_DATA.brideTamil}
            className="font-tamil-editorial font-normal hero-name-glow mx-auto whitespace-nowrap select-none mt-1"
            style={{ fontSize: HERO_TAMIL_SIZE }}
          >
            <AnimatedHeroName
              text={INVITATION_DATA.brideTamil}
              isRevealed={isRevealed}
              startDelay={0.74}
              shouldReduceMotion={shouldReduceMotion}
              locale="ta"
              staggerStep={0.055}
              foilClassName="text-gold-foil-hero"
            />
          </p>

          <p
            aria-label="weds"
            className="font-serif-editorial italic font-medium hero-name-glow tracking-[0.14em] my-1 select-none"
            style={{ fontSize: 'clamp(0.94rem, 3.5vw, 1.20rem)' }}
          >
            <AnimatedHeroName
              text="weds"
              isRevealed={isRevealed}
              startDelay={1.12}
              shouldReduceMotion={shouldReduceMotion}
              staggerStep={0.07}
              foilClassName="text-weds-gold"
            />
          </p>

          <h2
            aria-label={INVITATION_DATA.groom}
            className="font-display-royal font-bold hero-name-glow mx-auto whitespace-nowrap select-none tracking-[0.04em]"
            style={{ fontSize: HERO_ENGLISH_SIZE }}
          >
            <AnimatedHeroName
              text={INVITATION_DATA.groom}
              isRevealed={isRevealed}
              startDelay={1.42}
              shouldReduceMotion={shouldReduceMotion}
              staggerStep={0.05}
            />
          </h2>

          <p
            lang="ta"
            aria-label={INVITATION_DATA.groomTamil}
            className="font-tamil-editorial font-normal hero-name-glow mx-auto whitespace-nowrap select-none mt-1"
            style={{ fontSize: HERO_TAMIL_SIZE }}
          >
            <AnimatedHeroName
              text={INVITATION_DATA.groomTamil}
              isRevealed={isRevealed}
              startDelay={1.86}
              shouldReduceMotion={shouldReduceMotion}
              locale="ta"
              staggerStep={0.055}
              foilClassName="text-gold-foil-hero"
            />
          </p>

          <motion.p
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8 }
            }
            animate={
              shouldReduceMotion
                ? isRevealed
                  ? { opacity: 1 }
                  : { opacity: 0 }
                : isRevealed
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 8 }
            }
            transition={{
              delay: shouldReduceMotion ? 0 : 2.32,
              duration: shouldReduceMotion ? 0.35 : 0.75,
              ease: LUXURY_EASE,
            }}
            className="font-serif-editorial italic font-medium hero-name-glow tracking-[0.03em] leading-snug text-[#5C4424] mt-2 sm:mt-2.5 max-w-[235px] sm:max-w-[285px] select-none"
            style={{ fontSize: 'clamp(0.84rem, 2.9vw, 0.96rem)' }}
          >
            <strong className="font-bold">Taj family</strong> invite you to witness their Nikah
          </motion.p>

          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8 }
            }
            animate={
              shouldReduceMotion
                ? isRevealed
                  ? { opacity: 1 }
                  : { opacity: 0 }
                : isRevealed
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 8 }
            }
            transition={{
              delay: shouldReduceMotion ? 0 : 2.58,
              duration: shouldReduceMotion ? 0.35 : 0.75,
              ease: LUXURY_EASE,
            }}
            className="mt-1 flex flex-col items-center select-none"
          >
            <div className="flex items-center justify-center gap-2 mb-0.5" aria-hidden="true">
              <span className="h-[1px] w-7 sm:w-9 bg-gradient-to-r from-transparent to-[#C89F45]" />
              <span className="text-[0.46rem] text-[#B38728]">✦</span>
              <span className="h-[1px] w-7 sm:w-9 bg-gradient-to-l from-transparent to-[#C89F45]" />
            </div>

            <p className="hero-name-glow leading-snug select-none whitespace-nowrap">
              <span
                className="font-date-royal font-semibold tracking-[0.1em] text-gold-foil-hero uppercase"
                style={{ fontSize: 'clamp(0.86rem, 3.0vw, 1.02rem)' }}
              >
                January 24, 2027
              </span>
            </p>

            <p
              className="font-date-royal font-semibold hero-name-glow tracking-[0.24em] text-[#8E6520] mt-0.5 select-none"
              style={{ fontSize: 'clamp(0.68rem, 2.35vw, 0.82rem)' }}
            >
              {INVITATION_DATA.timeDisplay}
            </p>
          </motion.div>
        </div>

        {/* Translucent Animated Hand Scroll Indicator (disappears permanently once scrolled) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={
            isRevealed && !hasScrolled
              ? {
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: shouldReduceMotion ? 0.1 : 2.65,
                    duration: shouldReduceMotion ? 0.25 : 0.65,
                    ease: LUXURY_EASE,
                  },
                }
              : {
                  opacity: 0,
                  y: 8,
                  transition: {
                    delay: 0,
                    duration: 0.35,
                    ease: LUXURY_EASE,
                  },
                }
          }
          className={`absolute bottom-[4.8%] sm:bottom-[4.5%] left-1/2 -translate-x-1/2 z-30 ${
            isRevealed && !hasScrolled ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={handleScrollDown}
            tabIndex={isRevealed && !hasScrolled ? 0 : -1}
            aria-label="Scroll down to Countdown section"
            className="flex flex-col items-center gap-1 rounded-full border border-white/60 ring-1 ring-[#C89F45]/35 bg-white/35 backdrop-blur-[4px] px-4 py-2 shadow-[0_8px_24px_-8px_rgba(120,86,28,0.28)] touch-manipulation [-webkit-tap-highlight-color:transparent] cursor-pointer transition-opacity duration-300 hover:bg-white/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B38728]"
          >
            <motion.div
              animate={
                isRevealed && !hasScrolled && !shouldReduceMotion
                  ? { y: [6, -7, 6], opacity: [0.62, 0.96, 0.62] }
                  : { y: 0, opacity: 0.85 }
              }
              transition={
                isRevealed && !hasScrolled && !shouldReduceMotion
                  ? {
                      duration: 1.55,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
                  : { duration: 0.2 }
              }
              className="inline-flex items-center justify-center"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 48 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-9 sm:h-11 sm:w-10 drop-shadow-[0_2px_6px_rgba(90,62,20,0.22)]"
              >
                {/* Upward swipe chevron above fingertip */}
                <path
                  d="M15.5 8 L20.75 3 L26 8"
                  stroke="#8A5E18"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeOpacity="0.82"
                />
                {/* Soft touch-ring halo around fingertip */}
                <circle
                  cx="20.75"
                  cy="14.5"
                  r="6"
                  fill="rgba(255, 245, 212, 0.45)"
                  stroke="#C89F45"
                  strokeWidth="1.2"
                  strokeOpacity="0.55"
                />
                {/* Translucent pointing hand silhouette */}
                <path
                  d="M19 49 C16 45.5 13 41 11 36.5 L9.8 32.5 C9.2 30.2 11.4 28.4 13.4 29.8 L17.5 33.5 V14.5 A3.25 3.25 0 0 1 24 14.5 V26.8 C24.6 23.8 29.3 23.8 29.6 27.2 C30.3 24.5 34.5 24.6 34.6 28.2 C35.4 26 39 26.5 39 30.4 V36.8 C39 42.6 36.2 46.2 33.2 49 Z"
                  fill="rgba(255, 250, 238, 0.68)"
                  stroke="#8A5E18"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Subtle knuckle separation lines */}
                <path
                  d="M24 26.8 V31.2 M29.6 27.2 V31.6 M34.6 28.2 V32.4"
                  stroke="#8A5E18"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeOpacity="0.6"
                />
              </svg>
            </motion.div>
            <span className="font-sans-clean text-[0.52rem] sm:text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[#7D5718]/85 whitespace-nowrap">
              Scroll
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}

import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Navigation } from 'lucide-react';
import { useViewportVideo } from '../hooks/useViewportVideo';
import { INVITATION_DATA } from '../utils/calendar';
import { LUXURY_EASE, VIEWPORT_ONCE, fadeUp } from '../utils/motion';
import { VideoWatermarkPatchFilter } from './VideoWatermarkPatchFilter';

export function CeremonyVenueSection() {
  const watermarkFilterId = `venue-wm-patch-${useId().replace(/:/g, '')}`;
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { sectionRef, foregroundVideoRef, backdropVideoRef, isDesktop } =
    useViewportVideo({
      enabled: true,
      shouldReduceMotion,
    });

  return (
    <section
      ref={sectionRef}
      aria-label="Nikah Ceremony Venue"
      className="relative z-10 w-full h-[100dvh] min-h-[680px] overflow-hidden flex items-center justify-center bg-[#F5EFE5] [contain:layout_paint]"
    >
      {/* Widescreen ambient blurred video backdrop filling edge-to-edge on desktop */}
      {isDesktop && (
        <video
          ref={backdropVideoRef}
          src="/videos/venue-arch-animation.mp4"
          poster="/images/venue-arch-bg.jpg?v=arch-v1"
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full object-cover scale-110 blur-2xl opacity-60 saturate-110"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-0 bg-[#F5EFE5]/25"
      />

      {/* Seamless top & bottom feathers melting Venue directly into warm ivory canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[11%]"
        style={{
          background:
            'linear-gradient(180deg, #F5EFE5 0%, rgba(245, 239, 229, 0.72) 40%, transparent 100%)',
        }}
      />
      {/* Bottom feather moved inside the video stage so the gold cartouche stays crisp */}

      {/* Full-Height 9:16 Mughal Arch Center Stage */}
      <div className="fullpage-video-feather relative z-10 h-full w-full sm:w-[calc(100dvh*9/16)] sm:max-w-full overflow-hidden">
        {/* Real-time GPU clone-patch removing the bottom-right sparkle watermark */}
        <VideoWatermarkPatchFilter
          id={watermarkFilterId}
          x={0.84}
          y={0.89}
          width={0.15}
          height={0.1}
          dx={0.11}
          dy={0}
        />

        <video
          ref={foregroundVideoRef}
          src="/videos/venue-arch-animation.mp4"
          poster="/images/venue-arch-bg.jpg?v=arch-v1"
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          style={{
            filter: `url(#${watermarkFilterId})`,
            transform: 'translateZ(0)',
          }}
        />

        {/* Seamless bottom feather melting the video carpet into ivory WITHOUT washing over the z-20 gold cartouche */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-[7%]"
          style={{
            background:
              'linear-gradient(0deg, #F5EFE5 0%, rgba(245, 239, 229, 0.62) 45%, transparent 100%)',
          }}
        />

        {/* Clickable Metallic Gold Double-Line Floral Frame Location Button Centered in the Middle of the Arch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="absolute left-1/2 top-[25.8%] -translate-x-1/2 -translate-y-1/2 z-20 w-[50%] sm:w-[46%] max-w-[248px]"
        >
          <a
            href={INVITATION_DATA.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Nikah Venue Location — Grand Marina Hall on Google Maps"
            className="group relative block w-full aspect-[511/455] cursor-pointer transition-all duration-300 ease-out hover:scale-[1.035] active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B38728] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE5] rounded-sm"
          >
            {/* Soft frosted-glass tint strictly inside the double gold border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[10%_10%] bg-gradient-to-b from-white/42 via-[#FDFBF7]/26 to-[#F5EBD6]/28 backdrop-blur-[4px] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] transition-all duration-300 group-hover:from-white/56 group-hover:via-[#FDFBF7]/38 group-hover:to-[#F5EBD6]/38"
            />

            {/* Transparent Metallic Gold Double-Line Floral Corner Frame */}
            <img
              src="/images/venue-location-gold-frame.png?v=gold-v1"
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(130,96,38,0.18)] transition-[filter] duration-300 group-hover:drop-shadow-[0_8px_20px_rgba(179,135,40,0.38)]"
            />

            {/* Centered Venue Details & Glass CTA inside the Inner Square */}
            <div className="relative z-10 h-full w-full px-[12%] py-[12%] flex flex-col items-center justify-center text-center">
              <span className="font-sans-clean text-[0.46rem] sm:text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-[#7A6248]">
                Nikah Venue
              </span>

              <h2 className="font-serif-editorial text-[0.96rem] sm:text-[1.14rem] font-semibold leading-tight text-[#2E2228] mt-0.5">
                {INVITATION_DATA.venue}
              </h2>

              <p className="font-sans-clean text-[0.48rem] sm:text-[0.56rem] font-medium tracking-[0.06em] text-[#5C4953] mt-0.5">
                Pudukkottai
              </p>

              <span className="mt-2 sm:mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/85 ring-1 ring-[#C89F45]/55 bg-gradient-to-b from-white/75 via-[#FFFBF0]/48 to-[#F3E4C2]/40 backdrop-blur-md px-3 py-1 sm:px-4 sm:py-1.5 font-sans-clean text-[0.52rem] sm:text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-[#7D5718] whitespace-nowrap shadow-[0_6px_18px_-6px_rgba(140,102,36,0.38),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(200,162,77,0.28)] transition-all duration-300 group-hover:from-[#DFC072]/90 group-hover:via-[#C89F45]/88 group-hover:to-[#B38728]/92 group-hover:border-[#F7E5B4]/85 group-hover:ring-[#B38728]/80 group-hover:text-[#FFFDF7] group-hover:shadow-[0_10px_24px_-6px_rgba(179,135,40,0.52),inset_0_1px_1px_rgba(255,255,255,0.65)]">
                <Navigation className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                Tap for Location
              </span>
            </div>
          </a>
        </motion.div>

        {/* Quranic Verse Cartouche — Surah Maryam (19:96) placed directly beneath the couple's legs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="absolute left-1/2 bottom-[3.1%] sm:bottom-[3.5%] -translate-x-1/2 z-20 w-[92%] sm:w-[90%] max-w-[468px]"
        >
          <div className="relative w-full h-[68px] sm:h-[76px]">
            {/* Soft frosted ivory-cream interior backing for crisp contrast over the carpet */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7%_5.5%] rounded-full bg-gradient-to-b from-[#FDFBF7]/90 via-[#FAF4E8]/84 to-[#F5EDE0]/88 backdrop-blur-[4px] shadow-[0_6px_20px_-8px_rgba(90,62,20,0.3)]"
            />

            {/* Transparent Metallic Gold Scalloped Cartouche Frame */}
            <img
              src="/images/venue-verse-gold-frame.png?v=verse-v1"
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-fill drop-shadow-[0_3px_10px_rgba(120,86,28,0.28)]"
            />

            {/* Centered English Verse & Reference */}
            <div className="relative z-10 h-full w-full px-[9.5%] sm:px-[10%] py-[4px] flex flex-col items-center justify-center text-center">
              <p
                className="font-serif-editorial italic font-semibold text-[#3F2D1C] leading-[1.2] max-w-[96%]"
                style={{ fontSize: 'clamp(0.58rem, 1.82vw, 0.78rem)' }}
              >
                &ldquo;Indeed, those who have believed and done righteous deeds &mdash; the Most Merciful will appoint for them affection.&rdquo;
              </p>

              <div className="mt-1 flex items-center justify-center gap-1.5 sm:gap-2">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-4 sm:w-6 bg-gradient-to-r from-transparent to-[#B38728]/75"
                />
                <span
                  className="font-sans-clean font-semibold uppercase tracking-[0.18em] text-[#7D5718] whitespace-nowrap"
                  style={{ fontSize: 'clamp(0.42rem, 1.25vw, 0.54rem)' }}
                >
                  Surah Maryam &bull; Verse 19:96
                </span>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-4 sm:w-6 bg-gradient-to-l from-transparent to-[#B38728]/75"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

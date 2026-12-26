import { useEffect, useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useViewportVideo } from '../hooks/useViewportVideo';
import { INVITATION_DATA } from '../utils/calendar';
import { LUXURY_EASE, VIEWPORT_ONCE, fadeUp } from '../utils/motion';
import { VideoWatermarkPatchFilter } from './VideoWatermarkPatchFilter';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

const TARGET_MS = new Date(INVITATION_DATA.targetIso).getTime();

function computeTimeRemaining(): TimeRemaining {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownSection() {
  const [remaining, setRemaining] = useState<TimeRemaining>(() => computeTimeRemaining());
  const shouldReduceMotion = Boolean(useReducedMotion());
  const watermarkFilterId = `countdown-wm-patch-${useId().replace(/:/g, '')}`;

  const {
    sectionRef,
    foregroundVideoRef,
    backdropVideoRef,
    isInView,
    isDesktop,
  } = useViewportVideo({
    enabled: true,
    shouldReduceMotion,
  });

  useEffect(() => {
    if (!isInView) return;

    setRemaining(computeTimeRemaining());
    const intervalId = window.setInterval(() => {
      setRemaining(computeTimeRemaining());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isInView]);

  const units = [
    { label: 'Days', value: String(remaining.days) },
    { label: 'Hours', value: padTwo(remaining.hours) },
    { label: 'Minutes', value: padTwo(remaining.minutes) },
    { label: 'Seconds', value: padTwo(remaining.seconds) },
  ];

  return (
    <section
      ref={sectionRef}
      aria-label="Countdown to the Nikah Ceremony"
      className="relative z-10 w-full h-[100dvh] min-h-[680px] overflow-hidden flex items-center justify-center bg-[#F5EFE5] [contain:layout_paint]"
    >
      {/* Widescreen ambient blurred video backdrop filling edge-to-edge on desktop */}
      {isDesktop && (
        <video
          ref={backdropVideoRef}
          src="/videos/countdown-timelapse.mp4"
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full object-cover scale-110 blur-2xl opacity-60 saturate-115"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-0 bg-[#F5EFE5]/25"
      />

      {/* Seamless top & bottom feathers melting Countdown directly into warm ivory canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[11%]"
        style={{
          background:
            'linear-gradient(180deg, #F5EFE5 0%, rgba(245, 239, 229, 0.72) 40%, transparent 100%)',
        }}
      />
      {/* Bottom feather moved inside the video stage so the gold cartouche stays crisp */}

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="fullpage-video-feather relative z-10 h-full w-full sm:w-[calc(100dvh*9/16)] sm:max-w-full overflow-hidden flex flex-col items-center justify-start text-center"
      >
        {/* Real-time GPU clone-patch removing the bottom-right sparkle watermark */}
        <VideoWatermarkPatchFilter
          id={watermarkFilterId}
          x={0.81}
          y={0.87}
          width={0.17}
          height={0.11}
          dx={0.11}
          dy={-0.02}
        />

        {/* Full-page Day-to-Night Gazebo Timelapse Video */}
        <video
          ref={foregroundVideoRef}
          src="/videos/countdown-timelapse.mp4"
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_54%]"
          style={{
            filter: `url(#${watermarkFilterId})`,
            transform: 'translateZ(0)',
          }}
        />

        {/* Seamless bottom feather melting the gazebo steps into ivory WITHOUT washing over the z-20 gold cartouche */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-[7%]"
          style={{
            background:
              'linear-gradient(0deg, #F5EFE5 0%, rgba(245, 239, 229, 0.62) 45%, transparent 100%)',
          }}
        />

        {/* Soft top sky scrim framing the countdown across both day & night sky frames */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[40%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(245,239,229,0.5) 0%, rgba(245,239,229,0.16) 58%, transparent 100%)',
          }}
        />

        {/* Gold Filigree Framed Translucent Wedding Date & Countdown Above the Gazebo Dome */}
        <div className="relative z-10 w-full px-3 sm:px-5 pt-[9.2dvh] sm:pt-[10.4dvh] flex flex-col items-center">
          {/* Top Gold Filigree Arch */}
          <img
            src="/images/countdown-frame-top.png?v=frame-v1"
            alt=""
            aria-hidden="true"
            draggable={false}
            loading="lazy"
            decoding="async"
            className="pointer-events-none relative z-20 w-[74%] max-w-[290px] sm:w-[62%] sm:max-w-[295px] h-auto -mb-2.5 sm:-mb-3.5 drop-shadow-[0_2px_8px_rgba(18,12,6,0.45)]"
          />

          {/* Sheer Translucent Frosted Glass Panel (replacing solid cream boxes) */}
          <div className="relative z-10 w-[80%] max-w-[306px] sm:max-w-[332px] rounded-2xl border border-[rgba(238,208,132,0.38)] bg-[rgba(26,19,14,0.34)] backdrop-blur-md px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_14px_36px_-12px_rgba(10,7,4,0.48),inset_0_1px_0_rgba(255,244,214,0.26)]">
            {/* Date & Header inside the frame */}
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-4 sm:w-6 bg-gradient-to-r from-transparent to-[#E7CA78]"
                />
                <p className="font-sans-clean text-[0.48rem] sm:text-[0.54rem] font-semibold uppercase tracking-[0.22em] text-[#FFF9EC] [text-shadow:0_1px_6px_rgba(16,10,4,0.5)]">
                  Counting Down to the Nikah
                </p>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-4 sm:w-6 bg-gradient-to-l from-transparent to-[#E7CA78]"
                />
              </div>
            </div>

            {remaining.isComplete ? (
              <div className="mt-2 sm:mt-2.5 rounded-xl border border-[rgba(238,208,132,0.36)] bg-white/10 px-3 py-2.5 backdrop-blur-xs shadow-[inset_0_1px_0_rgba(255,248,228,0.22)]">
                <p className="font-serif-editorial text-base sm:text-lg font-medium text-[#FFF9EC] [text-shadow:0_1px_8px_rgba(16,10,4,0.55)]">
                  Alhamdulillah — The blessed day is here
                </p>
              </div>
            ) : (
              <div className="mt-2 sm:mt-2.5 grid grid-cols-4 gap-1.5 sm:gap-2">
                {units.map((unit, idx) => (
                  <motion.div
                    key={unit.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.07,
                      ease: LUXURY_EASE,
                    }}
                    className="rounded-xl border border-[rgba(238,208,132,0.36)] bg-white/10 px-1 py-1.5 sm:px-1.5 sm:py-2 backdrop-blur-xs shadow-[inset_0_1px_0_rgba(255,248,228,0.22)]"
                  >
                    <div className="font-date-royal tabular-nums-lining text-[1.28rem] sm:text-[1.58rem] font-semibold leading-none text-[#FFF9EC] [text-shadow:0_1px_8px_rgba(16,10,4,0.55)]">
                      {unit.value}
                    </div>
                    <div
                      aria-hidden="true"
                      className="mx-auto my-1 h-[1px] w-4 bg-gradient-to-r from-transparent via-[#E7CA78] to-transparent"
                    />
                    <div className="font-sans-clean text-[0.46rem] sm:text-[0.52rem] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#FFF9EC] [text-shadow:0_1px_6px_rgba(16,10,4,0.5)]">
                      {unit.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Gold Filigree Arch */}
          <img
            src="/images/countdown-frame-bottom.png?v=frame-v1"
            alt=""
            aria-hidden="true"
            draggable={false}
            loading="lazy"
            decoding="async"
            className="pointer-events-none relative z-20 w-[74%] max-w-[290px] sm:w-[62%] sm:max-w-[295px] h-auto -mt-2.5 sm:-mt-3.5 drop-shadow-[0_2px_8px_rgba(18,12,6,0.45)]"
          />
        </div>

        {/* Quranic Verse Cartouche — Surah Al-Baqarah (2:187) below the gazebo steps */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="absolute left-1/2 bottom-[3.1%] sm:bottom-[3.5%] -translate-x-1/2 z-20 w-[92%] sm:w-[90%] max-w-[468px]"
        >
          <div className="relative w-full h-[68px] sm:h-[76px]">
            {/* Soft frosted ivory-cream interior backing for crisp contrast over the stone steps */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7%_5.5%] rounded-full bg-gradient-to-b from-[#FDFBF7]/92 via-[#FAF4E8]/86 to-[#F5EDE0]/90 backdrop-blur-[4px] shadow-[0_6px_20px_-8px_rgba(30,20,10,0.42)]"
            />

            {/* Transparent Metallic Gold Scalloped Cartouche Frame */}
            <img
              src="/images/venue-verse-gold-frame.png?v=verse-v1"
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-fill drop-shadow-[0_3px_10px_rgba(20,14,6,0.38)]"
            />

            {/* Centered English Verse & Reference */}
            <div className="relative z-10 h-full w-full px-[9.5%] sm:px-[10%] py-[4px] flex flex-col items-center justify-center text-center">
              <p
                className="font-serif-editorial italic font-semibold text-[#3F2D1C] leading-[1.24] max-w-[96%]"
                style={{ fontSize: 'clamp(0.64rem, 2.05vw, 0.88rem)' }}
              >
                &ldquo;Your spouses are a garment for you as you are for them.&rdquo;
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
                  Surah Al-Baqarah &bull; Verse 2:187
                </span>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-4 sm:w-6 bg-gradient-to-l from-transparent to-[#B38728]/75"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

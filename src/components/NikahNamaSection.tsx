import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';
import { VIEWPORT_ONCE, fadeUp } from '../utils/motion';

const VALIMA_MAPS_URL = 'https://maps.app.goo.gl/g7BchP4hqVPJFeYA6';

export function NikahNamaSection() {
  return (
    <section
      aria-label="Valima Reception — MSP Auditorium"
      className="relative z-10 w-full sm:h-[100dvh] sm:min-h-[680px] overflow-hidden flex items-center justify-center bg-[#F5EFE5] [contain:layout_paint]"
    >
      {/* Widescreen ambient blurred backdrop filling edge-to-edge on desktop */}
      <img
        src="/images/nikah-nama-certificate.jpg?v=nama-v2"
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="lazy"
        decoding="async"
        className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full object-cover scale-110 blur-2xl opacity-55 saturate-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-0 bg-[#F5EFE5]/25"
      />

      {/* Seamless top feather melting into the warm ivory divider canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[9%]"
        style={{
          background:
            'linear-gradient(180deg, #F5EFE5 0%, rgba(245, 239, 229, 0.72) 45%, transparent 100%)',
        }}
      />

      {/* Full edge-to-edge 723:1024 Valima Reception Parchment Arch */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="fullpage-video-feather relative z-10 w-full aspect-[723/1024] sm:h-full sm:w-[calc(100dvh*723/1024)] sm:max-w-full sm:aspect-auto overflow-hidden"
      >
        <img
          src="/images/nikah-nama-certificate.jpg?v=nama-v2"
          alt="Valima Reception Invitation — Afrah Zameen and Suhail Ahamed"
          draggable={false}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />

        {/* Valima Event Details & Location Button strictly inside the clean parchment arch */}
        <div className="absolute inset-x-[17%] top-[21.5%] bottom-[28.5%] z-20 flex flex-col items-center justify-center text-center">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-2 sm:gap-2.5">
            <span
              aria-hidden="true"
              className="h-[1px] w-5 sm:w-8 bg-gradient-to-r from-transparent to-[#B38728]/70"
            />
            <span
              className="font-sans-clean font-semibold uppercase tracking-[0.24em] text-[#7A5E34] whitespace-nowrap"
              style={{ fontSize: 'clamp(0.5rem, 1.5vw, 0.72rem)' }}
            >
              Wedding Reception
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-5 sm:w-8 bg-gradient-to-l from-transparent to-[#B38728]/70"
            />
          </div>

          {/* Heading */}
          <h2
            className="font-display-royal font-bold text-gold-foil-hero tracking-[0.06em] mt-1 sm:mt-1.5 leading-tight"
            style={{ fontSize: 'clamp(1.35rem, 4.6vw, 2.35rem)' }}
          >
            Valima
          </h2>

          {/* Warm Invitation Line */}
          <p
            className="font-serif-editorial italic font-medium text-[#5C4424] leading-snug max-w-[92%] mt-1 sm:mt-2"
            style={{ fontSize: 'clamp(0.68rem, 2.0vw, 1.02rem)' }}
          >
            We warmly invite you to grace the joyous celebration with your presence and blessings
          </p>

          {/* Ornamental Gold Divider */}
          <div className="my-2 sm:my-3.5 flex items-center justify-center gap-2">
            <span
              aria-hidden="true"
              className="h-[1px] w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#B38728]/75"
            />
            <span
              aria-hidden="true"
              className="text-[#B38728] leading-none"
              style={{ fontSize: 'clamp(0.5rem, 1.4vw, 0.7rem)' }}
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#B38728]/75"
            />
          </div>

          {/* Date Block */}
          <div className="flex flex-col items-center">
            <span
              className="font-date-luxury italic font-medium text-[#6E5023]"
              style={{ fontSize: 'clamp(0.76rem, 2.2vw, 1.08rem)' }}
            >
              Tuesday
            </span>
            <span
              className="font-date-royal font-semibold uppercase tracking-[0.12em] text-[#2E2228] mt-0.5"
              style={{ fontSize: 'clamp(0.84rem, 2.6vw, 1.24rem)' }}
            >
              January 26, 2027
            </span>
          </div>

          {/* Venue Block */}
          <div className="flex flex-col items-center mt-2 sm:mt-3.5">
            <span
              className="font-sans-clean font-semibold uppercase tracking-[0.24em] text-[#7A6248]"
              style={{ fontSize: 'clamp(0.48rem, 1.4vw, 0.66rem)' }}
            >
              Venue
            </span>
            <span
              className="font-date-royal font-semibold tracking-[0.06em] text-[#2E2228] mt-0.5"
              style={{ fontSize: 'clamp(0.92rem, 2.8vw, 1.38rem)' }}
            >
              MSP Auditorium
            </span>
            <span
              className="font-sans-clean font-medium tracking-[0.12em] text-[#6E5438] mt-0.5"
              style={{ fontSize: 'clamp(0.56rem, 1.65vw, 0.78rem)' }}
            >
              Dindigul
            </span>
          </div>

          {/* Frosted / Liquid Glass Location Button */}
          <a
            href={VALIMA_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Valima Venue Location — MSP Auditorium on Google Maps"
            className="mt-2.5 sm:mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/85 ring-1 ring-[#C89F45]/60 bg-gradient-to-b from-white/80 via-[#FFFBF0]/55 to-[#F3E4C2]/45 backdrop-blur-md px-3.5 py-1.5 sm:px-5 sm:py-2 font-sans-clean font-semibold uppercase tracking-[0.14em] text-[#7D5718] whitespace-nowrap shadow-[0_6px_18px_-6px_rgba(140,102,36,0.38),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(200,162,77,0.28)] transition-all duration-300 hover:scale-[1.04] hover:from-[#DFC072]/90 hover:via-[#C89F45]/88 hover:to-[#B38728]/92 hover:border-[#F7E5B4]/85 hover:ring-[#B38728]/80 hover:text-[#FFFDF7] hover:shadow-[0_10px_24px_-6px_rgba(179,135,40,0.52),inset_0_1px_1px_rgba(255,255,255,0.65)] active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B38728]"
            style={{ fontSize: 'clamp(0.54rem, 1.6vw, 0.72rem)' }}
          >
            <Navigation
              className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            Tap for Location
          </a>
        </div>
      </motion.div>
    </section>
  );
}

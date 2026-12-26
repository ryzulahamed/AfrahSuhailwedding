import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, RotateCcw, Share2 } from 'lucide-react';
import { INVITATION_DATA } from '../utils/calendar';
import { LUXURY_EASE, VIEWPORT_ONCE, fadeUp, staggerContainer } from '../utils/motion';
import { BotanicalDivider, CornerFiligree, MonogramCrest } from './Ornaments';

interface BlessingFooterSectionProps {
  onReplayOpening: () => void;
}

export function BlessingFooterSection({ onReplayOpening }: BlessingFooterSectionProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2600);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: 'Nikah Invitation — Afrah Zameen & Suhail Ahamed | 24 Jan 2027',
      text: `You are cordially invited to the Nikah Ceremony of ${INVITATION_DATA.bride} & ${INVITATION_DATA.groom} on ${INVITATION_DATA.dateDisplay} at ${INVITATION_DATA.timeDisplay}, ${INVITATION_DATA.venue}.`,
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Link Copied');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast('Link Copied');
    }
  };

  return (
    <footer
      aria-label="Nikah Blessing and Invitation Footer"
      className="relative z-10 mx-auto w-full max-w-[680px] px-4 pt-8 pb-14 sm:px-6 sm:pt-10 sm:pb-16"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="relative rounded-[28px] sm:rounded-[34px] card-satin-cream px-5 py-9 sm:px-11 sm:py-11 text-center overflow-hidden"
      >
        {/* Warm champagne-ivory & soft gold parchment wash */}
        <div
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(247, 238, 220, 0.58) 0%, rgba(251, 246, 236, 0.36) 52%, transparent 84%)',
          }}
          aria-hidden="true"
        />

        {/* Inset hairline border */}
        <div
          className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-[22px] sm:rounded-[26px] border border-[rgba(200,162,77,0.26)]"
          aria-hidden="true"
        />

        <CornerFiligree
          position="top-left"
          className="pointer-events-none absolute top-3.5 left-3.5 sm:top-5 sm:left-5 w-9 h-9 sm:w-11 sm:h-11 opacity-80"
        />
        <CornerFiligree
          position="top-right"
          className="pointer-events-none absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-9 h-9 sm:w-11 sm:h-11 opacity-80"
        />
        <CornerFiligree
          position="bottom-left"
          className="pointer-events-none absolute bottom-3.5 left-3.5 sm:bottom-5 sm:left-5 w-9 h-9 sm:w-11 sm:h-11 opacity-80"
        />
        <CornerFiligree
          position="bottom-right"
          className="pointer-events-none absolute bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 w-9 h-9 sm:w-11 sm:h-11 opacity-80"
        />

        <motion.p
          variants={fadeUp}
          className="relative z-10 font-sans-clean text-[0.68rem] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#6B5A63] mb-3"
        >
          Nikah Blessing
        </motion.p>

        {/* Arabic Dua */}
        <motion.p
          variants={fadeUp}
          dir="rtl"
          lang="ar"
          className="relative z-10 font-arabic text-[1.45rem] sm:text-[1.8rem] text-[#352A30] px-2"
        >
          {INVITATION_DATA.duaArabic}
        </motion.p>

        {/* English Dua Translation */}
        <motion.p
          variants={fadeUp}
          className="relative z-10 mx-auto max-w-[480px] font-serif-editorial italic text-[1.0625rem] sm:text-[1.18rem] text-[#352A30] leading-relaxed mt-2"
        >
          &ldquo;{INVITATION_DATA.duaTranslation}&rdquo;
        </motion.p>

        <motion.div variants={fadeUp} className="relative z-10 mx-auto w-48 sm:w-56 my-5">
          <BotanicalDivider className="w-full h-auto" />
        </motion.div>

        {/* Warm closing note */}
        <motion.p
          variants={fadeUp}
          className="relative z-10 mx-auto max-w-[460px] font-serif-editorial text-[1rem] sm:text-[1.12rem] text-[#6B5A63] leading-relaxed mb-7"
        >
          Your presence and heartfelt prayers are the most cherished gifts as they begin this new
          chapter together.
        </motion.p>

        {/* Gold A & S Monogram Crest */}
        <motion.div variants={fadeUp} className="relative z-10 flex flex-col items-center">
          <MonogramCrest className="w-24 h-24 sm:w-28 sm:h-28 mb-2" />
          <p className="font-serif-editorial text-lg sm:text-xl font-semibold tracking-wide text-[#352A30]">
            {INVITATION_DATA.bride} &amp; {INVITATION_DATA.groom}
          </p>
          <p className="font-sans-clean text-[0.72rem] tracking-[0.22em] text-[#6B5A63] mt-1">
            {INVITATION_DATA.shortDateDisplay}
          </p>
        </motion.div>

        {/* Utility Pills */}
        <motion.div
          variants={fadeUp}
          className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,162,77,0.45)] bg-[#FDFBF7]/90 px-4 py-2 font-sans-clean text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#352A30] shadow-2xs transition-colors duration-300 hover:bg-[#F7F1E8] hover:border-[#B38728] cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 text-[#B38728]" strokeWidth={1.9} aria-hidden="true" />
            <span>Share Invitation</span>
          </button>

          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,162,77,0.45)] bg-[#FDFBF7]/90 px-4 py-2 font-sans-clean text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#352A30] shadow-2xs transition-colors duration-300 hover:bg-[#F7F1E8] hover:border-[#B38728] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#B38728]" strokeWidth={1.9} aria-hidden="true" />
            <span>Replay Opening</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Link Copied Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="share-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-[rgba(200,162,77,0.55)] bg-[#FDFBF7]/95 px-5 py-2.5 font-sans-clean text-xs font-semibold uppercase tracking-[0.16em] text-[#352A30] shadow-lg backdrop-blur-md"
          >
            <Check className="h-4 w-4 text-[#B38728]" strokeWidth={2.2} aria-hidden="true" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}

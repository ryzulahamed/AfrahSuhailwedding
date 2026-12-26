import { AnimatePresence, motion } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';
import { LUXURY_EASE } from '../utils/motion';

interface MusicControlProps {
  isPlaying: boolean;
  statusHint: string | null;
  onToggle: () => void;
}

export function MusicControl({ isPlaying, statusHint, onToggle }: MusicControlProps) {
  return (
    <div className="fixed top-4 right-4 sm:top-5 sm:right-5 z-[60] flex flex-col items-end gap-2">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? 'Pause background music: Naan Un by A.R. Rahman'
            : 'Play background music: Naan Un by A.R. Rahman'
        }
        className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,162,77,0.45)] bg-[#FDFBF7]/88 px-3 py-2 sm:px-3.5 sm:py-2 backdrop-blur-md shadow-[0_8px_20px_-10px_rgba(179,135,40,0.28)] transition-colors duration-300 hover:bg-[#F7F1E8] hover:border-[#B38728] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89F45] cursor-pointer"
      >
        {isPlaying ? (
          <span className="inline-flex h-3.5 w-3.5 items-end justify-center gap-[2px]" aria-hidden="true">
            <span className="animate-eq-1 h-full w-[2.5px] rounded-full bg-gold-foil" />
            <span className="animate-eq-2 h-full w-[2.5px] rounded-full bg-gold-foil" />
            <span className="animate-eq-3 h-full w-[2.5px] rounded-full bg-gold-foil" />
          </span>
        ) : statusHint ? (
          <VolumeX className="h-3.5 w-3.5 text-[#B38728]" strokeWidth={1.9} aria-hidden="true" />
        ) : (
          <Music className="h-3.5 w-3.5 text-[#B38728]" strokeWidth={1.9} aria-hidden="true" />
        )}

        <span className="hidden sm:inline font-sans-clean text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#352A30]">
          Naan Un
        </span>
      </button>

      <AnimatePresence>
        {statusHint && (
          <motion.div
            key="music-hint"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="max-w-[230px] rounded-xl border border-[rgba(200,162,77,0.45)] bg-[#FDFBF7]/95 px-3 py-1.5 text-right font-sans-clean text-[0.68rem] font-medium text-[#352A30] shadow-md backdrop-blur-md"
          >
            {statusHint}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

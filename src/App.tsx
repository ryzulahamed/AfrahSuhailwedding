import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CeremonyVenueSection } from './components/CeremonyVenueSection';
import { CountdownSection } from './components/CountdownSection';
import { CoverOverlay } from './components/CoverOverlay';
import { HeroSection } from './components/HeroSection';
import { NikahNamaSection } from './components/NikahNamaSection';
import { CoastalWaveFloralDivider } from './components/Ornaments';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';

const AUDIO_SRC = '/audio/naan-un.mp3?v=audio-v1';

export function App() {
  const [isCoverMounted, setIsCoverMounted] = useState(true);
  const [isHeroRevealed, setIsHeroRevealed] = useState(false);
  const { audioRef, startMusic } = useBackgroundMusic(AUDIO_SRC);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    if (isCoverMounted) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isCoverMounted]);

  const handleStartOpening = () => {
    startMusic();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRevealMain = () => {
    setIsHeroRevealed(true);
  };

  const handleFinishOpening = () => {
    setIsCoverMounted(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden text-[#352A30]">
        <audio
          ref={audioRef}
          src={AUDIO_SRC}
          loop
          preload="auto"
          playsInline
          aria-hidden="true"
        />

        <AmbientBackdrop />

        <AnimatePresence mode="wait">
          {isCoverMounted && (
            <CoverOverlay
              key="cover"
              onStartOpening={handleStartOpening}
              onRevealMain={handleRevealMain}
              onFinish={handleFinishOpening}
            />
          )}
        </AnimatePresence>

        <main
          aria-hidden={isCoverMounted && !isHeroRevealed}
          className="relative z-10 flex flex-col items-center w-full overflow-x-hidden"
        >
          <HeroSection isRevealed={isHeroRevealed} />
          <div
            className="relative z-20 -my-6 sm:-my-8 w-full max-w-[360px] sm:max-w-[440px] px-4 pointer-events-none"
            aria-hidden="true"
          >
            <CoastalWaveFloralDivider className="w-full h-auto" />
          </div>
          <CountdownSection />
          <div
            className="relative z-20 -my-6 sm:-my-8 w-full max-w-[360px] sm:max-w-[440px] px-4 pointer-events-none"
            aria-hidden="true"
          >
            <CoastalWaveFloralDivider className="w-full h-auto" />
          </div>
          <CeremonyVenueSection />
          <div
            className="relative z-20 -my-6 sm:-my-8 w-full max-w-[360px] sm:max-w-[440px] px-4 pointer-events-none"
            aria-hidden="true"
          >
            <CoastalWaveFloralDivider className="w-full h-auto" />
          </div>
          <NikahNamaSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;

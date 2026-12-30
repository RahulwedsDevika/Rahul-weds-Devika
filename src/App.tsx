/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useRef, useState } from 'react';
import { ClosingSection } from './components/ClosingSection';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { FloatingPetals } from './components/FloatingPetals';
import { HeroSection } from './components/HeroSection';
import { MeetTheCouple } from './components/MeetTheCouple';
import { MusicToggle, type MusicToggleHandle } from './components/MusicToggle';
import { PhotoMemories } from './components/PhotoMemories';
import { RoyalScrollSection } from './components/RoyalScrollSection';
import { SaveTheDate } from './components/SaveTheDate';

// Code-split heavy below-the-fold modules (including Leaflet map JS) for faster mobile first paint
const WeddingFunctionsBook = lazy(() =>
  import('./components/WeddingFunctionsBook').then((m) => ({
    default: m.WeddingFunctionsBook,
  }))
);
const CelebrationVenues = lazy(() =>
  import('./components/CelebrationVenues').then((m) => ({
    default: m.CelebrationVenues,
  }))
);

export default function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [envelopeGone, setEnvelopeGone] = useState(false);
  const musicRef = useRef<MusicToggleHandle | null>(null);

  const handleSealTap = () => {
    musicRef.current?.start();
  };

  const handleOpenEnvelope = () => {
    setEnvelopeOpened(true);
    window.setTimeout(() => setEnvelopeGone(true), 1150);
  };

  return (
    <div className="min-h-screen bg-[#fdf5f0] text-[#5e2a31] relative overflow-x-hidden">
      {/* Ambient falling rose petals once invitation is opened */}
      {envelopeOpened && <FloatingPetals count={18} />}

      {/* Floating circular music toggle button (bottom right) */}
      <MusicToggle ref={musicRef} />

      {/* Opening embossed envelope with smooth V-flap glide + golden sunburst bloom */}
      {!envelopeGone && (
        <EnvelopeReveal onOpen={handleOpenEnvelope} onSealTap={handleSealTap} />
      )}

      {/* Main luxury wedding invitation experience */}
      <main
        className={`transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          envelopeOpened ? 'opacity-100' : 'opacity-0 pointer-events-none h-screen-safe overflow-hidden'
        }`}
      >
        <HeroSection ready={envelopeOpened} />
        <RoyalScrollSection />
        <MeetTheCouple />
        <SaveTheDate />
        <PhotoMemories />
        <Suspense
          fallback={<div className="min-h-[480px] bg-damask" aria-hidden="true" />}
        >
          <WeddingFunctionsBook />
        </Suspense>
        <Suspense
          fallback={<div className="min-h-[520px] bg-crimson-paper" aria-hidden="true" />}
        >
          <CelebrationVenues />
        </Suspense>
        <ClosingSection />
      </main>
    </div>
  );
}

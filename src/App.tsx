/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { CelebrationVenues } from './components/CelebrationVenues';
import { ClosingSection } from './components/ClosingSection';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { FloatingPetals } from './components/FloatingPetals';
import { HeroSection } from './components/HeroSection';
import { MeetTheCouple } from './components/MeetTheCouple';
import { MusicToggle, type MusicToggleHandle } from './components/MusicToggle';
import { PhotoMemories } from './components/PhotoMemories';
import { RoyalScrollSection } from './components/RoyalScrollSection';
import { SaveTheDate } from './components/SaveTheDate';
import { WeddingFunctionsBook } from './components/WeddingFunctionsBook';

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
          envelopeOpened ? 'opacity-100' : 'opacity-0 h-screen overflow-hidden'
        }`}
      >
        <HeroSection ready={envelopeOpened} />
        <RoyalScrollSection />
        <MeetTheCouple />
        <SaveTheDate />
        <PhotoMemories />
        <WeddingFunctionsBook />
        <CelebrationVenues />
        <ClosingSection />
      </main>
    </div>
  );
}

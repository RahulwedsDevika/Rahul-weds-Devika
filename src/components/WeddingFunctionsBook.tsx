import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
  Shirt,
} from 'lucide-react';
import {
  WEDDING_EVENTS,
  type WeddingEvent,
  downloadEventIcs,
  getGoogleMapsUrl,
} from '../data/weddingData';
import { TinyBookFlourish } from './Ornaments';

interface FlipJob {
  direction: 'open' | 'close' | 'next' | 'prev';
  fromIndex: number; // -1 for cover
  toIndex: number; // -1 for cover
}

const FLIP_MS = 820;
const FLIP_EASE: [number, number, number, number] = [0.645, 0.045, 0.355, 1];

const EventLeftPage: React.FC<{
  event: WeddingEvent;
  index: number;
  onPrev: () => void;
}> = ({ event, index, onPrev }) => (
  <div className="relative w-full h-full bg-book-page p-5 sm:p-7 flex flex-col justify-between rounded-l-[10px]">
    {/* Double thin gold inner frame */}
    <div className="absolute inset-3 sm:inset-4 border border-[#d6ba88]/70 rounded-[6px] pointer-events-none" />
    <div className="absolute inset-[17px] sm:inset-[21px] border border-[#d6ba88]/40 rounded-[4px] pointer-events-none" />

    <div className="relative z-10 flex flex-col items-center text-center pt-2 sm:pt-3">
      <TinyBookFlourish className="mb-2" />
      <p className="text-[11px] font-medium tracking-[0.26em] text-[#8d5247] mb-3.5 sm:mb-4">
        EVENT · {event.number}
      </p>

      {/* Tilted Framed Event Illustration */}
      <div className="relative bg-white p-1.5 rounded-[16px] border border-[#dfbe87]/65 shadow-[0_12px_26px_rgba(105,60,40,0.16)] -rotate-[1.8deg] mb-4 sm:mb-5 w-[195px] sm:w-[235px] aspect-square transition-transform duration-300 hover:rotate-0">
        <img
          src={event.image}
          alt={`${event.title} celebration illustration`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover rounded-[12px]"
        />
      </div>

      <p className="font-serif-luxury italic text-[14px] sm:text-[15px] text-[#8f5c52] max-w-[255px] leading-relaxed">
        {event.caption}
      </p>
    </div>

    <div className="relative z-10 pt-3 flex flex-col items-center gap-2.5">
      <TinyBookFlourish />
      <div className="w-full flex justify-start pl-1">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#fdf6e9] border border-[#d2ac6b]/75 text-xs font-serif-luxury text-[#6f2c2a] hover:bg-[#f6ead6] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>{index === 0 ? 'Close' : 'Previous'}</span>
        </button>
      </div>
    </div>
  </div>
);

const EventRightPage: React.FC<{
  event: WeddingEvent;
  index: number;
  total: number;
  onNext: () => void;
}> = ({ event, index, total, onNext }) => (
  <div className="relative w-full h-full bg-book-page p-5 sm:p-7 flex flex-col justify-between rounded-r-[10px]">
    <div className="absolute inset-3 sm:inset-4 border border-[#d6ba88]/70 rounded-[6px] pointer-events-none" />
    <div className="absolute inset-[17px] sm:inset-[21px] border border-[#d6ba88]/40 rounded-[4px] pointer-events-none" />

    <div className="relative z-10 flex flex-col items-center text-center pt-4 sm:pt-7 px-1">
      <TinyBookFlourish className="mb-2" />
      <h3 className="font-script-gold text-[40px] sm:text-[46px] text-[#8c1d31] leading-none mb-2">
        {event.title}
      </h3>
      <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#b4832c] mb-3">
        {event.upperDate}
      </p>
      <div className="flex items-center justify-center gap-2 mb-4" aria-hidden="true">
        <span className="h-px w-10 bg-[#d8b77d]" />
        <span className="text-[10px] text-[#b4832c]">✦</span>
        <span className="h-px w-10 bg-[#d8b77d]" />
      </div>

      {/* Details List */}
      <div className="w-full max-w-[265px] space-y-2.5 text-left text-xs sm:text-[13px] text-[#54322e] mb-5">
        <div className="flex items-start justify-center gap-2.5 text-center">
          <Clock className="w-4 h-4 text-[#8c1d31] shrink-0 mt-0.5" />
          <span className="font-medium">{event.time}</span>
        </div>

        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-[#8c1d31] shrink-0 mt-0.5" />
          <span className="leading-snug">{event.venue}</span>
        </div>

        {event.dressCode && (
          <div className="flex items-center justify-center gap-2.5 text-center">
            <Shirt className="w-4 h-4 text-[#8c1d31] shrink-0" />
            <span>{event.dressCode}</span>
          </div>
        )}
      </div>

      {/* Primary Action Buttons */}
      <div className="w-full max-w-[215px] flex flex-col gap-2">
        <a
          href={getGoogleMapsUrl(event.mapsQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#a83148] to-[#83192c] text-white text-xs font-serif-luxury tracking-[0.06em] shadow-[0_8px_18px_rgba(131,25,44,0.3)] hover:from-[#b53750] hover:to-[#6f1223] transition-all"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Get Directions</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </a>

        <button
          type="button"
          onClick={() => downloadEventIcs(event)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#fdf6e9] border border-[#c99b49]/75 text-[#542823] text-xs font-serif-luxury tracking-[0.06em] hover:bg-[#f5e7ce] transition-colors cursor-pointer"
        >
          <CalendarPlus className="w-3.5 h-3.5" />
          <span>Add to Calendar</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>

    <div className="relative z-10 pt-3 flex justify-end pr-1">
      <button
        type="button"
        onClick={onNext}
        className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#fdf6e9] border border-[#d2ac6b]/75 text-xs font-serif-luxury text-[#6f2c2a] hover:bg-[#f6ead6] transition-colors cursor-pointer"
      >
        <span>{index === total - 1 ? 'End' : 'Next'}</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
);

/**
 * True physical 3D double-sided leaf page-turning album:
 * - Tapping the closed crimson cover swings it around its left spine while smoothly
 *   shifting the book into a centered double spread.
 * - Next/Previous flips a real double-sided leaf across the spine with dynamic
 *   lighting shadows, matching the reference video frame-for-frame.
 */
export const WeddingFunctionsBook: React.FC = () => {
  const [pageIndex, setPageIndex] = useState<number>(-1);
  const [flipJob, setFlipJob] = useState<FlipJob | null>(null);
  const total = WEDDING_EVENTS.length;

  const startFlip = (toIndex: number, direction: FlipJob['direction']) => {
    if (flipJob || toIndex === pageIndex) return;
    setFlipJob({ direction, fromIndex: pageIndex, toIndex });
    window.setTimeout(() => {
      setPageIndex(toIndex);
      setFlipJob(null);
    }, FLIP_MS);
  };

  const handlePrev = () => {
    if (pageIndex === -1) return;
    if (pageIndex === 0) startFlip(-1, 'close');
    else startFlip(pageIndex - 1, 'prev');
  };

  const handleNext = () => {
    if (pageIndex === -1) startFlip(0, 'open');
    else if (pageIndex < total - 1) startFlip(pageIndex + 1, 'next');
    else startFlip(-1, 'close');
  };

  const isFullyClosed = pageIndex === -1 && !flipJob;
  const isCenteringSpread =
    flipJob?.direction === 'open' || (pageIndex >= 0 && flipJob?.direction !== 'close');

  // Determine what sits statically underneath the left and right halves during a turn
  let baseLeftIdx: number | null = pageIndex >= 0 ? pageIndex : null;
  let baseRightIdx: number | null = pageIndex >= 0 ? pageIndex : null;

  if (flipJob?.direction === 'open') {
    baseLeftIdx = null;
    baseRightIdx = 0;
  } else if (flipJob?.direction === 'close') {
    baseLeftIdx = null;
    baseRightIdx = flipJob.fromIndex;
  } else if (flipJob?.direction === 'next') {
    baseLeftIdx = flipJob.fromIndex;
    baseRightIdx = flipJob.toIndex;
  } else if (flipJob?.direction === 'prev') {
    baseLeftIdx = flipJob.toIndex;
    baseRightIdx = flipJob.fromIndex;
  }

  return (
    <section
      id="wedding-functions"
      className="relative bg-damask py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-[920px] mx-auto flex flex-col items-center">
        {/* DESKTOP: TRUE 3D DOUBLE-SPREAD BOOK */}
        <div className="hidden md:flex w-full justify-center items-center min-h-[540px] perspective-1600">
          {isFullyClosed ? (
            /* Resting Closed Hardcover centered cleanly */
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -6, rotateY: -4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleNext}
              className="group relative w-[400px] h-[534px] rounded-r-[18px] rounded-l-[8px] overflow-hidden shadow-[0_28px_62px_rgba(74,16,28,0.34),0_8px_18px_rgba(74,16,28,0.18)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8c1d31] gpu-layer"
              aria-label="Open Wedding Functions book to view all 6 events"
            >
              <picture className="block w-full h-full">
                <source type="image/webp" srcSet="/assets/optimized/book_cover.webp" />
                <img
                  src="/assets/extracted/book_cover.jpg"
                  alt="Wedding Functions hardbound crimson cover showing Path muhurat, Vinayak Puja, Haldi, Preetibhoj, Bandoli, and Wedding"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </picture>
              <div
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#f6df9d]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                aria-hidden="true"
              />
            </motion.button>
          ) : (
            /* Active 3D Album Stage (shifts smoothly left/right when opening or closing cover) */
            <motion.div
              animate={{ x: isCenteringSpread ? '0%' : '-25%' }}
              transition={{ duration: FLIP_MS / 1000, ease: FLIP_EASE }}
              className="relative w-[780px] h-[524px] rounded-[16px] bg-gradient-to-b from-[#8b1830] via-[#7c1227] to-[#650c1f] p-2.5 shadow-[0_30px_70px_rgba(68,14,24,0.36)] preserve-3d gpu-layer"
              style={{
                background: isCenteringSpread
                  ? 'linear-gradient(180deg, #8b1830 0%, #7c1227 50%, #650c1f 100%)'
                  : 'transparent',
                boxShadow: isCenteringSpread ? undefined : 'none',
              }}
            >
              {/* Brass corner protectors */}
              {isCenteringSpread && (
                <>
                  <span className="absolute top-0 left-0 w-7 h-7 border-t-[3px] border-l-[3px] border-[#d6ab56] rounded-tl-[16px] pointer-events-none z-40" />
                  <span className="absolute top-0 right-0 w-7 h-7 border-t-[3px] border-r-[3px] border-[#d6ab56] rounded-tr-[16px] pointer-events-none z-40" />
                  <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[3px] border-l-[3px] border-[#d6ab56] rounded-bl-[16px] pointer-events-none z-40" />
                  <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[3px] border-r-[3px] border-[#d6ab56] rounded-br-[16px] pointer-events-none z-40" />
                </>
              )}

              {/* Inner Open Book Container */}
              <div className="relative w-full h-full preserve-3d rounded-[10px]">
                {/* Static Left Base Page */}
                <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden rounded-l-[10px] z-10">
                  {baseLeftIdx !== null && (
                    <EventLeftPage
                      event={WEDDING_EVENTS[baseLeftIdx]}
                      index={baseLeftIdx}
                      onPrev={handlePrev}
                    />
                  )}
                </div>

                {/* Static Right Base Page */}
                <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden rounded-r-[10px] z-10 shadow-[0_22px_50px_rgba(74,16,28,0.28)]">
                  {baseRightIdx !== null && (
                    <EventRightPage
                      event={WEDDING_EVENTS[baseRightIdx]}
                      index={baseRightIdx}
                      total={total}
                      onNext={handleNext}
                    />
                  )}
                </div>

                {/* Center Spine Gutter Shadow */}
                <div
                  className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-10 pointer-events-none z-30"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(92,50,32,0.08) 40%, rgba(62,24,14,0.22) 50%, rgba(92,50,32,0.08) 60%, transparent 100%)',
                  }}
                  aria-hidden="true"
                />

                {/* FLIPPING LEAF — Opening the Cover (Cover front -> Event 01 Left back) */}
                {flipJob?.direction === 'open' && (
                  <motion.div
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: -180 }}
                    transition={{ duration: FLIP_MS / 1000, ease: FLIP_EASE }}
                    className="absolute inset-y-0 left-1/2 w-1/2 origin-left preserve-3d z-40 pointer-events-none gpu-layer"
                  >
                    {/* Front: Crimson Hardcover */}
                    <div className="absolute inset-0 backface-hidden rounded-r-[14px] overflow-hidden shadow-[0_18px_40px_rgba(74,16,28,0.34)]">
                      <picture className="block w-full h-full">
                        <source type="image/webp" srcSet="/assets/optimized/book_cover.webp" />
                        <img
                          src="/assets/extracted/book_cover.jpg"
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </picture>
                    </div>
                    {/* Back: Event 01 Left Page */}
                    <div
                      className="absolute inset-0 backface-hidden rounded-l-[10px] overflow-hidden shadow-[0_10px_28px_rgba(74,16,28,0.22)]"
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <EventLeftPage
                        event={WEDDING_EVENTS[0]}
                        index={0}
                        onPrev={() => {}}
                      />
                    </div>
                  </motion.div>
                )}

                {/* FLIPPING LEAF — Closing the Book back to Cover */}
                {flipJob?.direction === 'close' && (
                  <motion.div
                    initial={{ rotateY: -180 }}
                    animate={{ rotateY: 0 }}
                    transition={{ duration: FLIP_MS / 1000, ease: FLIP_EASE }}
                    className="absolute inset-y-0 left-1/2 w-1/2 origin-left preserve-3d z-40 pointer-events-none gpu-layer"
                  >
                    <div className="absolute inset-0 backface-hidden rounded-r-[14px] overflow-hidden shadow-[0_18px_40px_rgba(74,16,28,0.34)]">
                      <picture className="block w-full h-full">
                        <source type="image/webp" srcSet="/assets/optimized/book_cover.webp" />
                        <img
                          src="/assets/extracted/book_cover.jpg"
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </picture>
                    </div>
                    <div
                      className="absolute inset-0 backface-hidden rounded-l-[10px] overflow-hidden"
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <EventLeftPage
                        event={WEDDING_EVENTS[flipJob.fromIndex]}
                        index={flipJob.fromIndex}
                        onPrev={() => {}}
                      />
                    </div>
                  </motion.div>
                )}

                {/* FLIPPING LEAF — Turning Forward (fromIndex Right -> toIndex Left) */}
                {flipJob?.direction === 'next' && (
                  <motion.div
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: -180 }}
                    transition={{ duration: FLIP_MS / 1000, ease: FLIP_EASE }}
                    className="absolute inset-y-0 left-1/2 w-1/2 origin-left preserve-3d z-40 pointer-events-none gpu-layer"
                  >
                    {/* Front: current Right Page */}
                    <div className="absolute inset-0 backface-hidden overflow-hidden rounded-r-[10px] shadow-[-4px_0_24px_rgba(68,24,18,0.2)]">
                      <EventRightPage
                        event={WEDDING_EVENTS[flipJob.fromIndex]}
                        index={flipJob.fromIndex}
                        total={total}
                        onNext={() => {}}
                      />
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.28 }}
                        transition={{ duration: (FLIP_MS / 1000) * 0.5 }}
                        className="absolute inset-0 bg-gradient-to-l from-[#3c1a14] via-transparent to-transparent"
                      />
                    </div>
                    {/* Back: next Left Page */}
                    <div
                      className="absolute inset-0 backface-hidden overflow-hidden rounded-l-[10px] shadow-[4px_0_24px_rgba(68,24,18,0.2)]"
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <EventLeftPage
                        event={WEDDING_EVENTS[flipJob.toIndex]}
                        index={flipJob.toIndex}
                        onPrev={() => {}}
                      />
                      <motion.div
                        initial={{ opacity: 0.26 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: FLIP_MS / 1000 }}
                        className="absolute inset-0 bg-gradient-to-r from-[#3c1a14] via-transparent to-transparent"
                      />
                    </div>
                  </motion.div>
                )}

                {/* FLIPPING LEAF — Turning Backward (fromIndex Left -> toIndex Right) */}
                {flipJob?.direction === 'prev' && (
                  <motion.div
                    initial={{ rotateY: -180 }}
                    animate={{ rotateY: 0 }}
                    transition={{ duration: FLIP_MS / 1000, ease: FLIP_EASE }}
                    className="absolute inset-y-0 left-1/2 w-1/2 origin-left preserve-3d z-40 pointer-events-none gpu-layer"
                  >
                    {/* Front: target Right Page */}
                    <div className="absolute inset-0 backface-hidden overflow-hidden rounded-r-[10px] shadow-[-4px_0_24px_rgba(68,24,18,0.2)]">
                      <EventRightPage
                        event={WEDDING_EVENTS[flipJob.toIndex]}
                        index={flipJob.toIndex}
                        total={total}
                        onNext={() => {}}
                      />
                      <motion.div
                        initial={{ opacity: 0.26 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: FLIP_MS / 1000 }}
                        className="absolute inset-0 bg-gradient-to-l from-[#3c1a14] via-transparent to-transparent"
                      />
                    </div>
                    {/* Back: current Left Page */}
                    <div
                      className="absolute inset-0 backface-hidden overflow-hidden rounded-l-[10px] shadow-[4px_0_24px_rgba(68,24,18,0.2)]"
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <EventLeftPage
                        event={WEDDING_EVENTS[flipJob.fromIndex]}
                        index={flipJob.fromIndex}
                        onPrev={() => {}}
                      />
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {/* MOBILE: Smooth responsive card book */}
        <div className="md:hidden w-full flex justify-center">
          {pageIndex === -1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="w-full max-w-[350px] rounded-r-[18px] rounded-l-[8px] overflow-hidden shadow-[0_24px_50px_rgba(74,16,28,0.34)] cursor-pointer"
              aria-label="Open Wedding Functions book"
            >
              <picture className="block w-full">
                <source type="image/webp" srcSet="/assets/optimized/book_cover.webp" />
                <img
                  src="/assets/extracted/book_cover.jpg"
                  alt="Wedding Functions hardbound cover"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </picture>
            </button>
          ) : (
            <motion.div
              key={pageIndex}
              initial={{ opacity: 0, x: flipJob?.direction === 'prev' ? -24 : 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[400px] rounded-[16px] bg-gradient-to-b from-[#8b1830] to-[#650c1f] p-2 shadow-[0_24px_54px_rgba(68,14,24,0.34)]"
            >
              <div className="rounded-[10px] overflow-hidden bg-book-page divide-y divide-[#e2caa2]/55">
                <EventLeftPage
                  event={WEDDING_EVENTS[pageIndex]}
                  index={pageIndex}
                  onPrev={handlePrev}
                />
                <EventRightPage
                  event={WEDDING_EVENTS[pageIndex]}
                  index={pageIndex}
                  total={total}
                  onNext={handleNext}
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Bottom Circular Arrows & Page Counter */}
        <div className="flex items-center justify-center gap-5 mt-8">
          <button
            type="button"
            onClick={handlePrev}
            disabled={pageIndex === -1 || !!flipJob}
            aria-label="Previous wedding event"
            className={`w-10 h-10 rounded-full border border-[#c99b49]/40 bg-white/95 shadow-sm flex items-center justify-center text-[#7c2330] transition-all ${
              pageIndex === -1 || !!flipJob
                ? 'opacity-40 cursor-not-allowed'
                : 'hover:bg-[#fff6eb] hover:scale-105 active:scale-95 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {pageIndex >= 0 && (
            <span className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#7c4540] tabular-nums">
              {String(pageIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          )}

          <button
            type="button"
            onClick={handleNext}
            disabled={!!flipJob}
            aria-label={pageIndex === -1 ? 'Open wedding functions book' : 'Next wedding event'}
            className="w-10 h-10 rounded-full border border-[#c99b49]/40 bg-white/95 shadow-sm flex items-center justify-center text-[#7c2330] hover:bg-[#fff6eb] hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

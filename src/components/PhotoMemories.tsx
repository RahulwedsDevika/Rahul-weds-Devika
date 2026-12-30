import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MEMORY_PHOTOS } from '../data/weddingData';
import { useNearViewport } from '../hooks/useNearViewport';
import { GoldDivider } from './Ornaments';

const FairyStringWire: React.FC<{ angleDeg: number; className?: string }> = ({
  angleDeg,
  className = '',
}) => {
  const bulbs = [10, 28, 47, 66, 85];
  return (
    <div
      className={`pointer-events-none select-none w-[112%] -ml-[6%] h-10 relative ${className}`}
      style={{ transform: `rotate(${angleDeg}deg)` }}
      aria-hidden="true"
    >
      <div className="absolute inset-x-0 top-1 h-[1.5px] bg-[#6e5645]/60" />
      {bulbs.map((pct, i) => (
        <div
          key={pct}
          className="absolute top-1 flex flex-col items-center -translate-x-1/2"
          style={{ left: `${pct}%` }}
        >
          <span className="w-[1px] h-3.5 bg-[#6e5645]/65" />
          <span className="w-2 h-1.5 rounded-t-[2px] bg-[#9b8061]" />
          <span
            className="w-3.5 h-5 rounded-full bg-gradient-to-b from-[#fffef2] via-[#ffe67a] to-[#ffbe3b]"
            style={{
              boxShadow:
                '0 0 14px 6px rgba(255, 214, 92, 0.58), 0 0 28px 10px rgba(255, 198, 70, 0.25)',
              animation: `bulbTwinkle ${2.8 + (i % 3) * 0.6}s ease-in-out ${i * 0.35}s infinite`,
            }}
          />
        </div>
      ))}
    </div>
  );
};

/**
 * Matches the silky vertical-peel photo stack in the reference video:
 * - As the visitor scrolls gently through the Photo Memories track, each
 *   Polaroid print glides smoothly upward off the stack revealing the next.
 * - Visitors can also tap, swipe horizontally, or use the prev/next arrows.
 */
export const PhotoMemories: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { ref: nearRef, isNear } = useNearViewport('900px 0px');
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualOverride, setManualOverride] = useState(false);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [maxUnlocked, setMaxUnlocked] = useState(-1);
  const dragStartX = useRef<number | null>(null);
  const [dragX, setDragX] = useState(0);
  const total = MEMORY_PHOTOS.length;

  // Start with photo 01 as soon as section approaches viewport; queue subsequent
  // high-resolution originals sequentially so phones never stall downloading all 43MB at once.
  useEffect(() => {
    if (isNear) {
      setMaxUnlocked((prev) => Math.max(prev, 0));
    }
  }, [isNear]);

  useEffect(() => {
    if (isNear) {
      setMaxUnlocked((prev) => Math.max(prev, activeIndex));
    }
  }, [isNear, activeIndex]);

  const handlePhotoLoaded = (id: string, idx: number) => {
    setLoadedMap((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    if (idx + 1 < total) {
      setMaxUnlocked((prev) => Math.max(prev, idx + 1));
    }
  };

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 62%', 'end 42%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (manualOverride) return;
    if (latest < 0.34) setActiveIndex(0);
    else if (latest < 0.68) setActiveIndex(1);
    else setActiveIndex(2);
  });

  const goTo = (next: number) => {
    setManualOverride(true);
    const wrapped = ((next % total) + total) % total;
    setActiveIndex(wrapped);
    setMaxUnlocked((prev) => Math.max(prev, wrapped));
  };

  const nextPhoto = () => goTo(activeIndex + 1);
  const prevPhoto = () => goTo(activeIndex - 1);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore on older mobile browsers that reject capture on touch
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    setDragX(e.clientX - dragStartX.current);
  };

  const onPointerUp = () => {
    if (dragStartX.current === null) return;
    if (dragX < -42) nextPhoto();
    else if (dragX > 42) prevPhoto();
    dragStartX.current = null;
    setDragX(0);
  };

  const currentCounter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section
      id="photo-memories"
      ref={(node) => {
        trackRef.current = node as HTMLDivElement | null;
        nearRef.current = node as HTMLDivElement | null;
      }}
      className="relative bg-damask py-20 sm:py-28 lg:min-h-[155vh] overflow-x-hidden lg:overflow-x-clip"
    >
      <div className="lg:sticky lg:top-8 flex flex-col justify-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-xl mx-auto px-5 mb-8 sm:mb-10"
        >
          <p className="font-script-gold text-2xl sm:text-3xl text-[#b6822a] mb-1">
            Captured Moments
          </p>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl text-[#7c2330] font-normal tracking-[0.01em] mb-3">
            Photo Memories
          </h2>
          <GoldDivider className="mb-4" color="#a53d4b" />
          <p className="text-xs sm:text-sm text-[#7c343e] leading-relaxed">
            Every smile, every laugh, every stolen glance — captured forever.
          </p>
        </motion.div>

        {/* String-light wires tucked cleanly behind the stacked Polaroid deck */}
        <div className="relative py-8 sm:py-10">
          <div className="absolute inset-x-0 top-10 sm:top-12 z-0">
            <FairyStringWire angleDeg={1.4} />
          </div>
          <div className="absolute inset-x-0 bottom-14 sm:bottom-16 z-0">
            <FairyStringWire angleDeg={1.5} />
          </div>

          {/* Stacked Polaroid Deck matched to original 2:3 portrait aspect ratio */}
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="relative mx-auto w-[min(292px,calc(100vw-2rem))] h-[min(428px,calc((100vw-2rem)*1.465))] sm:w-[356px] sm:h-[522px] cursor-grab active:cursor-grabbing touch-pan-y select-none z-10"
          >
            {MEMORY_PHOTOS.map((photo, idx) => {
              const isPast = idx < activeIndex;
              const isFront = idx === activeIndex;
              const depth = idx - activeIndex; // >0 = waiting underneath

              const targetY = isPast ? -120 : isFront ? 0 : depth * 12;
              const targetX = isFront ? dragX : isPast ? 0 : depth === 1 ? -10 : 12;
              // Keep the active front card upright (0deg) when resting so Chromium renders native DPR crispness
              const targetRotate = isPast
                ? -6
                : isFront
                  ? dragX * 0.03
                  : idx % 2 === 0
                    ? 3.4
                    : -3.6;
              const targetScale = isPast ? 0.92 : isFront ? 1 : 1 - depth * 0.045;
              const targetOpacity = isPast ? 0 : isFront ? 1 : Math.max(0.45, 1 - depth * 0.24);
              const zIndex = isFront ? 30 : isPast ? 5 : 25 - depth * 5;

              return (
                <motion.div
                  key={photo.id}
                  onClick={isFront ? nextPhoto : undefined}
                  role={isFront ? 'button' : undefined}
                  tabIndex={isFront ? 0 : undefined}
                  onKeyDown={
                    isFront
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            nextPhoto();
                          }
                        }
                      : undefined
                  }
                  aria-label={isFront ? `${photo.alt}. Tap to view next memory` : undefined}
                  animate={{
                    x: targetX,
                    y: targetY,
                    rotate: targetRotate,
                    scale: targetScale,
                    opacity: targetOpacity,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 165,
                    damping: 24,
                    mass: 0.9,
                  }}
                  className={`absolute inset-0 bg-white p-2.5 sm:p-3 rounded-[18px] shadow-[0_22px_50px_rgba(94,42,49,0.22)] ${
                    isFront && dragX === 0 ? '' : 'gpu-layer'
                  }`}
                  style={{ zIndex, pointerEvents: isFront ? 'auto' : 'none' }}
                >
                  <div className="relative w-full h-full rounded-[12px] overflow-hidden bg-gradient-to-br from-[#f4e9dd] via-[#ecddcf] to-[#e7d4c4]">
                    {!loadedMap[photo.id] && (
                      <div className="absolute inset-0 animate-pulse bg-gradient-to-tr from-[#ecddcf] via-[#faf3eb] to-[#ecddcf]" />
                    )}
                    {(idx <= maxUnlocked || idx === activeIndex) && (
                      <picture className="block w-full h-full">
                        <source type="image/webp" srcSet={photo.webp} />
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          draggable={false}
                          loading={isFront ? 'eager' : 'lazy'}
                          decoding="async"
                          fetchPriority={isFront ? 'high' : 'low'}
                          onLoad={() => handlePhotoLoaded(photo.id, idx)}
                          className={`w-full h-full object-cover ${photo.objectPosition} pointer-events-none select-none transition-opacity duration-500 ${
                            loadedMap[photo.id] ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </picture>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Counter & Navigation */}
          <div className="relative z-30 flex items-center justify-center gap-5 mt-8">
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Previous couple photo"
              className="w-9 h-9 rounded-full bg-white/90 border border-[#c99b49]/35 shadow-sm flex items-center justify-center text-[#7c2330] hover:bg-[#fff6eb] active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#8d5646] tabular-nums">
              {currentCounter}
            </span>

            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Next couple photo"
              className="w-9 h-9 rounded-full bg-white/90 border border-[#c99b49]/35 shadow-sm flex items-center justify-center text-[#7c2330] hover:bg-[#fff6eb] active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-center mt-2">
            <a
              href="#wedding-functions"
              className="inline-flex flex-col items-center text-[10px] tracking-[0.24em] text-[#8e5642]/80 hover:text-[#7c2330] transition-colors"
            >
              <span>SCROLL</span>
              <span>↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

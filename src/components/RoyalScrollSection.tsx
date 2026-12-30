import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { COUPLE_DATA } from '../data/weddingData';

/**
 * Physically unrolls the royal Indian scroll from top wooden roller downward
 * smoothly tied to scroll position with damped spring inertia.
 */
export const RoyalScrollSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 88%', 'center 52%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.6,
  });

  // Mathematically locked: as clipInsetBottom goes 74% -> 0%, the bottom roller
  // glides right along the exact leading edge (top: 22% -> 91.8%).
  const clipPath = useTransform(
    smoothProgress,
    [0, 1],
    ['inset(0% 0% 74% 0%)', 'inset(0% 0% 0% 0%)']
  );
  const rollerTop = useTransform(smoothProgress, [0, 1], ['22%', '91.85%']);
  const rollerShadowOpacity = useTransform(smoothProgress, [0, 0.85, 1], [0.42, 0.24, 0.08]);
  const sectionScale = useTransform(smoothProgress, [0, 1], [0.97, 1]);

  return (
    <section
      id="royal-scroll"
      ref={sectionRef}
      className="relative bg-damask py-20 sm:py-28 px-4 sm:px-6 flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{ scale: sectionScale }}
        className="relative w-full max-w-[540px] aspect-[560/810] mx-auto gpu-layer"
      >
        {/* Scroll Parchment smoothly unrolled downward */}
        <motion.div
          style={{ clipPath, WebkitClipPath: clipPath }}
          className="absolute inset-0 shadow-[0_24px_56px_rgba(105,46,28,0.18)] rounded-[8px] gpu-layer"
        >
          <picture className="block w-full h-full">
            <source type="image/webp" srcSet="/assets/optimized/royal_scroll_ref.webp" />
            <img
              src="/assets/extracted/royal_scroll_ref.jpg"
              alt={`Royal wedding invitation scroll for ${COUPLE_DATA.groomName} and ${COUPLE_DATA.brideName}, son of ${COUPLE_DATA.groomParents}, daughter of ${COUPLE_DATA.brideParents}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover block select-none"
            />
          </picture>
        </motion.div>

        {/* Top carved golden wooden roller (anchored at top) */}
        <img
          src="/assets/extracted/scroll_roller_top.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute top-0 left-0 right-0 z-30 w-full h-auto block select-none pointer-events-none drop-shadow-[0_6px_12px_rgba(92,42,16,0.22)]"
        />

        {/* Moving Bottom carved wooden roller riding the unrolling edge */}
        <motion.div
          style={{ top: rollerTop }}
          className="absolute left-0 right-0 z-30 pointer-events-none select-none gpu-layer"
          aria-hidden="true"
        >
          <motion.div
            style={{ opacity: rollerShadowOpacity }}
            className="absolute inset-x-4 -top-5 h-6 bg-gradient-to-t from-[#3a1608]/45 to-transparent"
          />
          <img
            src="/assets/extracted/scroll_roller_bottom.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-auto block drop-shadow-[0_10px_20px_rgba(74,30,12,0.28)]"
          />
        </motion.div>

        {/* Accessible semantic copy (exact sacred data) */}
        <div className="sr-only">
          <p>{COUPLE_DATA.shlokaScrollLine1}</p>
          <p>{COUPLE_DATA.shlokaScrollLine2}</p>
          <p>{COUPLE_DATA.groomParents}</p>
          <p>Cordially request the honor of your presence at the wedding celebration of our beloved son</p>
          <h2>
            {COUPLE_DATA.groomName} and {COUPLE_DATA.brideName}
          </h2>
          <p>Daughter of {COUPLE_DATA.brideParents}</p>
        </div>
      </motion.div>
    </section>
  );
};

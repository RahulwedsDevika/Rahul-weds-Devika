import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { COUPLE_DATA } from '../data/weddingData';
import { useNearViewport } from '../hooks/useNearViewport';
import { GoldDivider, SubtleLotusIcon } from './Ornaments';

const easeSilky: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MeetTheCouple: React.FC = () => {
  const { ref: sectionNearRef, isNear } = useNearViewport('700px 0px');
  const [groomLoaded, setGroomLoaded] = useState(false);
  const [brideLoaded, setBrideLoaded] = useState(false);

  return (
    <section
      id="meet-the-couple"
      ref={sectionNearRef}
      className="relative bg-damask py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="relative max-w-[1040px] mx-auto px-4 sm:px-14 py-12 sm:py-16">
        {/* Decorative Corner Hanging Floral Garlands & Brass Lanterns */}
        <motion.div
          initial={{ opacity: 0, x: -24, y: -16 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: easeSilky }}
          className="hidden md:block absolute top-0 left-0 w-44 lg:w-52 pointer-events-none select-none"
          aria-hidden="true"
        >
          <div style={{ transformOrigin: 'top center', animation: 'lanternSway 5.6s ease-in-out infinite' }}>
            <img
              src="/assets/extracted/floral_tl.jpg"
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-auto mix-blend-multiply"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24, y: -16 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: easeSilky }}
          className="hidden md:block absolute top-0 right-0 w-44 lg:w-52 pointer-events-none select-none"
          aria-hidden="true"
        >
          <div style={{ transformOrigin: 'top center', animation: 'lanternSway 6.2s ease-in-out 0.8s infinite' }}>
            <img
              src="/assets/extracted/floral_tr.jpg"
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-auto mix-blend-multiply"
            />
          </div>
        </motion.div>

        <motion.img
          src="/assets/extracted/floral_bl.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0, x: -18, y: 18 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.25, ease: easeSilky }}
          className="hidden md:block absolute bottom-0 left-0 w-36 lg:w-44 pointer-events-none select-none mix-blend-multiply"
        />
        <motion.img
          src="/assets/extracted/floral_br.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0, x: 18, y: 18 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.25, ease: easeSilky }}
          className="hidden md:block absolute bottom-0 right-0 w-36 lg:w-44 pointer-events-none select-none mix-blend-multiply"
        />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: easeSilky }}
          className="text-center max-w-xl mx-auto mb-12 sm:mb-16"
        >
          <p className="font-script-gold text-2xl sm:text-3xl text-[#b6822a] mb-1">
            Getting to Know Us
          </p>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl text-[#7c2330] font-normal tracking-[0.01em] mb-3">
            Meet The Couple
          </h2>
          <GoldDivider className="mb-4" color="#c99c52" />
          <p className="text-sm sm:text-base text-[#7c343e] font-normal">
            Two hearts, one beautiful journey together.
          </p>
        </motion.div>

        {/* Two Circular Ornate Medallion Portraits with Center Lotus Divider */}
        <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-start gap-12 md:gap-8 lg:gap-12">
          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, delay: 0.12, ease: easeSilky }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="relative w-[268px] sm:w-[308px] lg:w-[330px] aspect-square mb-5"
            >
              {/* Retina-optimized solo portrait (WebP + progressive JPEG fallback, original untouched) */}
              <div
                className="absolute rounded-full overflow-hidden -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-[#f1e4d6] via-[#ead8c6] to-[#e4cfbc]"
                style={{ left: '47.37%', top: '47.63%', width: '61%', height: '61%' }}
              >
                {!groomLoaded && (
                  <div className="absolute inset-0 animate-pulse bg-gradient-to-tr from-[#ead8c6] via-[#f7eee4] to-[#ead8c6]" />
                )}
                {isNear && (
                  <picture className="block w-full h-full">
                    <source type="image/webp" srcSet="/assets/optimized/groom_portrait.webp" />
                    <img
                      src="/assets/optimized/groom_portrait.jpg"
                      alt={`Portrait of the groom ${COUPLE_DATA.groomName}`}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      onLoad={() => setGroomLoaded(true)}
                      className={`w-full h-full object-cover pointer-events-none select-none transition-opacity duration-500 ${
                        groomLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </picture>
                )}
              </div>
              <img
                src="/assets/extracted/medallion_frame.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-10"
              />
            </motion.div>

            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#b4832c] mb-2">
              THE GROOM
            </p>
            <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#82202e] font-medium mb-3">
              {COUPLE_DATA.groomName}
            </h3>
            <p className="text-xs sm:text-sm text-[#6b4847] leading-relaxed max-w-xs">
              Son of {COUPLE_DATA.groomParents}
            </p>
            <p className="text-xs sm:text-sm text-[#6b4847] leading-relaxed max-w-xs mt-1">
              Grand Son of {COUPLE_DATA.groomGrandparents}
            </p>
          </motion.div>

          {/* Vertical gold hairline + Lotus emblem */}
          <motion.div
            initial={{ opacity: 0, scaleY: 0.2 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.25, ease: easeSilky }}
            className="hidden md:flex flex-col items-center justify-center self-stretch py-12 origin-center"
            aria-hidden="true"
          >
            <span className="w-px flex-1 bg-gradient-to-b from-transparent via-[#d8b47c]/70 to-[#d8b47c]/40" />
            <div className="my-4">
              <SubtleLotusIcon className="w-9 h-9" />
            </div>
            <span className="w-px flex-1 bg-gradient-to-t from-transparent via-[#d8b47c]/70 to-[#d8b47c]/40" />
          </motion.div>

          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, delay: 0.26, ease: easeSilky }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="relative w-[268px] sm:w-[308px] lg:w-[330px] aspect-square mb-5"
            >
              {/* Retina-optimized solo portrait (WebP + progressive JPEG fallback, original untouched) */}
              <div
                className="absolute rounded-full overflow-hidden -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-[#f1e4d6] via-[#ead8c6] to-[#e4cfbc]"
                style={{ left: '47.37%', top: '47.63%', width: '61%', height: '61%' }}
              >
                {!brideLoaded && (
                  <div className="absolute inset-0 animate-pulse bg-gradient-to-tr from-[#ead8c6] via-[#f7eee4] to-[#ead8c6]" />
                )}
                {isNear && (
                  <picture className="block w-full h-full">
                    <source type="image/webp" srcSet="/assets/optimized/bride_portrait.webp" />
                    <img
                      src="/assets/optimized/bride_portrait.jpg"
                      alt={`Portrait of the bride ${COUPLE_DATA.brideName}`}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      onLoad={() => setBrideLoaded(true)}
                      className={`w-full h-full object-cover pointer-events-none select-none transition-opacity duration-500 ${
                        brideLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </picture>
                )}
              </div>
              <img
                src="/assets/extracted/medallion_frame.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-10"
              />
            </motion.div>

            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#b4832c] mb-2">
              THE BRIDE
            </p>
            <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#82202e] font-medium mb-3">
              {COUPLE_DATA.brideName}
            </h3>
            <p className="text-xs sm:text-sm text-[#6b4847] leading-relaxed max-w-xs">
              Daughter of {COUPLE_DATA.brideParents}
            </p>
            <p className="text-xs sm:text-sm text-[#6b4847] leading-relaxed max-w-xs mt-1">
              Grand Daughter of {COUPLE_DATA.brideGrandparents}
            </p>
          </motion.div>
        </div>

        {/* Bottom Romantic Quote */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, delay: 0.35, ease: easeSilky }}
          className="font-script-gold text-center text-2xl sm:text-[26px] text-[#8a6534] mt-14 sm:mt-16 max-w-2xl mx-auto leading-snug"
        >
          “Two hearts, one beautiful journey — tied with a sacred thread and a garland of jasmine.”
        </motion.p>
      </div>
    </section>
  );
};

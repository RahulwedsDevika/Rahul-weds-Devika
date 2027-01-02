import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { COUPLE_DATA } from '../data/weddingData';
import { FloralEmblemDivider } from './Ornaments';

export const ClosingSection: React.FC = () => {
  const hearts = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: 6 + i * 9.5,
        size: 11 + (i % 3) * 4,
        delay: (i * 0.9).toFixed(1),
        duration: (7 + (i % 4) * 1.4).toFixed(1),
        drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 3) * 8),
      })),
    []
  );

  return (
    <footer
      id="closing"
      className="relative bg-damask pt-20 sm:pt-28 px-5 text-center overflow-hidden"
      style={{ paddingBottom: 'calc(5rem + env(safe-area-inset-bottom, 0px))' }}
    >
      {/* Subtle drifting maroon heart silhouettes near bottom edge */}
      <div className="absolute inset-x-0 bottom-0 h-56 pointer-events-none overflow-hidden" aria-hidden="true">
        {hearts.map((h) => (
          <svg
            key={h.id}
            viewBox="0 0 24 24"
            fill="#8c303e"
            style={{
              position: 'absolute',
              left: `${h.left}%`,
              bottom: '8px',
              width: `${h.size}px`,
              height: `${h.size}px`,
              opacity: 0.25,
              animation: `heartFloat ${h.duration}s ease-in-out ${h.delay}s infinite`,
              ['--drift-x' as string]: `${h.drift}px`,
            }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl mx-auto flex flex-col items-center"
      >
        <p className="font-script-gold text-[34px] sm:text-[46px] text-[#ad7e25] leading-snug mb-5">
          “Two souls, one heart, one beautiful journey.”
        </p>

        <span className="h-px w-40 bg-gradient-to-r from-transparent via-[#d6b272] to-transparent mb-8" />

        {/* Royal Gold & Burgundy RD Monogram Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="w-[126px] h-[126px] sm:w-[142px] sm:h-[142px] mb-5 select-none"
          role="img"
          aria-label="Royal RD monogram logo"
        >
          <svg
            viewBox="0 0 180 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_10px_22px_rgba(124,35,48,0.14)]"
          >
            <defs>
              <linearGradient id="rdGoldGrad" x1="24" y1="18" x2="156" y2="162" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#d8b263" />
                <stop offset="48%" stopColor="#b07d24" />
                <stop offset="100%" stopColor="#d9b772" />
              </linearGradient>
              <linearGradient id="rdBurgundyGrad" x1="48" y1="48" x2="132" y2="134" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#942336" />
                <stop offset="55%" stopColor="#771828" />
                <stop offset="100%" stopColor="#5c101e" />
              </linearGradient>
            </defs>

            {/* Outer delicate scalloped antique-gold crest ring */}
            <circle cx="90" cy="90" r="78" stroke="url(#rdGoldGrad)" strokeWidth="1.2" strokeOpacity="0.85" />
            <circle cx="90" cy="90" r="71" stroke="url(#rdGoldGrad)" strokeWidth="0.9" strokeDasharray="2.5 3.5" strokeOpacity="0.7" />
            <circle cx="90" cy="90" r="64" stroke="#8c1d31" strokeWidth="1" strokeOpacity="0.3" />

            {/* Soft warm ivory backing so damask pattern stays quiet behind letters */}
            <circle cx="90" cy="90" r="62.5" fill="#fdf6ee" fillOpacity="0.82" />

            {/* Minimal top lotus crown */}
            <g transform="translate(90 28)">
              <path d="M0 -8 C3 -3 3.5 2 0 5 C-3.5 2 -3 -3 0 -8 Z" fill="url(#rdGoldGrad)" />
              <path d="M-2 3 C-7 1 -9 -2 -10 -4 C-6 -4 -3 -1 -1 3 Z" fill="url(#rdGoldGrad)" fillOpacity="0.88" />
              <path d="M2 3 C7 1 9 -2 10 -4 C6 -4 3 -1 1 3 Z" fill="url(#rdGoldGrad)" fillOpacity="0.88" />
            </g>

            {/* Delicate side diamond points */}
            <path d="M12 90 L16 86 L20 90 L16 94 Z" fill="url(#rdGoldGrad)" />
            <path d="M160 90 L164 86 L168 90 L164 94 Z" fill="url(#rdGoldGrad)" />

            {/* Subtle bottom ornamental flourish */}
            <g transform="translate(90 144)">
              <path d="M-24 0 C-14 -4 -8 4 0 0 C8 4 14 -4 24 0" stroke="url(#rdGoldGrad)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
              <circle cx="0" cy="7" r="2.2" fill="url(#rdGoldGrad)" />
            </g>

            {/* Prominent intertwined royal serif RD monogram */}
            <text
              x="71"
              y="108"
              textAnchor="middle"
              fill="url(#rdBurgundyGrad)"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontSize="66"
              fontWeight="600"
              style={{ letterSpacing: '-0.02em' }}
            >
              R
            </text>
            <text
              x="111"
              y="112"
              textAnchor="middle"
              fill="url(#rdBurgundyGrad)"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontSize="66"
              fontWeight="600"
              style={{ letterSpacing: '-0.02em' }}
            >
              D
            </text>

            {/* Subtle gold diagonal hairline accent linking R & D */}
            <path
              d="M84 62 Q92 90 98 118"
              stroke="url(#rdGoldGrad)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeOpacity="0.72"
            />
          </svg>
        </motion.div>

        <h2 className="font-serif-luxury text-3xl sm:text-4xl text-burgundy-lock font-normal tracking-[0.02em] mb-4 px-1">
          {COUPLE_DATA.shortPair}
        </h2>

        <FloralEmblemDivider className="mb-5" />

        <p className="text-sm sm:text-base text-[#8f2e3b] font-medium mb-8">
          {COUPLE_DATA.weddingDateDisplay}
        </p>

        {/* Warm Welcome Quote & Family Contact Details */}
        <div className="w-full max-w-lg pt-7 border-t border-[#d6b272]/45 flex flex-col items-center">
          <p className="font-serif-luxury italic text-lg sm:text-xl text-[#8c5a2c] leading-relaxed mb-5 max-w-md">
            “With folded hands and joyful hearts, we warmly welcome you to bless the couple and share in our happiness.”
          </p>

          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#b4832c] uppercase mb-3">
            Warm Regards
          </p>

          <div className="space-y-1.5 text-center">
            <p className="font-serif-luxury text-lg sm:text-xl text-[#7c2330] font-medium leading-snug">
              Mr. Sukhraj ji S/o Narayanlal ji Malviya Lohar
            </p>
            <p className="text-xs sm:text-sm text-[#7a4b49] leading-relaxed">
              Add: Guda Mehram, Rani Station, (Pali Rajasthan)
            </p>
            <p className="text-xs sm:text-sm text-[#7a4b49] leading-relaxed pt-0.5 tabular-nums">
              Mobile:{' '}
              <a
                href="tel:9987875225"
                className="text-[#822633] hover:text-[#ad7e25] transition-colors underline-offset-2 hover:underline"
              >
                9987875225
              </a>
              ,{' '}
              <a
                href="tel:9892750680"
                className="text-[#822633] hover:text-[#ad7e25] transition-colors underline-offset-2 hover:underline"
              >
                9892750680
              </a>
              , N.{' '}
              <a
                href="tel:9987025022"
                className="text-[#822633] hover:text-[#ad7e25] transition-colors underline-offset-2 hover:underline"
              >
                9987025022
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

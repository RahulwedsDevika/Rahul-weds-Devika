import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { COUPLE_DATA } from '../data/weddingData';

interface EnvelopeRevealProps {
  onOpen: () => void;
  onSealTap?: () => void;
}

const UPPER_FLAP_CLIP = 'polygon(0% 0%, 100% 0%, 100% 13.6%, 50% 48.1%, 0% 13.7%)';
const LOWER_POCKET_CLIP =
  'polygon(0% 13.7%, 50% 48.1%, 100% 13.6%, 100% 100%, 0% 100%)';

/**
 * Matches the silky reference video envelope reveal:
 * - Only the scalloped Ganesha wax seal is interactive (no whole-card button).
 * - The transparent cutout seal is pixel-locked to the exact envelope crease.
 * - On tap, the real embossed triangular V-flap and wax seal glide smoothly upward
 *   as one cohesive piece, revealing radiant golden sunburst rays pouring out from
 *   inside the envelope before softly blooming into the lakeside mandap hero.
 */
export const EnvelopeReveal: React.FC<EnvelopeRevealProps> = ({ onOpen, onSealTap }) => {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'bloom' | 'done'>('idle');

  const handleOpen = () => {
    if (phase !== 'idle') return;
    onSealTap?.();
    setPhase('opening');

    // Warm full-card sunburst bloom builds seamlessly as the flap clears the upper edge
    window.setTimeout(() => setPhase('bloom'), 760);

    // Trigger hero cross-dissolve at peak golden glow
    window.setTimeout(() => {
      setPhase('done');
      onOpen();
    }, 1480);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'done' ? 0 : 1 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden gpu-layer ${
        phase === 'done' ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-label="Wedding invitation envelope — tap the Ganesha wax seal to reveal"
    >
      {/* Full-bleed blurred embossed ivory backdrop */}
      <motion.div
        animate={{
          scale: phase === 'bloom' || phase === 'done' ? 1.1 : 1.04,
          opacity: phase === 'done' ? 0 : 1,
        }}
        transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full"
      >
        <picture className="block w-full h-full">
          <source type="image/webp" srcSet="/assets/optimized/envelope_blur_bg.webp" />
          <img
            src="/assets/extracted/envelope_blur_bg.jpg"
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </picture>
      </motion.div>
      <div className="absolute inset-0 bg-[#f6efe6]/16" aria-hidden="true" />

      {/* Non-interactive embossed envelope shell locked to exact 502:875 artwork ratio */}
      <motion.div
        animate={{
          scale: phase === 'bloom' ? 1.045 : phase === 'done' ? 1.08 : 1,
        }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-screen-safe max-h-[960px] w-auto max-w-full aspect-[502/875] shadow-[0_28px_84px_rgba(68,28,24,0.3)] overflow-hidden gpu-layer select-none"
      >
        {/* Layer 1: Warm luminous champagne interior exposed as the V-flap lifts */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, #fffdf5 0%, #fcebc2 36%, #eed2a2 72%, #e3c291 100%)',
          }}
          aria-hidden="true"
        />

        {/* Layer 2: Soft radiant sunburst rays pouring out from inside the envelope */}
        <motion.div
          className="absolute left-1/2 top-[44%] w-[920px] h-[920px] pointer-events-none sunburst-rays z-10 gpu-layer"
          initial={{ opacity: 0, scale: 0.28, rotate: 0 }}
          animate={
            phase === 'opening'
              ? { opacity: 0.92, scale: 1.05, rotate: 16 }
              : phase === 'bloom' || phase === 'done'
                ? { opacity: 1, scale: 2.25, rotate: 32 }
                : { opacity: 0, scale: 0.28, rotate: 0 }
          }
          style={{ x: '-50%', y: '-50%' }}
          transition={{ duration: phase === 'bloom' ? 1.15 : 1.0, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />

        {/* Luminous inner core behind the V-opening */}
        <motion.div
          className="absolute left-1/2 top-[46%] w-[360px] h-[360px] rounded-full pointer-events-none z-10 gpu-layer"
          style={{
            x: '-50%',
            y: '-50%',
            background:
              'radial-gradient(circle, rgba(255,254,246,1) 0%, rgba(255,238,186,0.94) 30%, rgba(255,212,130,0.42) 60%, transparent 78%)',
          }}
          initial={{ opacity: 0, scale: 0.2 }}
          animate={
            phase === 'opening'
              ? { opacity: 0.96, scale: 1.4 }
              : phase === 'bloom' || phase === 'done'
                ? { opacity: 1, scale: 4.1 }
                : { opacity: 0, scale: 0.2 }
          }
          transition={{ duration: phase === 'bloom' ? 1.05 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />

        {/* Layer 3: Stationary Lower Envelope Pocket (seal cleanly removed, zero ghost duplicate) */}
        <motion.div
          animate={{
            opacity: phase === 'bloom' ? 0.38 : 1,
          }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full z-20 pointer-events-none"
          style={{ clipPath: LOWER_POCKET_CLIP, WebkitClipPath: LOWER_POCKET_CLIP }}
        >
          <picture className="block w-full h-full">
            <source type="image/webp" srcSet="/assets/optimized/envelope_card_base.webp" />
            <img
              src="/assets/extracted/envelope_card_base.jpg"
              alt="Embossed ivory wedding envelope with Shubh Vivah calligraphy"
              draggable={false}
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </picture>
        </motion.div>

        {/* Subtle golden spill over the lower pocket crease as the flap slides upward */}
        <motion.div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 88% 42% at 50% 42%, rgba(255,248,220,0.95) 0%, rgba(255,232,175,0.52) 48%, rgba(255,220,150,0) 80%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'opening' ? 0.72 : phase === 'bloom' ? 0.95 : 0 }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />

        {/* Layer 4: Real Embossed Upper V-Flap + Pixel-Locked Clickable Ganesha Wax Seal */}
        <motion.div
          className="absolute inset-0 z-30 pointer-events-none gpu-layer"
          animate={
            phase === 'idle'
              ? { y: '0%', opacity: 1 }
              : { y: '-94%', opacity: phase === 'bloom' ? 0.2 : 1 }
          }
          transition={{
            duration: 1.18,
            ease: [0.34, 0.04, 0.16, 1],
          }}
        >
          {/* Soft realistic paper lift shadow strictly under the moving V-flap */}
          <motion.div
            className="w-full h-full pointer-events-none"
            animate={{
              filter:
                phase === 'idle'
                  ? 'drop-shadow(0 0px 0px rgba(78,38,24,0))'
                  : 'drop-shadow(0 18px 24px rgba(78,38,24,0.22))',
            }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <picture className="block w-full h-full">
              <source type="image/webp" srcSet="/assets/optimized/envelope_card_base.webp" />
              <img
                src="/assets/extracted/envelope_card_base.jpg"
                alt=""
                aria-hidden="true"
                draggable={false}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover pointer-events-none"
                style={{ clipPath: UPPER_FLAP_CLIP, WebkitClipPath: UPPER_FLAP_CLIP }}
              />
            </picture>
          </motion.div>

          {/* Soft golden halo tucked seamlessly behind the scalloped wax seal when idle */}
          {phase === 'idle' && (
            <motion.span
              className="absolute left-1/2 top-[45.6%] w-[42%] aspect-square rounded-full pointer-events-none"
              style={{
                x: '-50%',
                y: '-50%',
                background:
                  'radial-gradient(circle, rgba(255,214,126,0.45) 0%, rgba(214,160,72,0.18) 48%, transparent 72%)',
              }}
              animate={{ scale: [0.92, 1.09, 0.92], opacity: [0.45, 0.85, 0.45] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />
          )}

          {/* ONLY interactive element: the scalloped Ganesha wax seal */}
          <div className="absolute left-1/2 top-[45.6%] -translate-x-1/2 -translate-y-1/2 w-[38.25%] aspect-square pointer-events-none">
            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={phase !== 'idle'}
              aria-label={`Tap the Ganesha wax seal to open wedding invitation of ${COUPLE_DATA.groomName} and ${COUPLE_DATA.brideName}`}
              whileHover={phase === 'idle' ? { scale: 1.04 } : undefined}
              whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
              transition={{ type: 'spring', stiffness: 280, damping: 24, mass: 0.7 }}
              className="w-full h-full rounded-full pointer-events-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c49243] focus-visible:ring-offset-2 focus-visible:ring-offset-[#efe6d8] disabled:cursor-default disabled:pointer-events-none gpu-layer"
            >
              <img
                src="/assets/extracted/ganesh_seal_clean.png"
                alt="Burgundy wax seal embossed with Lord Ganesha"
                draggable={false}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-contain pointer-events-none select-none"
                style={{
                  filter:
                    phase === 'idle'
                      ? 'drop-shadow(0 6px 12px rgba(64,12,20,0.28))'
                      : 'drop-shadow(0 14px 20px rgba(64,12,20,0.38))',
                  transition: 'filter 0.45s ease',
                }}
              />
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* Full-viewport luminous golden-ivory wash for seamless cross-dissolve into sunset hero */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,252,240,0.98) 0%, rgba(255,235,194,0.94) 46%, rgba(248,216,178,0.88) 100%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'bloom' ? 0.94 : 0 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
    </motion.div>
  );
};

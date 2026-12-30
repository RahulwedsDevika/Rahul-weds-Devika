import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { COUPLE_DATA } from '../data/weddingData';
import { GaneshIcon, TornEdgeBottom } from './Ornaments';

interface HeroSectionProps {
  ready: boolean;
}

const DoveSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 80 54"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 32C19 29 30 30 38 35C44 38 52 38 58 33C56 30 58 26 63 26C65 26 67 27 68 29L74 28L69 32C67 39 58 45 45 44C32 43 18 40 8 32Z"
      fill="rgba(255,252,248,0.96)"
      stroke="#e6d3c1"
      strokeWidth="0.9"
    />
    <path
      d="M35 31C29 19 22 9 14 4C23 7 34 15 41 25"
      fill="rgba(255,250,242,0.94)"
      stroke="#e5cfb8"
      strokeWidth="0.8"
      style={{ transformOrigin: '38px 29px', animation: 'wingFlap 1.15s ease-in-out infinite' }}
    />
    <path
      d="M42 29C42 15 46 6 54 2C53 12 49 22 46 28"
      fill="rgba(255,247,237,0.9)"
      stroke="#dfc6ad"
      strokeWidth="0.8"
      style={{ transformOrigin: '44px 29px', animation: 'wingFlap 1.15s ease-in-out 0.14s infinite' }}
    />
    <circle cx="63" cy="29.5" r="1.2" fill="#8b6b59" />
  </svg>
);

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Silky scroll-linked parallax depth
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.06]);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0px', '64px']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  const scrollToNext = () => {
    const el = document.getElementById('royal-scroll');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-screen-safe flex flex-col items-center justify-between overflow-hidden bg-[#f8e6d4]"
    >
      {/* Sunset lakeside mountain mandap scene with smooth parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 w-full h-full gpu-layer"
      >
        <picture className="block w-full h-full">
          <source type="image/webp" srcSet="/assets/optimized/hero_bg.webp" />
          <img
            src="/assets/extracted/hero_bg.jpg"
            alt="Sunset lakeside mountain mandap with Mahavir (Rahul) and Devika"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-[center_72%]"
          />
        </picture>
      </motion.div>

      {/* Warm atmospheric sky glow for high-contrast couple typography */}
      <div
        className="absolute inset-x-0 top-0 h-[55%] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(255,246,232,0.52) 0%, rgba(255,232,208,0.16) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      {/* Animated warm lantern glows in top corners */}
      <div
        className="absolute top-[11%] left-[1.8%] w-16 h-16 rounded-full pointer-events-none hidden sm:block"
        style={{
          background: 'radial-gradient(circle, rgba(255,214,120,0.65) 0%, transparent 70%)',
          animation: 'lanternPulse 3.4s ease-in-out infinite',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-[11%] right-[1.8%] w-16 h-16 rounded-full pointer-events-none hidden sm:block"
        style={{
          background: 'radial-gradient(circle, rgba(255,214,120,0.65) 0%, transparent 70%)',
          animation: 'lanternPulse 3.8s ease-in-out 0.6s infinite',
        }}
        aria-hidden="true"
      />

      {/* Gracefully animated white doves gliding across the sunset sky */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-[10%] left-[8%]"
          style={{ animation: 'doveGlideLeft 16s ease-in-out infinite' }}
        >
          <DoveSvg className="w-12 sm:w-16 drop-shadow-[0_4px_10px_rgba(160,110,80,0.18)]" />
        </div>
        <div
          className="absolute top-[6%] left-[18%]"
          style={{ animation: 'doveGlideLeft 19s ease-in-out 2.5s infinite' }}
        >
          <DoveSvg className="w-10 sm:w-14 drop-shadow-[0_4px_10px_rgba(160,110,80,0.16)]" />
        </div>
        <div
          className="absolute top-[14%] left-[2%]"
          style={{ animation: 'doveGlideLeft 21s ease-in-out 5.2s infinite' }}
        >
          <DoveSvg className="w-9 sm:w-12 drop-shadow-[0_4px_10px_rgba(160,110,80,0.15)]" />
        </div>

        <div
          className="absolute top-[9%] right-[10%]"
          style={{ animation: 'doveGlideRight 17s ease-in-out 1.2s infinite' }}
        >
          <DoveSvg className="w-11 sm:w-14 drop-shadow-[0_4px_10px_rgba(160,110,80,0.16)]" />
        </div>
        <div
          className="absolute top-[15%] right-[4%]"
          style={{ animation: 'doveGlideRight 20s ease-in-out 4s infinite' }}
        >
          <DoveSvg className="w-10 sm:w-12 drop-shadow-[0_4px_10px_rgba(160,110,80,0.15)]" />
        </div>
      </div>

      {/* Centered Invitation Header floating gracefully into the golden sky after envelope bloom */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 flex flex-col items-center text-center pt-16 sm:pt-20 md:pt-24 px-6 gpu-layer"
      >
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.9 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <GaneshIcon
            className="w-11 h-11 sm:w-13 sm:h-13 mb-2 drop-shadow-[0_2px_6px_rgba(255,245,235,0.8)]"
            color="#8c1d2e"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14, letterSpacing: '0.36em' }}
          animate={
            ready
              ? { opacity: 1, y: 0, letterSpacing: '0.28em' }
              : { opacity: 0, y: 14, letterSpacing: '0.36em' }
          }
          transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] sm:text-xs text-[#7a5043] font-medium mb-3"
        >
          THE WEDDING INVITATION OF
        </motion.p>

        <h1 className="font-serif-luxury text-[#8b2235] leading-[1.06] tracking-[0.01em] drop-shadow-[0_2px_12px_rgba(255,245,232,0.88)]">
          <motion.span
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 1.05, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[clamp(2.5rem,5.8vw,4.4rem)] font-medium"
          >
            {COUPLE_DATA.groomName}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.8, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="block text-xl sm:text-2xl text-[#b6894b] my-1 font-normal"
          >
            &amp;
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 1.05, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[clamp(2.5rem,5.8vw,4.4rem)] font-medium"
          >
            {COUPLE_DATA.brideName}
          </motion.span>
        </h1>
      </motion.div>

      {/* Bottom Scroll Cue + Deckle Torn Paper Transition */}
      <div className="relative z-10 w-full flex flex-col items-center mt-auto">
        <motion.button
          type="button"
          onClick={scrollToNext}
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.9, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 flex flex-col items-center gap-0.5 text-[#5c2c24] hover:text-[#8b2235] transition-colors cursor-pointer bg-[#fff7ed]/60 backdrop-blur-[2px] px-3.5 py-1 rounded-full"
          style={{ animation: 'subtleBounce 2.2s ease-in-out infinite' }}
        >
          <span className="text-[10px] font-semibold tracking-[0.24em]">SCROLL</span>
          <ChevronDown className="w-4 h-4" />
        </motion.button>

        <TornEdgeBottom fill="#fdf5f0" />
      </div>
    </section>
  );
};

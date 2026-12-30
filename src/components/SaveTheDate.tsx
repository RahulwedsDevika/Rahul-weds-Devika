import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { COUPLE_DATA } from '../data/weddingData';
import { GoldDivider, TornEdgeBottom, TornEdgeTop } from './Ornaments';

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(): Countdown {
  const target = new Date(COUPLE_DATA.weddingTargetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Mirrors the reference video reveal exactly:
 * Pulling down (or tapping) the crimson PULL wax seal parts two cream parchment
 * double doors smoothly left & right, revealing the glowing date & live countdown.
 */
export const SaveTheDate: React.FC = () => {
  const [revealed, setRevealed] = useState(false);
  const [pullOffset, setPullOffset] = useState(0);
  const [burst, setBurst] = useState(false);
  const [countdown, setCountdown] = useState<Countdown>(getCountdown);
  const dragStartY = useRef<number | null>(null);

  useEffect(() => {
    if (!revealed) return;
    setCountdown(getCountdown());
    const id = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, [revealed]);

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    setBurst(true);
    setPullOffset(0);
    window.setTimeout(() => setBurst(false), 1800);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (revealed) return;
    dragStartY.current = e.clientY;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore on older mobile browsers that reject capture on touch
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartY.current === null || revealed) return;
    const delta = Math.max(0, Math.min(100, e.clientY - dragStartY.current));
    setPullOffset(delta);
    if (delta >= 60) {
      dragStartY.current = null;
      triggerReveal();
    }
  };

  const handlePointerUp = () => {
    if (dragStartY.current === null || revealed) return;
    if (pullOffset >= 26) {
      triggerReveal();
    } else {
      setPullOffset(0);
    }
    dragStartY.current = null;
  };

  const units = [
    { label: 'DAYS', value: String(countdown.days).padStart(2, '0') },
    { label: 'HOURS', value: String(countdown.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section id="save-the-date" className="relative bg-crimson-paper overflow-hidden">
      <TornEdgeTop fill="#fdf5f0" className="relative z-10 -mt-px" />

      <div className="relative z-10 max-w-3xl mx-auto px-5 py-16 sm:py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-script-gold text-2xl sm:text-3xl text-[#e2b96d] mb-1">
            A Little Surprise
          </p>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl text-white font-normal tracking-[0.02em] mb-3">
            Save The Date
          </h2>
          <GoldDivider className="mb-4" color="#d4ab63" />
          <p className="text-xs sm:text-sm text-[#f7e7e0]/90 max-w-md mx-auto leading-relaxed mb-10">
            Behind this seal lies a date that will begin our forever. Pull down to discover our special day.
          </p>
        </motion.div>

        {/* Interactive Double-Door Reveal Card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-[460px] min-h-[268px] rounded-[24px] overflow-hidden shadow-[0_24px_54px_rgba(32,2,10,0.48)] perspective-1600"
        >
          {/* Revealed Date + Countdown Layer Underneath */}
          <motion.div
            animate={revealed ? { scale: 1, opacity: 1 } : { scale: 0.96, opacity: 0.9 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full min-h-[268px] rounded-[24px] border border-[#e3c694]/50 bg-[#721426]/65 backdrop-blur-[2px] flex flex-col items-center justify-center px-6 py-8"
          >
            <span className="text-2xl mb-2 select-none" aria-hidden="true">
              🎉
            </span>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#f3d49b] mb-2">
              WE&apos;RE GETTING MARRIED
            </p>
            <p className="font-serif-luxury text-4xl sm:text-[42px] text-white font-semibold leading-tight mb-1">
              {COUPLE_DATA.weddingDateDisplay}
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#f9e7dc] mb-6">
              {COUPLE_DATA.weddingTimeDisplay}
            </p>

            {/* 4 Live Countdown Gold Rings */}
            <div className="flex items-center justify-center gap-2 min-[380px]:gap-3 sm:gap-4">
              {units.map((u, idx) => (
                <motion.div
                  key={u.label}
                  initial={false}
                  animate={
                    revealed
                      ? { scale: 1, opacity: 1, y: 0 }
                      : { scale: 0.85, opacity: 0, y: 8 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: revealed ? 0.32 + idx * 0.08 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="w-[56px] h-[56px] min-[380px]:w-[62px] min-[380px]:h-[62px] sm:w-[70px] sm:h-[70px] rounded-full border border-[#e2c289]/75 bg-[#5f0f1f]/35 flex flex-col items-center justify-center"
                >
                  <span className="font-serif-luxury text-lg min-[380px]:text-xl sm:text-2xl font-semibold text-white leading-none tabular-nums">
                    {u.value}
                  </span>
                  <span className="text-[8px] min-[380px]:text-[9px] tracking-[0.12em] sm:tracking-[0.14em] text-[#f2d6a6] mt-1 font-medium">
                    {u.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Golden celebration burst on door reveal */}
            {burst && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center" aria-hidden="true">
                {Array.from({ length: 16 }, (_, idx) => {
                  const angle = (idx / 16) * Math.PI * 2;
                  const dist = 75 + (idx % 3) * 38;
                  return (
                    <motion.span
                      key={idx}
                      initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                      animate={{
                        x: Math.cos(angle) * dist,
                        y: Math.sin(angle) * dist,
                        scale: [0.4, 1.2, 0],
                        opacity: [1, 1, 0],
                      }}
                      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute w-2 h-2 rounded-full bg-[#f6d58e]"
                    />
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Left Parchment Door (parts smoothly left!) */}
          <motion.div
            animate={
              revealed
                ? { x: '-104%', rotateY: -18, opacity: 0.92 }
                : { x: '0%', rotateY: 0, opacity: 1 }
            }
            transition={{ duration: 0.95, ease: [0.645, 0.045, 0.355, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-parchment p-2.5 pr-0 rounded-l-[24px] origin-left border-r border-[#c99b49]/35 pointer-events-none gpu-layer"
            style={{ boxShadow: revealed ? '12px 0 28px rgba(45,6,16,0.28)' : undefined }}
            aria-hidden="true"
          >
            <div className="w-full h-full rounded-l-[17px] border border-r-0 border-[#c99b49]/75" />
          </motion.div>

          {/* Right Parchment Door (parts smoothly right!) */}
          <motion.div
            animate={
              revealed
                ? { x: '104%', rotateY: 18, opacity: 0.92 }
                : { x: '0%', rotateY: 0, opacity: 1 }
            }
            transition={{ duration: 0.95, ease: [0.645, 0.045, 0.355, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-parchment p-2.5 pl-0 rounded-r-[24px] origin-right border-l border-[#c99b49]/35 pointer-events-none gpu-layer"
            style={{ boxShadow: revealed ? '-12px 0 28px rgba(45,6,16,0.28)' : undefined }}
            aria-hidden="true"
          >
            <div className="w-full h-full rounded-r-[17px] border border-l-0 border-[#c99b49]/75" />
          </motion.div>

          {/* Center Vertical Gold Thread + Interactive PULL Wax Seal + Prompt */}
          <motion.div
            animate={
              revealed
                ? { opacity: 0, scale: 0.85, y: 24 }
                : { opacity: 1, scale: 1, y: pullOffset * 0.4 }
            }
            transition={
              revealed
                ? { duration: 0.45, ease: [0.4, 0, 0.2, 1] }
                : { type: 'spring', stiffness: 320, damping: 24 }
            }
            className={`absolute inset-0 flex flex-col items-center justify-center z-20 ${
              revealed ? 'pointer-events-none' : ''
            }`}
          >
            {/* Vertical hanging gold thread */}
            <div
              className="w-px bg-gradient-to-b from-[#c99b49] to-[#a97828]"
              style={{ height: `${52 + pullOffset * 0.35}px` }}
              aria-hidden="true"
            />

            {/* Circular Crimson & Gold PULL Seal */}
            <button
              type="button"
              onClick={triggerReveal}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label="Pull down or tap to reveal the wedding date"
              className="relative w-[86px] h-[86px] rounded-full bg-gradient-to-b from-[#8b1426] via-[#6e0d1d] to-[#4e0713] border-[4px] border-[#d3a756] shadow-[0_10px_24px_rgba(78,12,24,0.4),inset_0_2px_6px_rgba(255,215,140,0.3)] flex flex-col items-center justify-center text-[#f7dca2] cursor-grab active:cursor-grabbing touch-none transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8b1426]"
              style={{ animation: 'sealGlow 2.6s ease-in-out infinite' }}
            >
              <span className="text-[11px] leading-none mb-0.5 text-[#ebd093]" aria-hidden="true">
                ❀
              </span>
              <span className="font-serif-luxury text-lg tracking-[0.14em] font-semibold">
                PULL
              </span>
              <span className="text-[9px] leading-none mt-0.5 text-[#ebd093]" aria-hidden="true">
                ❦
              </span>
            </button>

            <div className="flex items-center gap-1 mt-3 mb-2 opacity-65" aria-hidden="true">
              {[10, 14, 14, 10].map((h, i) => (
                <span key={i} className="w-px bg-[#b8893a]" style={{ height: `${h}px` }} />
              ))}
            </div>

            <button
              type="button"
              onClick={triggerReveal}
              className="text-[11px] font-semibold tracking-[0.24em] text-[#b4832c] hover:text-[#7a1e2e] transition-colors cursor-pointer"
            >
              PULL DOWN TO REVEAL
              <span className="block text-sm mt-0.5" style={{ animation: 'subtleBounce 1.8s ease-in-out infinite' }}>
                ↓
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      <TornEdgeBottom fill="#fdf5f0" className="relative z-10 -mb-px" />
    </section>
  );
};

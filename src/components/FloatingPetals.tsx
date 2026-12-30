import React, { useEffect, useMemo, useState } from 'react';

interface FloatingPetalsProps {
  count?: number;
}

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({ count = 16 }) => {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  const activeCount = isMobile ? Math.min(count, 9) : count;

  const petals = useMemo(() => {
    return Array.from({ length: activeCount }, (_, i) => {
      const left = ((i * 37 + 11) % 98) + 1;
      const delay = ((i * 1.9) % 14).toFixed(1);
      const duration = (11 + ((i * 2.7) % 10)).toFixed(1);
      const size = 8 + (i % 5) * 2.2;
      const drift = (i % 2 === 0 ? 1 : -1) * (30 + (i % 4) * 18);
      const hue = i % 3 === 0 ? '#e85b74' : i % 3 === 1 ? '#f27c8f' : '#d63e58';
      return { id: i, left, delay, duration, size, drift, hue };
    });
  }, [activeCount]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            top: '-24px',
            width: `${p.size}px`,
            height: `${p.size * 0.72}px`,
            background: `radial-gradient(circle at 35% 35%, #ffc7d0 0%, ${p.hue} 65%, #a11d34 100%)`,
            borderRadius: '60% 40% 60% 40%',
            opacity: 0.78,
            filter: isMobile ? undefined : 'drop-shadow(0 2px 3px rgba(130, 20, 40, 0.16))',
            animation: `petalFall ${p.duration}s linear ${p.delay}s infinite`,
            ['--drift-x' as string]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
};

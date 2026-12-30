import React, { useMemo } from 'react';

interface FloatingPetalsProps {
  count?: number;
}

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({ count = 16 }) => {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const left = ((i * 37 + 11) % 98) + 1;
      const delay = ((i * 1.9) % 14).toFixed(1);
      const duration = (11 + ((i * 2.7) % 10)).toFixed(1);
      const size = 8 + (i % 5) * 2.2;
      const drift = (i % 2 === 0 ? 1 : -1) * (30 + (i % 4) * 18);
      const hue = i % 3 === 0 ? '#e85b74' : i % 3 === 1 ? '#f27c8f' : '#d63e58';
      return { id: i, left, delay, duration, size, drift, hue };
    });
  }, [count]);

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
            filter: 'drop-shadow(0 2px 3px rgba(130, 20, 40, 0.16))',
            animation: `petalFall ${p.duration}s linear ${p.delay}s infinite`,
            ['--drift-x' as string]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
};

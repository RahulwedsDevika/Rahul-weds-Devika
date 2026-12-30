import React from 'react';

export const GaneshIcon: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-12 h-12',
  color = '#8a1f2d',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Lord Ganesha emblem"
  >
    {/* Crown / Mukut */}
    <path
      d="M52 24C52 16 68 16 68 24M55 17C58 11 62 11 65 17M60 11V8"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M46 31C51 25 69 25 74 31"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Tilak */}
    <path d="M60 32V42" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
    {/* Graceful Om-shaped trunk & head */}
    <path
      d="M48 39C38 41 33 50 35 60C37 68 44 71 50 67C54 64 56 59 56 53"
      stroke={color}
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    <path
      d="M72 39C82 41 87 50 85 60C83 68 76 71 70 67"
      stroke={color}
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    {/* Trunk curving gracefully */}
    <path
      d="M58 43C65 44 69 51 66 59C63 66 55 70 55 78C55 85 61 90 69 89C75 88 78 82 74 78"
      stroke={color}
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    {/* Eyes */}
    <path d="M47 47C49 45.5 52 45.5 54 47" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    <path d="M66 47C68 45.5 71 45.5 73 47" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    {/* Body / Seated swirl */}
    <path
      d="M43 74C34 80 34 94 46 100C56 105 70 104 79 97C87 90 85 77 77 72"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Flourish base */}
    <path
      d="M42 106C50 112 70 112 78 106"
      stroke={color}
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <circle cx="80" cy="48" r="2.2" fill={color} />
    <circle cx="40" cy="48" r="2.2" fill={color} />
  </svg>
);

export const TornEdgeTop: React.FC<{ fill?: string; className?: string }> = ({
  fill = '#fdf5f0',
  className = '',
}) => (
  <svg
    viewBox="0 0 1440 48"
    preserveAspectRatio="none"
    className={`w-full h-7 sm:h-10 md:h-12 block pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M0,0 L1440,0 L1440,18 L1426,24 L1412,14 L1398,29 L1382,19 L1366,34 L1352,21 L1338,31 L1320,16 L1304,28 L1288,18 L1272,33 L1254,19 L1238,27 L1220,14 L1204,31 L1186,20 L1170,35 L1154,22 L1138,30 L1120,16 L1104,29 L1088,17 L1072,32 L1056,19 L1038,28 L1022,14 L1004,30 L988,18 L970,34 L952,20 L936,31 L918,16 L902,29 L884,18 L866,33 L850,19 L832,27 L816,15 L798,31 L782,19 L764,34 L748,21 L730,29 L714,15 L696,28 L680,17 L662,32 L646,19 L628,27 L612,14 L594,30 L578,18 L560,34 L542,20 L526,31 L508,16 L492,29 L474,18 L456,33 L440,19 L422,28 L406,15 L388,31 L372,19 L354,34 L338,21 L320,29 L304,16 L286,29 L270,18 L252,32 L236,19 L218,28 L202,15 L184,30 L168,18 L150,34 L132,20 L116,31 L98,16 L82,29 L64,18 L46,32 L30,19 L14,27 L0,16 Z"
      fill={fill}
    />
  </svg>
);

export const TornEdgeBottom: React.FC<{ fill?: string; className?: string }> = ({
  fill = '#fdf5f0',
  className = '',
}) => (
  <svg
    viewBox="0 0 1440 48"
    preserveAspectRatio="none"
    className={`w-full h-7 sm:h-10 md:h-12 block pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M0,48 L1440,48 L1440,30 L1424,18 L1408,33 L1392,20 L1376,31 L1358,15 L1342,29 L1326,18 L1310,33 L1292,20 L1276,28 L1260,14 L1242,30 L1226,19 L1208,34 L1190,21 L1174,29 L1156,16 L1140,28 L1122,17 L1104,32 L1088,19 L1070,27 L1054,15 L1036,31 L1020,19 L1002,34 L986,20 L968,30 L952,16 L934,29 L918,18 L900,33 L884,19 L866,28 L850,15 L832,30 L816,18 L798,34 L780,20 L764,31 L746,16 L730,29 L712,18 L694,32 L678,19 L660,27 L644,14 L626,30 L610,18 L592,34 L574,20 L558,31 L540,16 L524,29 L506,18 L488,33 L472,19 L454,28 L438,15 L420,31 L404,19 L386,34 L370,21 L352,29 L336,16 L318,28 L302,17 L284,32 L268,19 L250,27 L234,15 L216,30 L200,18 L182,34 L164,20 L148,31 L130,16 L114,29 L96,18 L78,33 L62,19 L44,28 L28,15 L12,29 L0,20 Z"
      fill={fill}
    />
  </svg>
);

export const GoldDivider: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#b8893a',
}) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span
      className="h-px w-12 sm:w-20"
      style={{ background: `linear-gradient(to right, transparent, ${color})` }}
    />
    <span className="text-xs leading-none" style={{ color }}>
      ✦
    </span>
    <span
      className="h-px w-12 sm:w-20"
      style={{ background: `linear-gradient(to left, transparent, ${color})` }}
    />
  </div>
);

export const FloralEmblemDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#c59a56]/70" />
    <svg width="46" height="14" viewBox="0 0 46 14" fill="none">
      <path
        d="M2 7c3-4 7-4 10 0M44 7c-3-4-7-4-10 0M17 7c2-3 4-4 6-4s4 1 6 4c-2 3-4 4-6 4s-4-1-6-4z"
        stroke="#8f2432"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="23" cy="7" r="2" fill="#8f2432" />
      <circle cx="11" cy="7" r="1.2" fill="#b8893a" />
      <circle cx="35" cy="7" r="1.2" fill="#b8893a" />
    </svg>
    <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#c59a56]/70" />
  </div>
);

export const SubtleLotusIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <ellipse
        key={angle}
        cx="20"
        cy="11"
        rx="3.2"
        ry="7"
        stroke="#c9858d"
        strokeWidth="0.9"
        fill="#fdf1ef"
        transform={`rotate(${angle} 20 20)`}
      />
    ))}
    <circle cx="20" cy="20" r="3" fill="#c9858d" />
  </svg>
);

export const TinyBookFlourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
    <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#cfa96a]/65" />
    <svg width="16" height="12" viewBox="0 0 16 12" fill="#c49547">
      <path d="M8 1C6 4 3 4 1 6c2 2 5 2 7 5 2-3 5-3 7-5-2-2-5-2-7-5z" opacity="0.85" />
    </svg>
    <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#cfa96a]/65" />
  </div>
);

import React from 'react';

// Reusable illustrated Bengal Tiger silhouette with crisp ink stripes & glowing eyes
const ComicTiger: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: 'resting' | 'alert' | 'leaping' | 'walking' | 'watching' | 'calm';
  flip?: boolean;
}> = ({ x, y, scale = 1, pose = 'resting', flip = false }) => {
  const transform = `translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`;

  if (pose === 'resting' || pose === 'calm') {
    return (
      <g transform={transform}>
        {/* Shadow */}
        <ellipse cx="0" cy="44" rx="112" ry="18" fill="rgba(0,0,0,0.42)" />
        {/* Tail */}
        <path
          d="M-92,24 Q-136,16 -126,-10 Q-122,-22 -106,-18"
          fill="none"
          stroke="#141414"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M-92,24 Q-136,16 -126,-10 Q-122,-22 -106,-18"
          fill="none"
          stroke="#e87f24"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Body */}
        <path
          d="M-96,36 C-102,-24 -40,-42 22,-32 C70,-26 88,8 82,36 Z"
          fill="#e87f24"
          stroke="#141414"
          strokeWidth="4.5"
        />
        {/* Cream belly */}
        <path d="M-64,34 C-38,14 24,14 58,34 Z" fill="#f5e3c6" />
        {/* Stripes */}
        {[-68, -42, -16, 12, 38].map((sx, i) => (
          <path
            key={i}
            d={`M${sx},-26 Q${sx - 6},-4 ${sx + 4},18`}
            fill="none"
            stroke="#161210"
            strokeWidth={i % 2 === 0 ? 7 : 5}
            strokeLinecap="round"
          />
        ))}
        {/* Front Paws */}
        <rect x="44" y="24" width="66" height="18" rx="9" fill="#f09c3e" stroke="#141414" strokeWidth="4" />
        <rect x="28" y="30" width="58" height="16" rx="8" fill="#f5e3c6" stroke="#141414" strokeWidth="3.5" />
        {/* Head */}
        <g transform="translate(64,-28)">
          <circle cx="-18" cy="-28" r="10" fill="#181210" stroke="#141414" strokeWidth="3" />
          <circle cx="18" cy="-28" r="10" fill="#181210" stroke="#141414" strokeWidth="3" />
          <circle cx="-18" cy="-28" r="4" fill="#f4ead8" />
          <circle cx="18" cy="-28" r="4" fill="#f4ead8" />
          <ellipse cx="0" cy="0" rx="34" ry="30" fill="#e87f24" stroke="#141414" strokeWidth="4.5" />
          {/* White cheek ruffs */}
          <ellipse cx="-22" cy="10" rx="14" ry="12" fill="#f5e6cb" />
          <ellipse cx="22" cy="10" rx="14" ry="12" fill="#f5e6cb" />
          {/* Forehead stripes */}
          <path d="M-12,-22 L-4,-10 L4,-22 L10,-10" fill="none" stroke="#161210" strokeWidth="4" strokeLinecap="round" />
          {/* Eyes */}
          <ellipse cx="-12" cy="-3" rx="5.5" ry={pose === 'calm' ? 2.5 : 4.5} fill="#ffcf33" stroke="#141414" strokeWidth="2" />
          <ellipse cx="12" cy="-3" rx="5.5" ry={pose === 'calm' ? 2.5 : 4.5} fill="#ffcf33" stroke="#141414" strokeWidth="2" />
          <circle cx="-11" cy="-3" r="2" fill="#141414" />
          <circle cx="13" cy="-3" r="2" fill="#141414" />
          {/* Muzzle */}
          <ellipse cx="0" cy="12" rx="13" ry="10" fill="#f7ebd6" stroke="#141414" strokeWidth="2.5" />
          <polygon points="-5,6 5,6 0,13" fill="#2a1615" />
        </g>
      </g>
    );
  }

  if (pose === 'leaping') {
    return (
      <g transform={`${transform} rotate(-14)`}>
        {/* Flowing tail */}
        <path
          d="M-85,2 Q-145,-12 -156,-42"
          fill="none"
          stroke="#141414"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M-85,2 Q-145,-12 -156,-42"
          fill="none"
          stroke="#e87f24"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Hind legs pushed back */}
        <path d="M-72,18 L-132,48 L-118,58 L-56,30 Z" fill="#d9721a" stroke="#141414" strokeWidth="4" />
        {/* Muscular stretched body */}
        <path
          d="M-92,14 C-56,-34 30,-32 82,-10 C96,0 92,26 56,28 C12,30 -44,34 -92,14 Z"
          fill="#f08926"
          stroke="#141414"
          strokeWidth="4.5"
        />
        {/* Stripes */}
        {[-52, -24, 4, 30, 54].map((sx, i) => (
          <path
            key={i}
            d={`M${sx},-22 Q${sx + 8},0 ${sx - 6},22`}
            fill="none"
            stroke="#141414"
            strokeWidth="7"
            strokeLinecap="round"
          />
        ))}
        {/* Reaching Front legs */}
        <path d="M62,14 L126,34 L120,48 L48,26 Z" fill="#f5a042" stroke="#141414" strokeWidth="4" />
        <path d="M72,-4 L138,-6 L138,10 L68,14 Z" fill="#e87f24" stroke="#141414" strokeWidth="4" />
        {/* Fierce Head */}
        <g transform="translate(88,-18)">
          <circle cx="-12" cy="-24" r="9" fill="#181210" stroke="#141414" strokeWidth="2.5" />
          <ellipse cx="0" cy="0" rx="30" ry="25" fill="#f08926" stroke="#141414" strokeWidth="4.5" />
          <path d="M10,8 L30,4 L26,20 L8,18 Z" fill="#f7ebd6" stroke="#141414" strokeWidth="2.5" />
          <ellipse cx="11" cy="-6" rx="5.5" ry="4" fill="#ffe14a" stroke="#141414" strokeWidth="2" />
          <path d="M-12,-18 L-2,-6 M-2,-20 L6,-8" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
    );
  }

  // Walking / Alert / Watching
  return (
    <g transform={transform}>
      <ellipse cx="0" cy="64" rx="88" ry="13" fill="rgba(0,0,0,0.4)" />
      {/* Tail */}
      <path d="M-82,-4 Q-128,-22 -132,-52" fill="none" stroke="#141414" strokeWidth="14" strokeLinecap="round" />
      <path d="M-82,-4 Q-128,-22 -132,-52" fill="none" stroke="#e87f24" strokeWidth="8.5" strokeLinecap="round" />
      {/* Far legs */}
      <rect x="-66" y="10" width="22" height="52" rx="9" fill="#c76114" stroke="#141414" strokeWidth="4" />
      <rect x="44" y="10" width="22" height="52" rx="9" fill="#c76114" stroke="#141414" strokeWidth="4" />
      {/* Torso */}
      <path
        d="M-86,12 C-88,-32 -16,-38 56,-28 C82,-24 88,16 64,24 C20,30 -44,32 -86,12 Z"
        fill="#ee8624"
        stroke="#141414"
        strokeWidth="4.5"
      />
      {/* Belly */}
      <path d="M-48,22 Q10,32 54,22 L48,14 Q10,20 -44,14 Z" fill="#f5e6cb" />
      {/* Stripes */}
      {[-56, -32, -8, 16, 40].map((sx, i) => (
        <path key={i} d={`M${sx},-26 Q${sx - 5},-4 ${sx + 4},18`} fill="none" stroke="#141414" strokeWidth="6.5" strokeLinecap="round" />
      ))}
      {/* Near legs */}
      <rect x="-50" y="12" width="24" height="54" rx="10" fill="#f09c3e" stroke="#141414" strokeWidth="4" />
      <rect x="26" y="12" width="24" height="54" rx="10" fill="#f09c3e" stroke="#141414" strokeWidth="4" />
      {/* Head */}
      <g transform={`translate(78, ${pose === 'alert' ? -24 : -18})`}>
        <circle cx="-12" cy="-24" r="9" fill="#181210" stroke="#141414" strokeWidth="2.5" />
        <circle cx="14" cy="-24" r="9" fill="#181210" stroke="#141414" strokeWidth="2.5" />
        <ellipse cx="0" cy="0" rx="30" ry="26" fill="#ee8624" stroke="#141414" strokeWidth="4.5" />
        <ellipse cx="18" cy="8" rx="13" ry="11" fill="#f7ebd6" stroke="#141414" strokeWidth="2.5" />
        <ellipse cx="9" cy="-5" rx="5.5" ry={pose === 'alert' ? 5.5 : 4} fill="#ffcf33" stroke="#141414" strokeWidth="2" />
        <circle cx="11" cy="-5" r="2.2" fill="#141414" />
        <polygon points="24,2 32,2 28,9" fill="#221210" />
        <path d="M-12,-18 L-2,-6 M0,-20 L8,-8" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
  );
};

export const ComicArtwork: React.FC<{ pageId: string }> = ({ pageId }) => {
  switch (pageId) {
    case 'intro-1':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#091529" />
              <stop offset="55%" stopColor="#173252" />
              <stop offset="100%" stopColor="#264b5c" />
            </linearGradient>
            <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffce0" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#bfe0ff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#bfe0ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="430" fill="url(#sky1)" />
          {/* Stars */}
          {[[70, 50], [160, 90], [290, 42], [440, 74], [690, 55], [730, 125], [220, 140], [520, 38]].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 2.5 : 1.7} fill="#fff9c4" />
          ))}
          {/* Full moon */}
          <circle cx="620" cy="95" r="115" fill="url(#moonGlow)" />
          <circle cx="620" cy="95" r="46" fill="#fffbe6" stroke="#141414" strokeWidth="3" />
          {/* Distant trees */}
          <path d="M0,250 Q80,180 180,235 Q280,170 400,220 Q530,170 660,230 Q740,190 800,240 L800,430 L0,430 Z" fill="#132c24" stroke="#141414" strokeWidth="3" />
          {/* Zoo Iron Fence far background */}
          <g stroke="#0e171f" strokeWidth="4" opacity="0.8">
            <line x1="0" y1="245" x2="800" y2="245" />
            <line x1="0" y1="280" x2="800" y2="280" />
            {Array.from({ length: 24 }).map((_, i) => (
              <line key={i} x1={i * 35} y1="215" x2={i * 35} y2="330" />
            ))}
          </g>
          {/* Lush grass ground */}
          <path d="M0,315 Q260,290 520,315 Q680,328 800,305 L800,430 L0,430 Z" fill="#1d4026" stroke="#141414" strokeWidth="4" />
          {/* Natural rock ledge */}
          <path d="M190,340 L250,275 L480,270 L555,340 L520,395 L210,395 Z" fill="#595043" stroke="#141414" strokeWidth="5" />
          <path d="M250,275 L480,270 L455,295 L280,298 Z" fill="#7a6d59" />
          {/* Resting Raja */}
          <ComicTiger x={375} y={248} scale={1.15} pose="resting" />
          {/* Fireflies */}
          {[[130, 290], [210, 240], [560, 250], [660, 295], [470, 195]].map(([fx, fy], i) => (
            <circle key={i} cx={fx} cy={fy} r={4.5} fill="#d8ff54" opacity="0.85">
              <animate attributeName="opacity" values="0.2;1;0.2" dur={`${2 + i * 0.4}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </svg>
      );

    case 'intro-2':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="sky2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#141026" />
              <stop offset="100%" stopColor="#2c1d2e" />
            </linearGradient>
            <linearGradient id="beam2" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#sky2)" />
          {/* Flickering security floodlight beam */}
          <polygon points="105,65 560,360 320,420 70,120" fill="url(#beam2)">
            <animate attributeName="opacity" values="0.9;0.35;0.95;0.2;0.85" dur="2.2s" repeatCount="indefinite" />
          </polygon>
          <circle cx="95" cy="70" r="22" fill="#fde047" stroke="#141414" strokeWidth="4" />
          {/* Bent broken fence */}
          <g stroke="#141414" strokeWidth="6" fill="none">
            <path d="M360,110 L360,360" />
            <path d="M410,120 L425,360" />
            <path d="M470,115 L520,255 L495,365" stroke="#475569" strokeWidth="8" />
            <path d="M540,120 L540,360" />
            <path d="M600,120 L600,360" />
            <line x1="250" y1="180" x2="720" y2="180" />
            <line x1="250" y1="265" x2="720" y2="265" />
          </g>
          {/* Falling heavy tree branch smashing latch */}
          <path d="M290,45 Q390,150 495,215" stroke="#4a3322" strokeWidth="28" strokeLinecap="round" />
          <path d="M290,45 Q390,150 495,215" stroke="#141414" strokeWidth="4" fill="none" />
          {/* Spark burst */}
          <polygon points="495,180 508,210 542,205 516,228 532,258 500,240 475,262 482,230 452,216 485,208" fill="#ffe14a" stroke="#141414" strokeWidth="3" />
          {/* Ground */}
          <path d="M0,335 L800,320 L800,430 L0,430 Z" fill="#1b2d22" stroke="#141414" strokeWidth="4" />
          {/* Alert Tiger */}
          <ComicTiger x={235} y={295} scale={1.08} pose="alert" />
        </svg>
      );

    case 'intro-3':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f1f3d" />
              <stop offset="100%" stopColor="#26435e" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#sky3)" />
          {/* Speed lines */}
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={i}
              x1={40 + i * 28}
              y1={50 + (i % 5) * 65}
              x2={260 + i * 32}
              y2={20 + (i % 5) * 65}
              stroke="#c6f028"
              strokeWidth={i % 3 === 0 ? 4 : 2}
              opacity="0.4"
            />
          ))}
          {/* Moon */}
          <circle cx="140" cy="95" r="52" fill="#e8f4ff" opacity="0.9" />
          {/* Chennai Zoo Arched Gate silhouette */}
          <g transform="translate(80, 145)">
            <rect x="0" y="70" width="28" height="170" fill="#2c2620" stroke="#141414" strokeWidth="4" />
            <rect x="190" y="70" width="28" height="170" fill="#2c2620" stroke="#141414" strokeWidth="4" />
            <path d="M-10,75 Q110,-10 228,75 L228,105 L-10,105 Z" fill="#3a3026" stroke="#141414" strokeWidth="4" />
            <text x="109" y="83" textAnchor="middle" fill="#f5d07a" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="20">
              CHENNAI ZOO
            </text>
          </g>
          {/* Open gap in fence + foliage */}
          <path d="M0,330 Q260,300 540,335 Q700,348 800,320 L800,430 L0,430 Z" fill="#183624" stroke="#141414" strokeWidth="4" />
          {/* Leaping Raja */}
          <ComicTiger x={465} y={230} scale={1.32} pose="leaping" />
        </svg>
      );

    case 'intro-4':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="sky4" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#081421" />
              <stop offset="60%" stopColor="#143330" />
              <stop offset="100%" stopColor="#214d3d" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#sky4)" />
          {/* Misty layers */}
          <ellipse cx="400" cy="300" rx="440" ry="70" fill="#b7f0da" opacity="0.14" />
          {/* Watchtower Silhouette far right */}
          <g transform="translate(595, 115)" opacity="0.88">
            <line x1="20" y1="190" x2="35" y2="55" stroke="#101815" strokeWidth="9" />
            <line x1="90" y1="190" x2="75" y2="55" stroke="#101815" strokeWidth="9" />
            <rect x="20" y="30" width="70" height="35" fill="#12211d" stroke="#141414" strokeWidth="3" />
            <polygon points="10,32 55,-2 100,32" fill="#0d1714" />
            <circle cx="55" cy="-8" r="7" fill="#c6f028">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" />
            </circle>
          </g>
          {/* Tall forest trunks */}
          {[40, 145, 290, 480, 715].map((tx, i) => (
            <rect key={i} x={tx} y="0" width={i % 2 === 0 ? 44 : 28} height="340" fill="#11221c" stroke="#0c1512" strokeWidth="3" />
          ))}
          {/* Forest floor & dirt trail */}
          <path d="M0,305 L800,305 L800,430 L0,430 Z" fill="#1c3b28" stroke="#141414" strokeWidth="4" />
          <path d="M210,430 Q350,340 460,305 L540,305 Q460,360 390,430 Z" fill="#6b563c" stroke="#141414" strokeWidth="3" />
          {/* Walking Tiger */}
          <ComicTiger x={330} y={295} scale={1.15} pose="walking" />
          {/* Glowing Fireflies */}
          {[[120, 210], [230, 180], [420, 225], [530, 175], [680, 250], [360, 140]].map(([fx, fy], i) => (
            <circle key={i} cx={fx} cy={fy} r={5} fill="#c6f028">
              <animate attributeName="opacity" values="0.25;1;0.25" dur={`${1.6 + i * 0.35}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </svg>
      );

    case 'intro-5':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="sky5" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b1533" />
              <stop offset="55%" stopColor="#4c2c4d" />
              <stop offset="100%" stopColor="#b85b46" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#sky5)" />
          {/* City buildings / Residential skyline */}
          {[
            [430, 120, 75, 190],
            [515, 90, 90, 220],
            [620, 145, 70, 165],
            [700, 110, 95, 200],
          ].map(([bx, by, bw, bh], i) => (
            <g key={i}>
              <rect x={bx} y={by} width={bw} height={bh} fill="#222336" stroke="#141414" strokeWidth="4" />
              {[0, 1, 2, 3].map((r) => (
                <rect key={r} x={bx + 14} y={by + 20 + r * 36} width="18" height="18" fill={r % 2 === 0 ? '#fde047' : '#fb923c'} />
              ))}
              {[0, 1, 2].map((r) => (
                <rect key={r} x={bx + bw - 32} y={by + 36 + r * 36} width="18" height="18" fill="#fef08a" />
              ))}
            </g>
          ))}
          {/* Busy asphalt road */}
          <polygon points="330,305 800,305 800,430 190,430" fill="#252930" stroke="#141414" strokeWidth="4" />
          <line x1="280" y1="430" x2="540" y2="305" stroke="#facc15" strokeWidth="5" strokeDasharray="24 18" />
          {/* Cars with blazing headlights */}
          <polygon points="480,350 320,390 340,425 510,365" fill="#fef08a" opacity="0.32" />
          <rect x="475" y="330" width="90" height="36" rx="8" fill="#ef4444" stroke="#141414" strokeWidth="3.5" />
          <circle cx="480" cy="350" r="8" fill="#fff9c4" />
          {/* Warning sign triangle */}
          <g transform="translate(360,260)">
            <polygon points="22,0 44,38 0,38" fill="#ef4444" stroke="#141414" strokeWidth="3" />
            <text x="22" y="31" textAnchor="middle" fill="#fff" fontWeight="900" fontSize="22">!</text>
          </g>
          {/* Forest shoulder foreground */}
          <path d="M0,295 Q160,285 260,340 L215,430 L0,430 Z" fill="#152b1f" stroke="#141414" strokeWidth="4" />
          <ComicTiger x={135} y={290} scale={1.1} pose="alert" />
        </svg>
      );

    case 'intro-6':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="sky6" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#081b15" />
              <stop offset="60%" stopColor="#123027" />
              <stop offset="100%" stopColor="#1d3c34" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#sky6)" />
          {/* Tactical grid glow behind crew */}
          <circle cx="400" cy="210" r="220" fill="#c6f028" opacity="0.08" />
          {/* Sanctuary trailer right side */}
          <g transform="translate(465, 165)">
            <rect x="0" y="0" width="275" height="125" rx="8" fill="#d9e4dd" stroke="#141414" strokeWidth="5" />
            <rect x="0" y="72" width="275" height="22" fill="#22c55e" stroke="#141414" strokeWidth="3" />
            <text x="137" y="48" textAnchor="middle" fill="#123121" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="24">
              SANCTUARY
            </text>
            <circle cx="62" cy="128" r="26" fill="#1f2937" stroke="#141414" strokeWidth="4" />
            <circle cx="212" cy="128" r="26" fill="#1f2937" stroke="#141414" strokeWidth="4" />
          </g>
          {/* Ground */}
          <rect x="0" y="295" width="800" height="135" fill="#162e23" stroke="#141414" strokeWidth="4" />
          {/* Lead Ranger Ananya with glowing lime tactical tablet */}
          <g transform="translate(260, 120)">
            {/* Hair & head */}
            <circle cx="0" cy="18" r="36" fill="#1b1414" stroke="#141414" strokeWidth="4" />
            <circle cx="2" cy="22" r="28" fill="#c98e63" stroke="#141414" strokeWidth="3.5" />
            {/* Ranger hat */}
            <path d="M-34,4 Q0,-26 36,4 Z" fill="#4f633c" stroke="#141414" strokeWidth="4" />
            {/* Eyes & confident smile */}
            <circle cx="-7" cy="20" r="3" fill="#141414" />
            <circle cx="12" cy="20" r="3" fill="#141414" />
            <path d="M-5,33 Q3,39 11,33" fill="none" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" />
            {/* Headset mic */}
            <path d="M-24,18 L-10,34" stroke="#c6f028" strokeWidth="3" />
            {/* Uniform torso */}
            <path d="M-48,180 L-36,56 L40,56 L52,180 Z" fill="#5e7246" stroke="#141414" strokeWidth="4.5" />
            {/* Glowing Lime Tactical Tablet */}
            <rect x="26" y="88" width="96" height="64" rx="7" fill="#0f2318" stroke="#c6f028" strokeWidth="4" />
            <circle cx="74" cy="120" r="18" fill="none" stroke="#c6f028" strokeWidth="2.5" />
            <circle cx="74" cy="120" r="5" fill="#4ade80" />
          </g>
          {/* Floating neon icons representing Sound + Cooling */}
          <g transform="translate(95, 110)">
            <circle cx="0" cy="0" r="30" fill="#112a1d" stroke="#4ade80" strokeWidth="4" />
            <text x="0" y="9" textAnchor="middle" fill="#c6f028" fontSize="26">)))</text>
          </g>
          <g transform="translate(95, 195)">
            <circle cx="0" cy="0" r="30" fill="#102533" stroke="#38bdf8" strokeWidth="4" />
            <text x="0" y="9" textAnchor="middle" fill="#7dd3fc" fontSize="24">❄</text>
          </g>
        </svg>
      );

    case 'win-1':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="wsky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1c2c4c" />
              <stop offset="55%" stopColor="#72556b" />
              <stop offset="100%" stopColor="#f5b87a" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#wsky1)" />
          {/* Rising golden dawn sun */}
          <circle cx="620" cy="240" r="68" fill="#ffe58f" opacity="0.88" />
          {/* Ground & glowing green cool trail */}
          <rect x="0" y="290" width="800" height="140" fill="#1f422b" stroke="#141414" strokeWidth="4" />
          <polygon points="80,430 480,310 610,320 350,430" fill="#4ade80" opacity="0.32" />
          {/* Sanctuary trailer glowing welcome */}
          <g transform="translate(470, 175)">
            <rect x="0" y="0" width="260" height="120" rx="8" fill="#e6f2e8" stroke="#141414" strokeWidth="5" />
            <rect x="0" y="68" width="260" height="22" fill="#4ade80" stroke="#141414" strokeWidth="3" />
            <polygon points="-75,135 0,90 0,120 -65,148" fill="#64748b" stroke="#141414" strokeWidth="3.5" />
            <text x="130" y="45" textAnchor="middle" fill="#0f3d21" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="22">
              SAFE TRAILER
            </text>
          </g>
          {/* Cool mist puffs */}
          {[[260, 325], [340, 315], [415, 305]].map(([mx, my], i) => (
            <ellipse key={i} cx={mx} cy={my} rx="44" ry="18" fill="#bae6fd" opacity="0.55" />
          ))}
          <ComicTiger x={240} y={288} scale={1.15} pose="walking" />
        </svg>
      );

    case 'win-2':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="wsky2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#354f6b" />
              <stop offset="100%" stopColor="#f7cc8d" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#wsky2)" />
          <rect x="0" y="300" width="800" height="130" fill="#274e31" stroke="#141414" strokeWidth="4" />
          {/* Closed Safe Sanctuary Trailer */}
          <rect x="260" y="135" width="380" height="165" rx="10" fill="#e8f3ea" stroke="#141414" strokeWidth="5" />
          <rect x="260" y="232" width="380" height="28" fill="#22c55e" stroke="#141414" strokeWidth="3" />
          <text x="450" y="198" textAnchor="middle" fill="#103820" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="34">
            SECURED · SAFE
          </text>
          {/* Two smiling rangers */}
          {[145, 700].map((rx, i) => (
            <g key={i} transform={`translate(${rx}, 205)`}>
              <circle cx="0" cy="0" r="24" fill="#c98e63" stroke="#141414" strokeWidth="3.5" />
              <path d="M-26,-6 Q0,-30 26,-6 Z" fill="#52683d" stroke="#141414" strokeWidth="3.5" />
              <rect x="-24" y="26" width="48" height="86" rx="10" fill="#5e7548" stroke="#141414" strokeWidth="4" />
            </g>
          ))}
        </svg>
      );

    case 'win-3':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="wsky3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#69a8d8" />
              <stop offset="100%" stopColor="#ffe5a3" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#wsky3)" />
          {/* Warm sun rays */}
          <polygon points="80,0 260,0 440,430 160,430" fill="#fff9c4" opacity="0.22" />
          {/* Lush bright sanctuary hills */}
          <path d="M0,250 Q260,180 540,240 Q700,200 800,235 L800,430 L0,430 Z" fill="#32733c" stroke="#141414" strokeWidth="4" />
          <path d="M0,320 Q380,290 800,325 L800,430 L0,430 Z" fill="#468c44" stroke="#141414" strokeWidth="4" />
          {/* Peaceful water pool */}
          <ellipse cx="620" cy="365" rx="95" ry="28" fill="#58b4e3" stroke="#141414" strokeWidth="3.5" />
          {/* Content peaceful Raja resting */}
          <ComicTiger x={330} y={295} scale={1.3} pose="calm" />
        </svg>
      );

    case 'win-4':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="wsky4" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f8cc2" />
              <stop offset="100%" stopColor="#fbd082" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#wsky4)" />
          <rect x="0" y="300" width="800" height="130" fill="#2c6b35" stroke="#141414" strokeWidth="4" />
          {/* Sanctuary headquarters banner */}
          <rect x="230" y="95" width="340" height="125" rx="10" fill="#f3f4e8" stroke="#141414" strokeWidth="5" />
          <rect x="230" y="95" width="340" height="40" fill="#22c55e" stroke="#141414" strokeWidth="4" />
          <text x="400" y="124" textAnchor="middle" fill="#0d2918" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="22">
            CHENNAI SANCTUARY
          </text>
          {/* Celebrating Rescue Team */}
          {[220, 340, 460, 580].map((cx, i) => (
            <g key={i} transform={`translate(${cx}, ${225 + (i % 2) * 10})`}>
              <circle cx="0" cy="0" r="24" fill={i % 2 === 0 ? '#c98e63' : '#b2754d'} stroke="#141414" strokeWidth="3.5" />
              <path d="M-10,6 Q0,16 10,6" fill="none" stroke="#141414" strokeWidth="2.8" strokeLinecap="round" />
              <rect x="-24" y="26" width="48" height="82" rx="10" fill={i % 2 === 0 ? '#5e7548' : '#3b5c49'} stroke="#141414" strokeWidth="4" />
              {/* Raised celebratory arm */}
              <path d="M22,42 L48,0" stroke="#5e7548" strokeWidth="14" strokeLinecap="round" />
              <circle cx="48" cy="-4" r="9" fill="#c98e63" stroke="#141414" strokeWidth="2.5" />
            </g>
          ))}
          {/* Lime confetti bursts */}
          {[[130, 80], [670, 90], [180, 150], [620, 140], [400, 55]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="7" fill={i % 2 === 0 ? '#c6f028' : '#fde047'} stroke="#141414" strokeWidth="2" />
          ))}
        </svg>
      );

    case 'lose-1':
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="lsky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e0f17" />
              <stop offset="100%" stopColor="#4f1c24" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#lsky1)" />
          {/* Harsh red warning glow */}
          <circle cx="610" cy="210" r="180" fill="#ef4444" opacity="0.24" />
          <polygon points="0,300 800,300 800,430 0,430" fill="#1e2229" stroke="#141414" strokeWidth="4" />
          {/* Flashing car headlights */}
          <polygon points="620,335 280,380 290,425 630,365" fill="#fef08a" opacity="0.3" />
          <rect x="610" y="305" width="110" height="44" rx="10" fill="#334155" stroke="#141414" strokeWidth="4" />
          <circle cx="615" cy="328" r="10" fill="#fff9c4" />
          {/* Startled tiger retreating to forest shadows */}
          <ComicTiger x={235} y={288} scale={1.15} pose="alert" flip />
        </svg>
      );

    case 'lose-2':
    default:
      return (
        <svg viewBox="0 0 800 430" className="w-full h-full block">
          <defs>
            <linearGradient id="lsky2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <rect width="800" height="430" fill="url(#lsky2)" />
          {/* Command table glowing map */}
          <rect x="160" y="210" width="480" height="160" rx="14" fill="#0d231c" stroke="#c6f028" strokeWidth="5" />
          <path d="M210,320 Q340,240 460,295 Q540,260 590,245" fill="none" stroke="#c6f028" strokeWidth="5" strokeDasharray="12 10" />
          <circle cx="590" cy="245" r="12" fill="#4ade80" />
          <circle cx="210" cy="320" r="12" fill="#f97316" />
          <text x="400" y="135" textAnchor="middle" fill="#f8fafc" fontFamily="Bangers, sans-serif" fontSize="54" letterSpacing="4">
            REGROUP · RETRY
          </text>
          <text x="400" y="175" textAnchor="middle" fill="#c6f028" fontFamily="Chakra Petch, sans-serif" fontSize="22" fontWeight="700">
            ANALYZE RELAY TIMING &amp; COOLING STRATEGY
          </text>
        </svg>
      );
  }
};

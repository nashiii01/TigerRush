import React from 'react';
import type { TigerVariant } from '../../game/types';

// Colorful Dravidian Temple Gopuram (Kapaleeshwarar / Mylapore inspired)
const DravidianGopuram: React.FC<{
  x: number;
  y: number;
  scale?: number;
  night?: boolean;
}> = ({ x, y, scale = 1, night = true }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Ambient temple glow */}
    {night && (
      <ellipse cx="0" cy="-95" rx="76" ry="110" fill="url(#templeGlow)" opacity="0.55" />
    )}
    {/* Courtyard base */}
    <rect x="-56" y="-26" width="112" height="28" fill="#6b5642" stroke="#18120c" strokeWidth="2.5" />
    <rect x="-14" y="-22" width="28" height="24" rx="12" fill="#2c1c10" />
    <rect x="-8" y="-16" width="16" height="18" fill={night ? '#ffcf66' : '#c47e28'} opacity={night ? 0.85 : 0.45} />
    {/* 6 colorful tiered gopuram levels */}
    {[
      { y: -52, w: 96, h: 26, c: '#d87d56' },
      { y: -76, w: 80, h: 24, c: '#e0b35c' },
      { y: -98, w: 66, h: 22, c: '#4d9b9e' },
      { y: -118, w: 54, h: 20, c: '#d66e6e' },
      { y: -136, w: 42, h: 18, c: '#e8c477' },
      { y: -152, w: 30, h: 16, c: '#8ab86e' },
    ].map((t, i) => (
      <g key={i}>
        <rect
          x={-t.w / 2}
          y={t.y}
          width={t.w}
          height={t.h}
          fill={t.c}
          stroke="#1c140d"
          strokeWidth="2"
        />
        {/* Ornate horizontal cornice */}
        <rect x={-t.w / 2 - 4} y={t.y - 3} width={t.w + 8} height="4.5" fill="#f5e1bd" />
        {/* Miniature shrine niches */}
        {Array.from({ length: Math.max(2, Math.floor(t.w / 18)) }).map((_, j, arr) => {
          const step = t.w / (arr.length + 1);
          const nx = -t.w / 2 + step * (j + 1);
          return (
            <rect
              key={j}
              x={nx - 3.5}
              y={t.y + 6}
              width="7"
              height={t.h - 10}
              rx="3"
              fill={night ? '#ffe394' : '#3d2817'}
              opacity={night ? 0.72 : 0.45}
            />
          );
        })}
      </g>
    ))}
    {/* Barrel-vaulted Sala roof */}
    <path d="M-19,-152 Q0,-174 19,-152 Z" fill="#d49b3b" stroke="#1a120a" strokeWidth="2" />
    {/* Golden Kalasam Finials */}
    {[-11, -5.5, 0, 5.5, 11].map((kx, i) => (
      <polygon
        key={i}
        points={`${kx - 2.6},-162 ${kx + 2.6},-162 ${kx},-178`}
        fill="#ffd166"
        className={night ? 'v-sparkle' : ''}
        style={{ animationDelay: `${i * 0.25}s` }}
      />
    ))}
  </g>
);

// Sandstone Chennai Zoo Entrance Archway w/ Golden Elephant on top
const ChennaiZooArch: React.FC<{
  x: number;
  y: number;
  scale?: number;
  breached?: boolean;
  night?: boolean;
}> = ({ x, y, scale = 1, breached = false, night = true }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Twin sandstone towers */}
    <rect x="-105" y="-140" width="38" height="140" fill="#b09166" stroke="#1b140d" strokeWidth="2.5" />
    <rect x="67" y="-140" width="38" height="140" fill="#b09166" stroke="#1b140d" strokeWidth="2.5" />
    {/* Domes */}
    <path d="M-108,-140 Q-86,-168 -64,-140 Z" fill="#c7a574" stroke="#1b140d" strokeWidth="2" />
    <path d="M64,-140 Q86,-168 108,-140 Z" fill="#c7a574" stroke="#1b140d" strokeWidth="2" />
    {/* Center arch lintel */}
    <rect x="-78" y="-134" width="156" height="44" rx="4" fill="#9e7f54" stroke="#1b140d" strokeWidth="2.5" />
    {/* Signboard */}
    <rect x="-66" y="-124" width="132" height="25" rx="3" fill="#2c1f11" stroke="#ffd97d" strokeWidth="2" />
    <text
      x="0"
      y="-106"
      textAnchor="middle"
      fill="#ffe082"
      fontFamily="Chakra Petch, sans-serif"
      fontWeight="700"
      fontSize="14.5"
      letterSpacing="2"
    >
      CHENNAI ZOO
    </text>
    {/* Golden Elephant Sculpture */}
    <g transform="translate(0, -150)">
      <ellipse cx="0" cy="-12" rx="22" ry="13" fill="#e6c48a" stroke="#4a371f" strokeWidth="2" />
      <rect x="-15" y="-3" width="6" height="17" fill="#d9b67a" />
      <rect x="-5" y="-3" width="6" height="17" fill="#d9b67a" />
      <rect x="6" y="-3" width="6" height="17" fill="#d9b67a" />
      <rect x="14" y="-3" width="6" height="17" fill="#d9b67a" />
      <circle cx="22" cy="-17" r="10" fill="#edd09a" stroke="#4a371f" strokeWidth="1.5" />
      <path d="M30,-15 Q38,-6 32,6" fill="none" stroke="#e6c48a" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M26,-11 L35,-5" stroke="#fff7e6" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="17" cy="-16" rx="6" ry="9" fill="#d9b67a" />
    </g>
    {/* Pillar Lanterns */}
    {[-86, 86].map((lx, i) => (
      <g key={i}>
        <circle cx={lx} cy="-90" r={night ? 14 : 6} fill={breached ? '#ef4444' : '#ffcf5c'} opacity={night ? 0.32 : 0.1} />
        <circle cx={lx} cy="-90" r="5" fill={breached ? '#ff4d4d' : '#ffe388'} />
      </g>
    ))}
    {/* Iron Gates (closed or swung wide open/broken!) */}
    {breached ? (
      <>
        <g transform="translate(-67, -8) rotate(-28)">
          <rect x="0" y="-76" width="52" height="76" fill="none" stroke="#1c242b" strokeWidth="4" />
          {[-38, -26, -14].map((bx, i) => (
            <line key={i} x1={52 + bx} y1="-76" x2={52 + bx} y2="0" stroke="#1c242b" strokeWidth="2.5" />
          ))}
        </g>
        <g transform="translate(67, -8) rotate(32)">
          <rect x="-52" y="-76" width="52" height="76" fill="none" stroke="#1c242b" strokeWidth="4" />
          {[14, 26, 38].map((bx, i) => (
            <line key={i} x1={-52 + bx} y1="-76" x2={-52 + bx} y2="0" stroke="#1c242b" strokeWidth="2.5" />
          ))}
        </g>
      </>
    ) : (
      <g>
        {[-54, -40, -26, -12, 0, 12, 26, 40, 54].map((bx, i) => (
          <line key={i} x1={bx} y1="-88" x2={bx} y2="0" stroke="#1e272e" strokeWidth="3.2" />
        ))}
        <line x1="-67" y1="-44" x2="67" y2="-44" stroke="#1e272e" strokeWidth="4" />
      </g>
    )}
  </g>
);

// Classic Red Chennai MTC City Bus!
const MtcBus: React.FC<{
  y: number;
  dir?: 'right' | 'left';
  speedClass?: string;
  night?: boolean;
  delay?: string;
  scale?: number;
  staticX?: number;
}> = ({ y, dir = 'right', speedClass, night = true, delay = '0s', scale = 1, staticX }) => {
  const animClass =
    staticX !== undefined
      ? ''
      : speedClass || (dir === 'right' ? 'v-drive-right' : 'v-drive-left');

  const body = (
    <g transform={`scale(${dir === 'left' ? -scale : scale}, ${scale})`}>
      {/* Headlight beam */}
      {night && (
        <polygon points="88,-16 205,-42 205,12 88,0" fill="url(#headlightBeam)" opacity="0.55" />
      )}
      {/* Shadow */}
      <ellipse cx="0" cy="4" rx="88" ry="8" fill="rgba(0,0,0,0.45)" />
      {/* Bus body (iconic MTC crimson red + cream band) */}
      <rect x="-86" y="-66" width="174" height="62" rx="7" fill="#dc2626" stroke="#1a120f" strokeWidth="2.5" />
      <rect x="-86" y="-44" width="174" height="22" fill="#fef3c7" />
      {/* Windows */}
      {[-74, -46, -18, 10, 38].map((wx, i) => (
        <rect
          key={i}
          x={wx}
          y="-58"
          width="22"
          height="19"
          rx="2.5"
          fill={night ? '#ffe599' : '#1e3a5f'}
          stroke="#1a120f"
          strokeWidth="1.5"
        />
      ))}
      {/* Front windshield */}
      <rect x="66" y="-58" width="18" height="26" rx="3" fill={night ? '#bae6fd' : '#334155'} stroke="#1a120f" strokeWidth="1.5" />
      {/* Route label (counter-flipped when driving left so text always reads forward!) */}
      <text
        x="0"
        y="-26"
        textAnchor="middle"
        fill="#7f1d1d"
        fontFamily="Chakra Petch, sans-serif"
        fontWeight="700"
        fontSize="11"
        letterSpacing="1"
        transform={dir === 'left' ? 'scale(-1, 1)' : undefined}
      >
        MTC · 21G
      </text>
      {/* Headlight & taillight */}
      <circle cx="87" cy="-14" r="4.5" fill="#fff9c4" />
      <rect x="-89" y="-20" width="4" height="10" fill="#ff3b30" />
      {/* Wheels */}
      <circle cx="-50" cy="-2" r="12" fill="#18181b" stroke="#52525b" strokeWidth="3" />
      <circle cx="-50" cy="-2" r="5" fill="#d4d4d8" />
      <circle cx="52" cy="-2" r="12" fill="#18181b" stroke="#52525b" strokeWidth="3" />
      <circle cx="52" cy="-2" r="5" fill="#d4d4d8" />
    </g>
  );

  if (staticX !== undefined) {
    return <g transform={`translate(${staticX}, ${y})`}>{body}</g>;
  }
  return (
    <g transform={`translate(0, ${y})`}>
      <g className={animClass} style={{ animationDelay: delay }}>
        {body}
      </g>
    </g>
  );
};

// Iconic Yellow-Black Chennai Auto Rickshaw!
const AutoRickshaw: React.FC<{
  y: number;
  dir?: 'right' | 'left';
  speedClass?: string;
  night?: boolean;
  delay?: string;
  scale?: number;
  staticX?: number;
}> = ({ y, dir = 'right', speedClass, night = true, delay = '0s', scale = 1, staticX }) => {
  const animClass =
    staticX !== undefined
      ? ''
      : speedClass || (dir === 'right' ? 'v-drive-right-fast' : 'v-drive-left-fast');

  const body = (
    <g transform={`scale(${dir === 'left' ? -scale : scale}, ${scale})`}>
      {night && (
        <polygon points="38,-14 115,-34 115,8 38,0" fill="url(#headlightBeam)" opacity="0.52" />
      )}
      <ellipse cx="0" cy="4" rx="40" ry="6" fill="rgba(0,0,0,0.42)" />
      {/* Black canopy top */}
      <path d="M-34,-26 Q-34,-54 -2,-54 L14,-54 Q26,-54 30,-26 Z" fill="#1f2937" stroke="#0f172a" strokeWidth="2" />
      {/* Bright Chennai yellow lower body */}
      <path d="M-36,-26 L32,-26 L40,-8 L36,-2 L-36,-2 Z" fill="#facc15" stroke="#18120c" strokeWidth="2" />
      {/* Open side cabin */}
      <rect x="-18" y="-44" width="24" height="17" rx="2" fill={night ? '#fde68a' : '#475569'} opacity="0.88" />
      {/* TN Plate + Headlight (counter-flipped when driving left!) */}
      <text
        x={dir === 'left' ? 8 : -8}
        y="-11"
        textAnchor="middle"
        fill="#18120c"
        fontFamily="Chakra Petch, sans-serif"
        fontWeight="700"
        fontSize="8"
        transform={dir === 'left' ? 'scale(-1, 1)' : undefined}
      >
        AUTO
      </text>
      <circle cx="38" cy="-14" r="4" fill="#fffde7" />
      {/* Wheels */}
      <circle cx="-21" cy="-2" r="8" fill="#18181b" stroke="#52525b" strokeWidth="2.2" />
      <circle cx="24" cy="-2" r="8" fill="#18181b" stroke="#52525b" strokeWidth="2.2" />
    </g>
  );

  if (staticX !== undefined) {
    return <g transform={`translate(${staticX}, ${y})`}>{body}</g>;
  }
  return (
    <g transform={`translate(0, ${y})`}>
      <g className={animClass} style={{ animationDelay: delay }}>
        {body}
      </g>
    </g>
  );
};

// Swaying Coconut Palm
const CoconutPalm: React.FC<{ x: number; y: number; scale?: number; delay?: string }> = ({
  x,
  y,
  scale = 1,
  delay = '0s',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <g className="v-sway" style={{ animationDelay: delay }}>
      <path d="M-5,0 Q-14,-70 4,-135" fill="none" stroke="#4a3321" strokeWidth="10" strokeLinecap="round" />
      <g transform="translate(4, -135)">
        {[-70, -35, 0, 35, 70, 145, -145].map((ang, i) => (
          <path
            key={i}
            d="M0,0 Q26,-26 56,4 Q26,-6 0,0 Z"
            fill={i % 2 === 0 ? '#1b4d2a' : '#266b3a'}
            transform={`rotate(${ang})`}
          />
        ))}
      </g>
    </g>
  </g>
);

// South Indian Flat-Roof Villas / Apartments Row
const ChennaiSkylineRow: React.FC<{ night?: boolean }> = ({ night = true }) => (
  <g>
    {[
      { x: 40, w: 72, h: 72, c: '#3d4a5a' },
      { x: 118, w: 60, h: 98, c: '#485263' },
      { x: 255, w: 66, h: 66, c: '#5b4b3d' },
      { x: 430, w: 74, h: 86, c: '#434d5b' },
      { x: 515, w: 64, h: 62, c: '#665242' },
      { x: 760, w: 78, h: 90, c: '#3d4856' },
      { x: 850, w: 70, h: 68, c: '#59483b' },
    ].map((b, i) => (
      <g key={i}>
        <rect x={b.x} y={320 - b.h} width={b.w} height={b.h} fill={night ? b.c : '#c7b8a3'} opacity="0.88" />
        <rect x={b.x - 3} y={320 - b.h - 4} width={b.w + 6} height="5" fill={night ? '#232c36' : '#85705c'} />
        {Array.from({ length: Math.floor(b.h / 24) }).map((_, row) =>
          [0, 1].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={b.x + 12 + col * (b.w - 36)}
              y={320 - b.h + 12 + row * 22}
              width="12"
              height="10"
              fill={night ? ((i + row + col) % 3 === 0 ? '#ffd87a' : '#25303d') : '#4a6b82'}
            />
          ))
        )}
      </g>
    ))}
  </g>
);

// Animated Tiger Sprite matching user's selected Bengal or White Tiger variant!
const TigerActor: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose: 'resting' | 'walking' | 'leaping' | 'alert' | 'calm';
  variant: TigerVariant;
  flip?: boolean;
}> = ({ x, y, scale = 1, pose, variant, flip = false }) => {
  const fur = variant === 'white' ? '#eef3f8' : '#ee8624';
  const furDark = variant === 'white' ? '#cbd5e1' : '#c76114';
  const belly = variant === 'white' ? '#ffffff' : '#f5e6cb';
  const stripe = '#161210';

  const sx = flip ? -scale : scale;
  if (pose === 'resting' || pose === 'calm') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
        <ellipse cx="0" cy="36" rx="92" ry="14" fill="rgba(0,0,0,0.42)" />
        <path d="M-76,20 Q-112,12 -104,-10" fill="none" stroke={stripe} strokeWidth="11" strokeLinecap="round" />
        <path d="M-76,20 Q-112,12 -104,-10" fill="none" stroke={fur} strokeWidth="7" strokeLinecap="round" />
        <path d="M-80,30 C-82,-22 -30,-34 22,-26 C62,-20 74,8 68,30 Z" fill={fur} stroke={stripe} strokeWidth="3.5" />
        <path d="M-50,28 C-28,12 20,12 46,28 Z" fill={belly} />
        {[-52, -30, -8, 14, 34].map((px, i) => (
          <path key={i} d={`M${px},-20 Q${px - 5},-2 ${px + 3},14`} fill="none" stroke={stripe} strokeWidth="5.5" strokeLinecap="round" />
        ))}
        <rect x="34" y="20" width="52" height="14" rx="7" fill={fur} stroke={stripe} strokeWidth="3" />
        <g transform="translate(52, -22)">
          <circle cx="-14" cy="-22" r="8" fill={stripe} />
          <circle cx="14" cy="-22" r="8" fill={stripe} />
          <ellipse cx="0" cy="0" rx="28" ry="24" fill={fur} stroke={stripe} strokeWidth="3.5" />
          <ellipse cx="-17" cy="8" rx="11" ry="9" fill={belly} />
          <ellipse cx="17" cy="8" rx="11" ry="9" fill={belly} />
          <ellipse cx="-9" cy="-3" rx="4.5" ry={pose === 'calm' ? 2 : 4} fill="#ffcf33" stroke={stripe} strokeWidth="1.5" />
          <ellipse cx="9" cy="-3" rx="4.5" ry={pose === 'calm' ? 2 : 4} fill="#ffcf33" stroke={stripe} strokeWidth="1.5" />
          <polygon points="-4,5 4,5 0,11" fill="#2a1615" />
        </g>
      </g>
    );
  }

  if (pose === 'leaping') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale}) rotate(-12)`}>
        <path d="M-76,2 Q-128,-12 -136,-38" fill="none" stroke={stripe} strokeWidth="12" strokeLinecap="round" />
        <path d="M-76,2 Q-128,-12 -136,-38" fill="none" stroke={fur} strokeWidth="7" strokeLinecap="round" />
        <path d="M-64,14 L-114,42 L-102,50 L-48,24 Z" fill={furDark} stroke={stripe} strokeWidth="3" />
        <path d="M-78,12 C-46,-28 24,-26 70,-8 C82,2 78,22 46,24 C10,26 -38,28 -78,12 Z" fill={fur} stroke={stripe} strokeWidth="3.5" />
        {[-44, -20, 4, 26, 46].map((px, i) => (
          <path key={i} d={`M${px},-18 Q${px + 6},0 ${px - 4},18`} fill="none" stroke={stripe} strokeWidth="5.5" strokeLinecap="round" />
        ))}
        <path d="M52,12 L106,28 L100,40 L40,22 Z" fill={fur} stroke={stripe} strokeWidth="3" />
        <g transform="translate(74, -14)">
          <circle cx="-10" cy="-20" r="8" fill={stripe} />
          <ellipse cx="0" cy="0" rx="25" ry="21" fill={fur} stroke={stripe} strokeWidth="3.5" />
          <path d="M8,6 L26,3 L22,16 L6,14 Z" fill={belly} stroke={stripe} strokeWidth="2" />
          <ellipse cx="9" cy="-5" rx="4.5" ry="3.5" fill="#ffe14a" stroke={stripe} strokeWidth="1.5" />
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      <ellipse cx="0" cy="54" rx="74" ry="11" fill="rgba(0,0,0,0.4)" />
      {/* Flowing tail */}
      <path d="M-66,-6 Q-108,-22 -114,-48" fill="none" stroke={stripe} strokeWidth="10" strokeLinecap="round" />
      <path d="M-66,-6 Q-108,-22 -114,-48" fill="none" stroke={fur} strokeWidth="6" strokeLinecap="round" />
      {/* Far legs */}
      <path d="M-54,4 L-60,48 Q-60,54 -48,54 L-44,54 Q-38,54 -40,46 L-36,4 Z" fill={furDark} stroke={stripe} strokeWidth="2.8" />
      <path d="M30,4 L36,48 Q36,54 46,54 L50,54 Q56,54 52,46 L46,4 Z" fill={furDark} stroke={stripe} strokeWidth="2.8" />
      {/* Muscular torso */}
      <path d="M-70,8 C-74,-24 -22,-32 42,-26 C64,-24 72,6 54,18 C22,26 -36,24 -70,8 Z" fill={fur} stroke={stripe} strokeWidth="3.2" />
      {/* Belly */}
      <path d="M-40,14 Q8,24 44,14 L38,8 Q8,14 -36,8 Z" fill={belly} />
      {/* Stripes */}
      {[-46, -26, -6, 14, 32].map((px, i) => (
        <path key={i} d={`M${px},-22 Q${px - 5},-4 ${px + 3},12`} fill="none" stroke={stripe} strokeWidth="5.2" strokeLinecap="round" />
      ))}
      {/* Near legs */}
      <path d="M-38,8 L-42,50 Q-42,56 -30,56 L-26,56 Q-20,56 -22,48 L-20,8 Z" fill={fur} stroke={stripe} strokeWidth="2.8" />
      <path d="M18,8 L22,50 Q22,56 32,56 L36,56 Q42,56 38,48 L34,8 Z" fill={fur} stroke={stripe} strokeWidth="2.8" />
      {/* Head with muzzle, ears, forehead markings & eye */}
      <g transform="translate(58, -16)">
        <ellipse cx="-14" cy="-21" rx="7" ry="6.5" fill={stripe} />
        <ellipse cx="9" cy="-21" rx="7" ry="6.5" fill={stripe} />
        <circle cx="-13" cy="-21" r="2.8" fill="#f1e4cf" />
        <circle cx="8" cy="-21" r="2.8" fill="#f1e4cf" />
        <ellipse cx="0" cy="0" rx="25" ry="20" fill={fur} stroke={stripe} strokeWidth="3.2" />
        <path d="M-12,-14 L-4,-8 L4,-14 L10,-8" fill="none" stroke={stripe} strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="14" cy="6" rx="13" ry="9" fill={belly} stroke={stripe} strokeWidth="1.8" />
        <polygon points="21,1 27,1 24,6" fill="#2a1615" />
        <ellipse cx="8" cy="-5" rx="4.2" ry="3.4" fill="#ffcf33" stroke={stripe} strokeWidth="1.4" />
        <circle cx="9.2" cy="-5" r="1.6" fill={stripe} />
      </g>
    </g>
  );
};

// Dramatic Rising Emergency Alert Overlay when Raja Escapes!
const EscapeAlertOverlay: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {/* Flashing crimson screen border */}
    <div
      className="absolute inset-0 v-alert-flash"
      style={{
        boxShadow: 'inset 0 0 110px 28px rgba(239, 68, 68, 0.72)',
      }}
    />

    {/* Scrolling Emergency Broadcast Ticker */}
    <div className="absolute top-0 inset-x-0 bg-red-700/95 border-b-2 border-amber-300 py-1 overflow-hidden z-10">
      <div className="flex whitespace-nowrap v-ticker text-[10px] sm:text-xs font-display font-bold tracking-[0.18em] text-white">
        <span className="pr-10">
          🚨 CHENNAI ZOO ALERT: TIGER RAJA ESCAPED · ALL UNITS DEPLOYED · NO HARM PROTOCOL ACTIVE · PROTECT CROWDS &amp; DEER RESERVE ·
        </span>
        <span className="pr-10">
          🚨 CHENNAI ZOO ALERT: TIGER RAJA ESCAPED · ALL UNITS DEPLOYED · NO HARM PROTOCOL ACTIVE · PROTECT CROWDS &amp; DEER RESERVE ·
        </span>
      </div>
    </div>

    {/* Rising Threat Level Alert Card (solid opaque background for razor-sharp contrast!) */}
    <div
      className="absolute top-10 right-4 w-64 sm:w-72 rounded-lg border-2 border-red-400 shadow-[0_0_36px_rgba(239,68,68,0.75)] p-3 v-alert-rise"
      style={{ backgroundColor: 'rgba(26, 5, 5, 0.94)' }}
    >
      <div className="flex items-center justify-between gap-2 text-[10px] font-display font-bold tracking-[0.18em] text-red-300 mb-1">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,1)] v-alert-flash" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,1)] v-alert-flash" style={{ animationDelay: '0.32s' }} />
          ZOO BREACH
        </span>
        <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px]">CODE RED</span>
      </div>
      <div className="font-comic text-2xl sm:text-3xl text-red-400 tracking-wider leading-tight drop-shadow">
        ALERT: TIGER ESCAPED!
      </div>
      <div className="mt-2">
        <div className="flex justify-between text-[9px] font-display text-white/75 tracking-wider mb-1">
          <span>ALERT LEVEL</span>
          <span className="text-amber-300 font-bold">CRITICAL · RISING</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-black/65 border border-red-500/40 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-600 v-meter-fill" />
        </div>
      </div>
    </div>
  </div>
);

interface ChennaiStorySceneProps {
  pageId: string;
  tigerVariant: TigerVariant;
  paused: boolean;
}

export const ChennaiStoryScene: React.FC<ChennaiStorySceneProps> = ({
  pageId,
  tigerVariant,
  paused,
}) => {
  const isDawn = pageId === 'intro-5' || pageId === 'win-1' || pageId === 'win-2';
  const isDay = pageId === 'win-3' || pageId === 'win-4';
  const isLose = pageId === 'lose-1' || pageId === 'lose-2';
  const isEscapeAlert = pageId === 'intro-3';
  const isIncident = pageId === 'intro-2';
  const night = !isDay && !isDawn;
  const altKB = Number(pageId.slice(-1)) % 2 === 0;

  const skyGrad = isDay
    ? 'url(#skyDay)'
    : isDawn
    ? 'url(#skyDawn)'
    : isLose
    ? 'url(#skyAlert)'
    : isEscapeAlert
    ? 'url(#skyEscape)'
    : 'url(#skyNight)';

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#060b10] ${paused ? 'video-paused' : ''}`}>
      <div className={`w-full h-full ${isEscapeAlert || isIncident ? 'v-shake' : ''}`}>
        <svg
          key={pageId}
          viewBox="0 0 960 540"
          preserveAspectRatio="xMidYMid slice"
          className={`w-full h-full ${altKB ? 'v-kb-alt' : 'v-kb'}`}
        >
          <defs>
            <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#071222" />
              <stop offset="65%" stopColor="#122742" />
              <stop offset="100%" stopColor="#1e3654" />
            </linearGradient>
            <linearGradient id="skyEscape" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1a060b" />
              <stop offset="55%" stopColor="#3b0f1b" />
              <stop offset="100%" stopColor="#261326" />
            </linearGradient>
            <linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2c2a4a" />
              <stop offset="50%" stopColor="#b85a4a" />
              <stop offset="100%" stopColor="#f4b163" />
            </linearGradient>
            <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="55%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <linearGradient id="skyAlert" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#12080a" />
              <stop offset="60%" stopColor="#421218" />
              <stop offset="100%" stopColor="#210d12" />
            </linearGradient>
            <radialGradient id="templeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffd166" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ff9f43" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="headlightBeam" x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#20252b" />
              <stop offset="100%" stopColor="#14181d" />
            </linearGradient>
          </defs>

          {/* Sky backdrop */}
          <rect x="0" y="0" width="960" height="360" fill={skyGrad} />

          {/* Stars at night */}
          {night &&
            [
              [70, 52], [180, 38], [300, 74], [430, 42], [580, 62],
              [710, 44], [830, 70], [890, 36], [510, 108], [240, 118],
            ].map(([sx, sy], i) => (
              <circle
                key={i}
                cx={sx}
                cy={sy}
                r={i % 2 === 0 ? 2 : 1.4}
                fill="#e2e8f0"
                className="v-sparkle"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            ))}

          {/* Moon or Sun (shifted clear of ALERT card during escape!) */}
          <circle
            cx={isEscapeAlert ? 470 : isDay ? 780 : isDawn ? 690 : 770}
            cy={isDawn ? 245 : 96}
            r={isDawn ? 58 : 40}
            fill={isDay ? '#fff59d' : isDawn ? '#ffcf70' : '#eef6ff'}
            opacity="0.95"
          />

          {/* Distant Chennai skyline apartments & terraced villas */}
          <ChennaiSkylineRow night={night} />

          {/* Iconic Dravidian Temple Gopuram in EVERY scene! */}
          <DravidianGopuram
            x={pageId === 'intro-4' || pageId === 'win-1' ? 760 : pageId === 'intro-6' ? 480 : 665}
            y={324}
            scale={pageId === 'intro-1' || pageId === 'win-4' ? 1.02 : 0.88}
            night={night}
          />

          {/* Secondary distant Temple spire on left horizon for rich Chennai feel */}
          {(pageId === 'intro-5' || pageId === 'intro-6' || pageId === 'win-4') && (
            <DravidianGopuram x={135} y={322} scale={0.56} night={night} />
          )}

          {/* Ground / Lush Chennai Parkland */}
          <rect x="0" y="320" width="960" height="220" fill={isDay ? '#2e6b34' : isDawn ? '#284028' : '#13261d'} />

          {/* Chennai Highway / Avenue */}
          <rect x="0" y="368" width="960" height="106" fill="url(#roadGrad)" />
          <rect x="0" y="364" width="960" height="5" fill="#6e6556" />
          <rect x="0" y="472" width="960" height="6" fill="#474139" />
          {/* Dashed Chennai lane markings */}
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x={i * 78 + 12} y="418" width="42" height="5" fill="#eab308" opacity="0.82" />
          ))}

          {/* Zebra crosswalk on highway & finale scenes */}
          {(pageId === 'intro-5' || pageId === 'intro-6' || pageId === 'lose-1') &&
            Array.from({ length: 5 }).map((_, i) => (
              <rect key={i} x="430" y={376 + i * 19} width="96" height="11" fill="#e5e7eb" opacity="0.88" />
            ))}

          {/* Warm Streetlights along the Chennai Avenue */}
          {[110, 310, 510, 710, 880].map((lx, i) => (
            <g key={i}>
              <rect x={lx - 2} y="275" width="4" height="92" fill="#334155" />
              <line x1={lx} y1="275" x2={lx + 18} y2="275" stroke="#334155" strokeWidth="3" />
              <circle cx={lx + 18} cy="278" r="5" fill={isEscapeAlert && i % 2 === 0 ? '#ef4444' : '#ffe082'} />
              {night && (
                <ellipse
                  cx={lx + 18}
                  cy="368"
                  rx="44"
                  ry="16"
                  fill={isEscapeAlert && i % 2 === 0 ? '#ef4444' : '#ffd166'}
                  opacity="0.14"
                />
              )}
            </g>
          ))}

          {/* Searchlight beam sweeping across Temple sky during Escape Alert! */}
          {(isEscapeAlert || pageId === 'lose-1') && (
            <g transform="translate(215, 324)">
              <g className="v-searchlight">
                <polygon points="-8,0 -95,-320 95,-320 8,0" fill="#ef4444" opacity="0.2" />
              </g>
            </g>
          )}

          {/* Pulsing Radar Alert Rings originating from Zoo Gate on Escape! */}
          {isEscapeAlert && (
            <g transform="translate(230, 290)">
              <circle cx="0" cy="0" fill="none" stroke="#ef4444" strokeWidth="4">
                <animate attributeName="r" from="18" to="220" dur="1.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.95" to="0" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="0" cy="0" fill="none" stroke="#fbbf24" strokeWidth="3">
                <animate attributeName="r" from="18" to="220" dur="1.8s" begin="0.7s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.9" to="0" dur="1.8s" begin="0.7s" repeatCount="indefinite" />
              </circle>
            </g>
          )}

          {/* === ZOO INTERIOR BACKDROP (behind bars for inside-zoo scenes!) === */}
          {(pageId === 'intro-1' ||
            pageId === 'intro-2' ||
            pageId === 'win-3' ||
            pageId === 'win-4') && (
            <rect
              x={pageId === 'win-4' ? 120 : 158}
              y="246"
              width={pageId === 'win-4' ? 140 : 144}
              height="90"
              fill={isDay ? '#1b4724' : '#0a1c15'}
              opacity="0.92"
            />
          )}

          {/* === RAJA LAYERED *INSIDE* THE ZOO ENCLOSURE (BEFORE bars are drawn!) === */}
          {(pageId === 'intro-1' || pageId === 'win-3') && (
            <g className="v-bob">
              <TigerActor
                x={230}
                y={308}
                scale={0.56}
                pose={pageId === 'win-3' ? 'calm' : 'resting'}
                variant={tigerVariant}
              />
            </g>
          )}
          {pageId === 'intro-2' && (
            <TigerActor x={230} y={298} scale={0.52} pose="alert" variant={tigerVariant} />
          )}
          {pageId === 'win-4' && (
            <g className="v-bob">
              <TigerActor x={190} y={310} scale={0.44} pose="calm" variant={tigerVariant} />
            </g>
          )}

          {/* === RAJA IN THE ESCAPE / ROAMING / RESCUE VAN SCENES === */}
          {isEscapeAlert && (
            <g className="v-escape">
              <TigerActor x={235} y={298} scale={0.62} pose="leaping" variant={tigerVariant} />
            </g>
          )}

          {/* Chennai Zoo Arched Gate (drawn ON TOP of inside-zoo Raja so bars clearly enclose him!) */}
          {(pageId === 'intro-1' ||
            pageId === 'intro-2' ||
            pageId === 'intro-3' ||
            pageId === 'intro-6' ||
            pageId === 'win-3' ||
            pageId === 'win-4' ||
            pageId === 'lose-2') && (
            <ChennaiZooArch
              x={pageId === 'intro-6' || pageId === 'win-4' ? 190 : 230}
              y={334}
              scale={pageId === 'intro-6' || pageId === 'win-4' ? 0.78 : 0.96}
              breached={isIncident || isEscapeAlert}
              night={night}
            />
          )}

          {/* === RESCUE SANCTUARY VAN (back bay + Raja entering + outer shell + closing ramp!) === */}
          {(pageId === 'win-1' ||
            pageId === 'win-2' ||
            pageId === 'win-4' ||
            pageId === 'intro-6' ||
            pageId === 'lose-2') && (() => {
            const vanX = pageId === 'intro-6' || pageId === 'win-4' ? 760 : 665;
            const vanOpen = pageId === 'win-1' || pageId === 'win-2';
            const isLoading = pageId === 'win-2';
            return (
              <g transform={`translate(${vanX}, 344)`}>
                <ellipse cx="0" cy="12" rx="84" ry="12" fill="rgba(74,222,128,0.28)" />
                {/* Dark interior cargo bay when ramp is open */}
                {vanOpen && (
                  <rect x="-74" y="-62" width="110" height="62" rx="4" fill="#0b1512" stroke="#0f172a" strokeWidth="2" />
                )}
                {/* Inside bay Raja silhouette (visible calming inside once loaded) */}
                {isLoading && (
                  <g className="v-enter-van">
                    <TigerActor x={-22} y={-22} scale={0.44} pose="walking" variant={tigerVariant} />
                  </g>
                )}
                {/* Main Rescue Van body (cab on right, cargo bay on left!) */}
                <rect x="-74" y="-62" width="148" height="64" rx="7" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" opacity={isLoading ? 0.25 : 1} />
                {isLoading && (
                  /* Solid cab + upper frame + side wall cutaway so Raja visibly steps inside! */
                  <>
                    <rect x="16" y="-62" width="58" height="64" rx="7" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" />
                    <rect x="-74" y="-62" width="148" height="14" rx="4" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
                    <rect x="-74" y="-12" width="148" height="14" rx="3" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
                  </>
                )}
                {/* Windshield & Emerald Sanctuary Stripe */}
                <rect x="34" y="-52" width="32" height="20" rx="3" fill={night ? '#bae6fd' : '#334155'} stroke="#0f172a" strokeWidth="1.5" />
                <rect x="-74" y="-38" width={isLoading ? 90 : 148} height="15" fill="#10b981" />
                <text x={isLoading ? -12 : 0} y="-26" textAnchor="middle" fill="#052e16" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="10.5" letterSpacing="1.2">
                  {pageId === 'win-4' ? 'SECURED ✓' : 'RESCUE VAN'}
                </text>
                {/* Wheels */}
                <circle cx="-44" cy="4" r="10.5" fill="#18181b" stroke="#52525b" strokeWidth="2.5" />
                <circle cx="44" cy="4" r="10.5" fill="#18181b" stroke="#52525b" strokeWidth="2.5" />
                {/* Open wooden/steel loading ramp (closes up automatically in win-2!) */}
                {vanOpen && (
                  <g className={isLoading ? 'v-ramp-close' : ''}>
                    <line
                      x1="-74"
                      y1="-4"
                      x2="-128"
                      y2="12"
                      stroke="#94a3b8"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  </g>
                )}
                {/* Green SECURED badge pops once Raja is completely inside */}
                {isLoading && (
                  <g className="v-secured-pop" transform="translate(-8, -82)">
                    <rect x="-64" y="-16" width="128" height="24" rx="12" fill="#059669" stroke="#a7f3d0" strokeWidth="2" />
                    <text x="0" y="0" textAnchor="middle" fill="#ecfdf5" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="10.5" letterSpacing="1.2">
                      ✓ RAJA SECURED
                    </text>
                  </g>
                )}
              </g>
            );
          })()}

          {/* Branch snap lightning crack on intro-2 */}
          {isIncident && (
            <g>
              <path
                d="M170,130 L215,215 L195,222 L248,305"
                fill="none"
                stroke="#fde047"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle cx="242" cy="300" r="24" fill="#fb923c" opacity="0.55" className="v-alert-flash" />
            </g>
          )}

          {/* Shouting crowd silhouettes in intro-4 */}
          {pageId === 'intro-4' && (
            <g transform="translate(565, 326)">
              {[0, 28, 56].map((cx, i) => (
                <g key={i} className="v-bob" style={{ animationDelay: `${i * 0.25}s` }}>
                  <circle cx={cx} cy="-38" r="7" fill="#fbbf24" />
                  <rect x={cx - 6} y="-30" width="12" height="24" rx="4" fill="#38bdf8" />
                </g>
              ))}
              <circle cx="28" cy="-24" r="34" fill="none" stroke="#facc15" strokeWidth="2" opacity="0.6" className="v-alert-flash" />
            </g>
          )}

          {/* Armed Officer raised stop hand silhouette (zero graphic harm!) in lose-1 */}
          {pageId === 'lose-1' && (
            <g transform="translate(585, 336)">
              <circle cx="0" cy="-48" r="9" fill="#f5d0a9" />
              <rect x="-12" y="-58" width="24" height="7" rx="2" fill="#3b5a36" />
              <rect x="-11" y="-38" width="22" height="36" rx="5" fill="#466940" />
              <line x1="-10" y1="-32" x2="-30" y2="-52" stroke="#466940" strokeWidth="6" strokeLinecap="round" />
              <circle cx="-32" cy="-54" r="6" fill="#ef4444" className="v-alert-flash" />
            </g>
          )}

          {/* Blue Cooling Mist Trail in win-1 and intro-6 */}
          {(pageId === 'win-1' || pageId === 'intro-6') && (
            <g opacity="0.6">
              {[250, 320, 390, 460, 530, 600].map((mx, i) => (
                <ellipse
                  key={i}
                  cx={mx}
                  cy={352}
                  rx="42"
                  ry="12"
                  fill="#67e8f9"
                  className="v-bob"
                  style={{ animationDelay: `${i * 0.18}s`, opacity: 0.42 }}
                />
              ))}
            </g>
          )}

          {/* === ROAMING RAJA (outside zoo — realistic smaller scale!) === */}
          {(pageId === 'intro-4' || pageId === 'intro-5' || pageId === 'intro-6') && (
            <g className="v-roam">
              <TigerActor
                x={pageId === 'intro-6' ? 390 : 355}
                y={322}
                scale={pageId === 'intro-6' ? 0.50 : 0.58}
                pose="walking"
                variant={tigerVariant}
              />
            </g>
          )}

          {/* win-1: Raja calmly walks along cool mist trail RIGHT TO the open Rescue Van ramp! */}
          {pageId === 'win-1' && (
            <g className="v-stride">
              <TigerActor x={465} y={322} scale={0.54} pose="walking" variant={tigerVariant} />
            </g>
          )}

          {/* lose-1 / lose-2: realistic smaller tiger scale */}
          {pageId === 'lose-1' && (
            <g className="v-stride">
              <TigerActor x={355} y={320} scale={0.58} pose="walking" variant={tigerVariant} />
            </g>
          )}
          {pageId === 'lose-2' && (
            <g className="v-roam">
              <TigerActor x={430} y={322} scale={0.50} pose="walking" variant={tigerVariant} />
            </g>
          )}

          {/* Live Moving CHENNAI TRAFFIC: Red MTC City Buses + Yellow-Black Autos! */}
          <MtcBus
            y={420}
            dir="right"
            night={night}
            speedClass={pageId === 'intro-5' ? 'v-drive-right-fast' : 'v-drive-right'}
            delay={pageId === 'intro-1' ? '-2s' : '0s'}
          />
          <AutoRickshaw
            y={462}
            dir="left"
            night={night}
            speedClass={pageId === 'intro-5' ? 'v-drive-left-fast' : 'v-drive-left'}
            delay="-1.6s"
          />
          {(pageId === 'intro-5' || pageId === 'intro-6' || pageId === 'win-4') && (
            <AutoRickshaw y={422} dir="right" night={night} delay="-4.2s" scale={0.95} />
          )}
          {pageId === 'intro-3' && (
            <AutoRickshaw y={462} dir="right" night={night} staticX={690} scale={1.05} />
          )}

          {/* Swaying Coconut Palms framing both edges */}
          <CoconutPalm x={56} y={372} scale={1.12} delay="0s" />
          <CoconutPalm x={905} y={374} scale={1.16} delay="1.1s" />
          {(pageId === 'win-3' || pageId === 'win-4') && (
            <>
              <CoconutPalm x={165} y={368} scale={0.92} delay="0.6s" />
              <CoconutPalm x={800} y={366} scale={0.95} delay="1.8s" />
            </>
          )}

          {/* Subtle golden celebratory particles on Victory finale */}
          {pageId === 'win-4' &&
            [180, 290, 410, 540, 660, 770].map((px, i) => (
              <circle
                key={i}
                cx={px}
                cy={120 + (i % 3) * 45}
                r="6"
                fill={i % 2 === 0 ? '#c6f028' : '#ffd166'}
                className="v-bob"
                style={{ animationDelay: `${i * 0.22}s` }}
              />
            ))}
        </svg>
      </div>

      {/* Subtle cinema film vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 56%, rgba(0,0,0,0.52) 100%)',
        }}
      />

      {/* Rising Emergency Escape Alert Overlay (triggered on intro-3 escape!) */}
      {isEscapeAlert && <EscapeAlertOverlay />}

      {/* Subtle Rising Caution Pulse on intro-2 incident */}
      {isIncident && (
        <div className="absolute top-3 right-4 px-3 py-1 rounded-md border-2 border-amber-400 bg-amber-950/90 text-amber-300 font-display font-bold text-xs tracking-widest v-alert-flash">
          ⚠ GATE BREACH · CHECKING...
        </div>
      )}
    </div>
  );
};

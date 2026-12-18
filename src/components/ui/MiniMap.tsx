import React from 'react';
import { useGameStore } from '../../game/store';
import { MAZE_NODES, MAZE_SEGMENTS } from '../../game/worldData';

const W = 186;
const H = 96;

function toMap(x: number, z: number): [number, number] {
  // Full extended world x: [-58, 100], z: [-30, 32]
  return [((x + 58) / 158) * W, ((z + 30) / 62) * H];
}

export const MiniMap: React.FC = () => {
  const tiger = useGameStore((s) => s.tiger);
  const tools = useGameStore((s) => s.tools);
  const crowdsClearedIds = useGameStore((s) => s.crowdsClearedIds);
  const crowdsScatteredIds = useGameStore((s) => s.crowdsScatteredIds);
  const usedWaterIds = useGameStore((s) => s.usedWaterIds);
  const wildlifeVanished = useGameStore((s) => s.wildlifeVanished);
  const roadStatus = useGameStore((s) => s.roadStatus);

  const [tx, ty] = toMap(tiger.x, tiger.z);
  const [roadX] = toMap(0, 0);
  const [fx, fy] = toMap(50.5, 0);
  const [vanX, vanY] = toMap(94, 0);

  return (
    <div className="relative w-full h-[96px] rounded-lg overflow-hidden border border-limepulse/40 bg-[#07110d]">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
        {/* Central Highway */}
        <rect x={roadX - 5} y="0" width="10" height={H} fill="rgba(100,116,139,0.45)" />
        <line
          x1={roadX}
          y1="0"
          x2={roadX}
          y2={H}
          stroke={roadStatus.state === 'safe' ? '#4ade80' : '#facc15'}
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Wildlife Deer Reserve */}
        <rect
          x={fx - 9}
          y={fy - 10}
          width="18"
          height="20"
          rx="3"
          fill={wildlifeVanished ? 'rgba(74,222,128,0.18)' : 'rgba(250,204,21,0.22)'}
          stroke={wildlifeVanished ? '#4ade80' : '#facc15'}
          strokeWidth="0.9"
        />

        {/* All 3 Mazes */}
        {MAZE_SEGMENTS.map(([aId, bId], i) => {
          const a = MAZE_NODES[aId];
          const b = MAZE_NODES[bId];
          const [x1, y1] = toMap(a.x, a.z);
          const [x2, y2] = toMap(b.x, b.z);
          const isDead = Boolean(a.deadEndGroup || b.deadEndGroup);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isDead ? 'rgba(239,68,68,0.5)' : 'rgba(210,195,150,0.65)'}
              strokeWidth={isDead ? 1.5 : 2.0}
            />
          );
        })}

        {Object.values(MAZE_NODES).map((n) => {
          const [nx, ny] = toMap(n.x, n.z);
          if (n.isDeadEndTip) return <rect key={n.id} x={nx - 1.8} y={ny - 1.8} width="3.6" height="3.6" fill="#ef4444" />;
          if (n.hasCrowd) {
            const safe = crowdsClearedIds.includes(n.id);
            const scattered = crowdsScatteredIds.includes(n.id);
            return <circle key={n.id} cx={nx} cy={ny} r="3.1" fill={safe ? '#4ade80' : scattered ? '#ef4444' : '#f59e0b'} />;
          }
          if (n.hasWaterTrough) {
            return <circle key={n.id} cx={nx} cy={ny} r="2.7" fill={usedWaterIds.includes(n.id) ? '#64748b' : '#38bdf8'} />;
          }
          return null;
        })}

        {tools.map((t) => {
          const [px, py] = toMap(t.x, t.z);
          if (t.type === 'barricade') return <rect key={t.id} x={px - 2.3} y={py - 1.5} width="4.6" height="3" fill="#facc15" />;
          if (t.type === 'mist') return <circle key={t.id} cx={px} cy={py} r="3.4" fill="rgba(56,189,248,0.65)" />;
          return <circle key={t.id} cx={px} cy={py} r="4" fill="none" stroke="#c084fc" strokeWidth="1.2" />;
        })}

        <circle cx={vanX} cy={vanY} r="5.5" fill="rgba(74,222,128,0.3)" stroke="#c6f028" strokeWidth="1.2" />
        <circle cx={tx} cy={ty} r="3.6" fill="#fb923c" stroke="#111827" strokeWidth="1" />
      </svg>

      <div className="absolute bottom-0.5 left-1 text-[7px] font-display text-white/55">M1</div>
      <div className="absolute bottom-0.5 left-[37%] text-[7px] font-display text-white/70">ROAD</div>
      <div className="absolute bottom-0.5 left-[65%] text-[7px] font-display text-yellow-300">DEER</div>
      <div className="absolute bottom-0.5 right-1 text-[7px] font-display text-limepulse">VAN</div>
    </div>
  );
};

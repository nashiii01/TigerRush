import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Clock, RotateCcw, Sparkles, AlertTriangle } from 'lucide-react';
import { useGameStore } from '../../game/store';
import { gameAudio } from '../../game/audio';

type ColorId = 'green' | 'orange' | 'blue' | 'yellow';

interface PairDef {
  id: ColorId;
  label: string;
  emoji: string;
  hex: string;
  start: [number, number]; // [col, row]
  end: [number, number];
}

// 100% verified solvable 4x4 non-crossing Connect-the-Dots layout:
// Row 0: G G G O
// Row 1: B B G O
// Row 2: B Y Y O
// Row 3: B Y O O
const GRID_SIZE = 4;
const PAIRS: PairDef[] = [
  { id: 'green', label: 'Deer', emoji: '🦌', hex: '#4ade80', start: [0, 0], end: [2, 1] },
  { id: 'orange', label: 'Rabbit', emoji: '🐇', hex: '#fb923c', start: [3, 0], end: [2, 3] },
  { id: 'blue', label: 'Peacock', emoji: '🦚', hex: '#38bdf8', start: [1, 1], end: [0, 3] },
  { id: 'yellow', label: 'Songbird', emoji: '🐦', hex: '#facc15', start: [2, 2], end: [1, 3] },
];

type PathsState = Record<ColorId, Array<[number, number]>>;

function emptyPaths(): PathsState {
  return { green: [], orange: [], blue: [], yellow: [] };
}

function getEndpointPair(c: number, r: number): PairDef | null {
  return (
    PAIRS.find(
      (p) => (p.start[0] === c && p.start[1] === r) || (p.end[0] === c && p.end[1] === r)
    ) ?? null
  );
}

function isPairComplete(pair: PairDef, path: Array<[number, number]>): boolean {
  if (path.length < 2) return false;
  const first = path[0];
  const last = path[path.length - 1];
  const forward =
    first[0] === pair.start[0] &&
    first[1] === pair.start[1] &&
    last[0] === pair.end[0] &&
    last[1] === pair.end[1];
  const reverse =
    first[0] === pair.end[0] &&
    first[1] === pair.end[1] &&
    last[0] === pair.start[0] &&
    last[1] === pair.start[1];
  return forward || reverse;
}

function cellCenterPct(val: number): number {
  return ((val + 0.5) / GRID_SIZE) * 100;
}

export const ForestConnectPuzzle: React.FC = () => {
  const completeForestPuzzle = useGameStore((s) => s.completeForestPuzzle);
  const paused = useGameStore((s) => s.paused);

  const [paths, setPaths] = useState<PathsState>(emptyPaths);
  const [selectedColor, setSelectedColor] = useState<ColorId | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45);
  const [status, setStatus] = useState<'playing' | 'won' | 'timeout'>('playing');

  const finishedRef = useRef(false);
  const selectedColorRef = useRef<ColorId | null>(null);
  const isDraggingRef = useRef(false);

  selectedColorRef.current = selectedColor;
  isDraggingRef.current = isDragging;

  // Countdown timer (45s so mouse & mobile players have a fair, fun window)
  useEffect(() => {
    if (paused || status !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          window.clearInterval(timer);
          if (!finishedRef.current) {
            finishedRef.current = true;
            setStatus('timeout');
            gameAudio.playAlert();
            window.setTimeout(() => completeForestPuzzle(false), 1100);
          }
          return 0;
        }
        return Math.max(0, prev - 0.1);
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [paused, status, completeForestPuzzle]);

  // Check win whenever paths update
  useEffect(() => {
    if (status !== 'playing' || finishedRef.current) return;
    const allDone = PAIRS.every((pair) => isPairComplete(pair, paths[pair.id]));
    if (allDone) {
      finishedRef.current = true;
      setStatus('won');
      setSelectedColor(null);
      setIsDragging(false);
      gameAudio.playVictory();
      window.setTimeout(() => completeForestPuzzle(true), 1000);
    }
  }, [paths, status, completeForestPuzzle]);

  const getCellOwner = useCallback((c: number, r: number, src: PathsState): ColorId | null => {
    for (const pair of PAIRS) {
      if (src[pair.id].some(([px, py]) => px === c && py === r)) return pair.id;
    }
    return null;
  }, []);

  const extendPath = useCallback(
    (color: ColorId, c: number, r: number) => {
      if (status !== 'playing' || paused) return;
      setPaths((prev) => {
        const curPath = prev[color];
        if (curPath.length === 0) return prev;
        const last = curPath[curPath.length - 1];
        if (last[0] === c && last[1] === r) return prev;

        // Allow only orthogonal single-step moves
        const manhattan = Math.abs(last[0] - c) + Math.abs(last[1] - r);
        if (manhattan !== 1) return prev;

        // Backtracking along own path trims cleanly
        const existingIdx = curPath.findIndex(([px, py]) => px === c && py === r);
        if (existingIdx !== -1) {
          return { ...prev, [color]: curPath.slice(0, existingIdx + 1) };
        }

        // Do not step onto another color's endpoint dot
        const ep = getEndpointPair(c, r);
        if (ep && ep.id !== color) return prev;

        // Erase intersecting segment of another color if player crosses it
        const next: PathsState = {
          green: [...prev.green],
          orange: [...prev.orange],
          blue: [...prev.blue],
          yellow: [...prev.yellow],
        };
        for (const pair of PAIRS) {
          if (pair.id === color) continue;
          const hitIdx = next[pair.id].findIndex(([px, py]) => px === c && py === r);
          if (hitIdx !== -1) {
            next[pair.id] = next[pair.id].slice(0, hitIdx);
          }
        }

        const pairDef = PAIRS.find((p) => p.id === color)!;
        // Don't extend past completed endpoint
        if (isPairComplete(pairDef, curPath)) return prev;

        const updated: Array<[number, number]> = [...curPath, [c, r]];
        next[color] = updated;

        if (isPairComplete(pairDef, updated)) {
          gameAudio.playScan();
          window.setTimeout(() => {
            setSelectedColor(null);
            setIsDragging(false);
          }, 0);
        }
        return next;
      });
    },
    [paused, status]
  );

  // Stop dragging cleanly on pointerup (keep selectedColor for click-by-click mode!)
  useEffect(() => {
    const onUp = () => {
      setIsDragging(false);
    };
    const onMove = (e: PointerEvent) => {
      if (!isDraggingRef.current || !selectedColorRef.current) return;
      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const cellEl = el?.closest('[data-cell]') as HTMLElement | null;
      if (!cellEl) return;
      const raw = cellEl.getAttribute('data-cell');
      if (!raw) return;
      const [cs, rs] = raw.split(',');
      const c = Number(cs);
      const r = Number(rs);
      if (Number.isInteger(c) && Number.isInteger(r)) {
        extendPath(selectedColorRef.current, c, r);
      }
    };
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
    };
  }, [extendPath]);

  const handleCellPointerDown = (e: React.PointerEvent, c: number, r: number) => {
    e.preventDefault();
    if (status !== 'playing' || paused) return;
    gameAudio.unlock();

    const ep = getEndpointPair(c, r);
    const active = selectedColor;

    // 1. If an active color is selected and user clicks an adjacent empty/matching cell (click-to-connect!)
    if (active && (!ep || ep.id === active)) {
      const curPath = paths[active];
      if (curPath.length > 0 && !isPairComplete(PAIRS.find((p) => p.id === active)!, curPath)) {
        const last = curPath[curPath.length - 1];
        if (Math.abs(last[0] - c) + Math.abs(last[1] - r) === 1) {
          gameAudio.playClick();
          extendPath(active, c, r);
          setIsDragging(true);
          return;
        }
      }
    }

    // 2. Starting fresh from an animal endpoint dot
    if (ep) {
      gameAudio.playClick();
      setPaths((prev) => ({ ...prev, [ep.id]: [[c, r]] }));
      setSelectedColor(ep.id);
      setIsDragging(true);
      return;
    }

    // 3. Resume drawing from an existing colored line cell
    const owner = getCellOwner(c, r, paths);
    if (owner) {
      const idx = paths[owner].findIndex(([px, py]) => px === c && py === r);
      setPaths((prev) => ({ ...prev, [owner]: prev[owner].slice(0, idx + 1) }));
      setSelectedColor(owner);
      setIsDragging(true);
    }
  };

  const completedCount = PAIRS.filter((p) => isPairComplete(p, paths[p.id])).length;
  const urgent = timeLeft <= 10;

  return (
    <div className="fixed inset-0 z-40 pointer-events-auto flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md tac-panel rounded-2xl p-5 sm:p-6 border-2 border-emerald-400 shadow-[0_0_50px_rgba(74,222,128,0.28)] anim-panel-pop">
        {/* Header */}
        <div className="text-center mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-display font-bold text-[10px] tracking-[0.2em] mb-1.5">
            WILDLIFE FOREST RESERVE
          </div>
          <h2 className="font-comic text-3xl sm:text-4xl text-white tracking-wider leading-none">
            🦌 RESCUE THE ANIMALS!
          </h2>
          <p className="text-xs font-display text-white/75 mt-1">
            <strong>Drag or tap step-by-step</strong> between matching animal pairs!
          </p>
        </div>

        {/* Countdown + Progress */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs font-display font-bold mb-1">
            <span className={`flex items-center gap-1 ${urgent ? 'text-red-400 animate-pulse' : 'text-limepulse'}`}>
              <Clock className="w-4 h-4" />
              {Math.ceil(timeLeft)}s LEFT
            </span>
            <span className="text-emerald-300">
              {completedCount} / {PAIRS.length} CONNECTED
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-100"
              style={{
                width: `${(timeLeft / 45) * 100}%`,
                backgroundColor: urgent ? '#ef4444' : '#4ade80',
              }}
            />
          </div>
        </div>

        {/* Interactive 4x4 Grid + Glowing SVG Pipe Overlay */}
        <div className="relative max-w-[308px] mx-auto p-2.5 rounded-xl bg-[#06120d] border border-white/15 select-none touch-none">
          {/* Smooth glowing SVG lines connecting dots */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-2.5 w-[calc(100%-20px)] h-[calc(100%-20px)] pointer-events-none z-10"
          >
            {PAIRS.map((pair) => {
              const pts = paths[pair.id];
              if (pts.length < 2) return null;
              const d = pts
                .map(([cx, cy], idx) => `${idx === 0 ? 'M' : 'L'} ${cellCenterPct(cx)} ${cellCenterPct(cy)}`)
                .join(' ');
              const complete = isPairComplete(pair, pts);
              return (
                <path
                  key={pair.id}
                  d={d}
                  fill="none"
                  stroke={pair.hex}
                  strokeWidth={complete ? 8.5 : 7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={complete ? 0.95 : 0.78}
                />
              );
            })}
          </svg>

          <div className="relative z-20 grid grid-cols-4 gap-2">
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
              const c = i % GRID_SIZE;
              const r = Math.floor(i / GRID_SIZE);
              const ep = getEndpointPair(c, r);
              const ownerId = getCellOwner(c, r, paths);
              const ownerPair = ownerId ? PAIRS.find((p) => p.id === ownerId) : null;
              const complete = ep ? isPairComplete(ep, paths[ep.id]) : false;

              // Highlight valid next step cells when a color is selected!
              let isNextHint = false;
              if (selectedColor && !complete) {
                const curPath = paths[selectedColor];
                if (curPath.length > 0 && !isPairComplete(PAIRS.find((p) => p.id === selectedColor)!, curPath)) {
                  const last = curPath[curPath.length - 1];
                  const adj = Math.abs(last[0] - c) + Math.abs(last[1] - r) === 1;
                  const notOtherEp = !ep || ep.id === selectedColor;
                  isNextHint = adj && notOtherEp;
                }
              }

              return (
                <div
                  key={`${c}-${r}`}
                  data-cell={`${c},${r}`}
                  onPointerDown={(e) => handleCellPointerDown(e, c, r)}
                  className="aspect-square rounded-lg border flex items-center justify-center cursor-pointer transition-all relative"
                  style={{
                    borderColor: isNextHint
                      ? PAIRS.find((p) => p.id === selectedColor)?.hex
                      : ownerPair
                      ? ownerPair.hex
                      : 'rgba(255,255,255,0.14)',
                    backgroundColor: ownerPair
                      ? `${ownerPair.hex}26`
                      : isNextHint
                      ? 'rgba(255,255,255,0.10)'
                      : 'rgba(255,255,255,0.03)',
                    boxShadow: complete
                      ? `0 0 14px ${ownerPair?.hex}88`
                      : isNextHint
                      ? `inset 0 0 10px ${PAIRS.find((p) => p.id === selectedColor)?.hex}55`
                      : undefined,
                  }}
                >
                  {ep && (
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center text-2xl border-2 shadow-lg transition-transform ${
                        selectedColor === ep.id && !complete ? 'scale-110 ring-2 ring-white/80' : ''
                      }`}
                      style={{
                        backgroundColor: `${ep.hex}dd`,
                        borderColor: complete ? '#ffffff' : ep.hex,
                      }}
                    >
                      {ep.emoji}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Controls */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5 text-[10px] font-display">
            {PAIRS.map((p) => {
              const done = isPairComplete(p, paths[p.id]);
              return (
                <span
                  key={p.id}
                  className={`px-2 py-0.5 rounded border ${
                    done
                      ? 'border-limepulse bg-limepulse/20 text-limepulse'
                      : 'border-white/15 text-white/65'
                  }`}
                >
                  {done ? '✓ ' : ''}
                  {p.emoji} {p.label}
                </span>
              );
            })}
          </div>
          <button
            onClick={() => {
              gameAudio.playClick();
              setPaths(emptyPaths());
              setSelectedColor(null);
              setIsDragging(false);
            }}
            className="tac-btn flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-display font-bold text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            RESET
          </button>
        </div>

        {status !== 'playing' && (
          <div
            className={`mt-4 rounded-xl px-4 py-2.5 border text-center font-display font-bold text-sm flex items-center justify-center gap-2 ${
              status === 'won'
                ? 'bg-emerald-950/90 border-limepulse text-limepulse'
                : 'bg-red-950/90 border-red-400 text-red-200'
            }`}
          >
            {status === 'won' ? (
              <>
                <Sparkles className="w-4 h-4" />
                ALL ANIMALS SAFELY CLEARED! +150 BONUS PTS!
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4" />
                TIME UP — ANIMALS STILL IN DANGER!
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

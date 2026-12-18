import React, { useEffect, useRef, useState } from 'react';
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

// 100% verified solvable 4x4 non-crossing Connect-the-Dots tiling:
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

function getEndpointColor(c: number, r: number): PairDef | null {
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
  const sMatch = (first[0] === pair.start[0] && first[1] === pair.start[1] && last[0] === pair.end[0] && last[1] === pair.end[1]);
  const rMatch = (first[0] === pair.end[0] && first[1] === pair.end[1] && last[0] === pair.start[0] && last[1] === pair.start[1]);
  return sMatch || rMatch;
}

export const ForestConnectPuzzle: React.FC = () => {
  const completeForestPuzzle = useGameStore((s) => s.completeForestPuzzle);
  const paused = useGameStore((s) => s.paused);

  const [paths, setPaths] = useState<PathsState>(emptyPaths);
  const [drawingColor, setDrawingColor] = useState<ColorId | null>(null);
  const [timeLeft, setTimeLeft] = useState(40);
  const [status, setStatus] = useState<'playing' | 'won' | 'timeout'>('playing');
  const finishedRef = useRef(false);

  // 40-second puzzle countdown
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

  // Check completion whenever paths update
  useEffect(() => {
    if (status !== 'playing' || finishedRef.current) return;
    const allDone = PAIRS.every((pair) => isPairComplete(pair, paths[pair.id]));
    if (allDone) {
      finishedRef.current = true;
      setStatus('won');
      gameAudio.playVictory();
      window.setTimeout(() => completeForestPuzzle(true), 1000);
    }
  }, [paths, status, completeForestPuzzle]);

  // Stop drag on mouse up anywhere
  useEffect(() => {
    const onUp = () => setDrawingColor(null);
    window.addEventListener('pointerup', onUp);
    return () => window.removeEventListener('pointerup', onUp);
  }, []);

  const getCellOwner = (c: number, r: number, src: PathsState): ColorId | null => {
    for (const pair of PAIRS) {
      if (src[pair.id].some(([px, py]) => px === c && py === r)) return pair.id;
    }
    return null;
  };

  const startOrSelectCell = (c: number, r: number) => {
    if (status !== 'playing' || paused) return;
    gameAudio.unlock();
    const ep = getEndpointColor(c, r);
    if (ep) {
      gameAudio.playClick();
      setPaths((prev) => ({ ...prev, [ep.id]: [[c, r]] }));
      setDrawingColor(ep.id);
      return;
    }
    // If clicking an existing active path tail, resume drawing from it
    const owner = getCellOwner(c, r, paths);
    if (owner) {
      const idx = paths[owner].findIndex(([px, py]) => px === c && py === r);
      setPaths((prev) => ({ ...prev, [owner]: prev[owner].slice(0, idx + 1) }));
      setDrawingColor(owner);
    }
  };

  const extendToCell = (c: number, r: number) => {
    if (!drawingColor || status !== 'playing' || paused) return;

    setPaths((prev) => {
      const curPath = prev[drawingColor];
      if (curPath.length === 0) return prev;
      const last = curPath[curPath.length - 1];
      if (last[0] === c && last[1] === r) return prev;

      // Must be orthogonally adjacent
      const dist = Math.abs(last[0] - c) + Math.abs(last[1] - r);
      if (dist !== 1) return prev;

      // Backtracking inside own path
      const existingIdx = curPath.findIndex(([px, py]) => px === c && py === r);
      if (existingIdx !== -1) {
        return { ...prev, [drawingColor]: curPath.slice(0, existingIdx + 1) };
      }

      // Block crossing another color's endpoint
      const ep = getEndpointColor(c, r);
      if (ep && ep.id !== drawingColor) return prev;

      // Clear any other color's line if we overlap an interior cell (not endpoint)
      const next: PathsState = { ...prev };
      for (const pair of PAIRS) {
        if (pair.id === drawingColor) continue;
        const hitIdx = next[pair.id].findIndex(([px, py]) => px === c && py === r);
        if (hitIdx !== -1) {
          next[pair.id] = next[pair.id].slice(0, hitIdx);
        }
      }

      // If this completes the pair, lock & stop dragging automatically!
      const newPath: Array<[number, number]> = [...curPath, [c, r]];
      next[drawingColor] = newPath;
      const pairDef = PAIRS.find((p) => p.id === drawingColor)!;
      if (isPairComplete(pairDef, newPath)) {
        gameAudio.playScan();
        window.setTimeout(() => setDrawingColor(null), 0);
      }
      return next;
    });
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
            Drag to connect matching colors so the deer &amp; animals vanish safely before Raja enters!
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
                width: `${(timeLeft / 40) * 100}%`,
                backgroundColor: urgent ? '#ef4444' : '#4ade80',
              }}
            />
          </div>
        </div>

        {/* Interactive 4x4 Color Connect Grid */}
        <div
          className="relative grid grid-cols-4 gap-2 max-w-[300px] mx-auto p-3 rounded-xl bg-[#06120d] border border-white/15 select-none touch-none"
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const c = i % GRID_SIZE;
            const r = Math.floor(i / GRID_SIZE);
            const ep = getEndpointColor(c, r);
            const ownerId = getCellOwner(c, r, paths);
            const ownerPair = ownerId ? PAIRS.find((p) => p.id === ownerId) : null;
            const done = ep ? isPairComplete(ep, paths[ep.id]) : false;

            return (
              <div
                key={`${c}-${r}`}
                onPointerDown={(e) => {
                  e.preventDefault();
                  startOrSelectCell(c, r);
                }}
                onPointerEnter={() => extendToCell(c, r)}
                onClick={() => {
                  if (drawingColor) extendToCell(c, r);
                }}
                className="aspect-square rounded-lg border flex items-center justify-center cursor-pointer transition-all relative overflow-hidden"
                style={{
                  borderColor: ownerPair ? ownerPair.hex : 'rgba(255,255,255,0.14)',
                  backgroundColor: ownerPair
                    ? `${ownerPair.hex}38`
                    : 'rgba(255,255,255,0.04)',
                  boxShadow: done ? `0 0 14px ${ownerPair?.hex}88` : undefined,
                }}
              >
                {ep ? (
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-2xl border-2 shadow-lg"
                    style={{
                      backgroundColor: `${ep.hex}44`,
                      borderColor: ep.hex,
                    }}
                  >
                    {ep.emoji}
                  </div>
                ) : ownerPair ? (
                  <div
                    className="w-5 h-5 rounded-full"
                    style={{ backgroundColor: ownerPair.hex }}
                  />
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Footer Controls */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5 text-[10px] font-display">
            {PAIRS.map((p) => (
              <span
                key={p.id}
                className={`px-2 py-0.5 rounded border ${
                  isPairComplete(p, paths[p.id])
                    ? 'border-limepulse bg-limepulse/20 text-limepulse'
                    : 'border-white/15 text-white/65'
                }`}
              >
                {p.emoji} {p.label}
              </span>
            ))}
          </div>
          <button
            onClick={() => {
              gameAudio.playClick();
              setPaths(emptyPaths());
              setDrawingColor(null);
            }}
            className="tac-btn flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-display font-bold text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            RESET
          </button>
        </div>

        {/* Outcome Banner */}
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

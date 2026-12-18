import React, { useEffect, useRef, useState } from 'react';
import { Clock, Trophy, AlertTriangle } from 'lucide-react';
import { useGameStore } from '../../game/store';
import { gameAudio } from '../../game/audio';

type Cell = null | 'player' | 'cpu';

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board: Cell[]): { winner: Cell; line: number[] | null } {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return { winner: null, line: null };
}

function findStrategicMove(board: Cell[], target: 'cpu' | 'player'): number | null {
  for (const [a, b, c] of WIN_LINES) {
    const vals = [board[a], board[b], board[c]];
    const countTarget = vals.filter((v) => v === target).length;
    const countEmpty = vals.filter((v) => v === null).length;
    if (countTarget === 2 && countEmpty === 1) {
      if (board[a] === null) return a;
      if (board[b] === null) return b;
      if (board[c] === null) return c;
    }
  }
  return null;
}

function pickCpuMove(board: Cell[]): number {
  const empty = board.map((v, i) => (v === null ? i : -1)).filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  // 1. Always take an immediate winning move if available
  const winMove = findStrategicMove(board, 'cpu');
  if (winMove !== null && Math.random() < 0.85) return winMove;

  // 2. Fairly block player ~55% of the time so skilled play wins reliably within 15s
  const blockMove = findStrategicMove(board, 'player');
  if (blockMove !== null && Math.random() < 0.55) return blockMove;

  // 3. Mild preference for center/corners or random
  if (board[4] === null && Math.random() < 0.5) return 4;
  return empty[Math.floor(Math.random() * empty.length)];
}

export const TicTacToeCrossing: React.FC = () => {
  const completeCrossingChallenge = useGameStore((s) => s.completeCrossingChallenge);
  const paused = useGameStore((s) => s.paused);

  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<'player' | 'cpu'>('player');
  const [timeLeft, setTimeLeft] = useState(15);
  const [result, setResult] = useState<'playing' | 'win' | 'lose' | 'timeout' | 'draw'>('playing');
  const [winLine, setWinLine] = useState<number[] | null>(null);
  const finishedRef = useRef(false);

  // 15-second countdown timer
  useEffect(() => {
    if (paused || result === 'win' || result === 'lose' || result === 'timeout' || result === 'draw') return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          window.clearInterval(timer);
          if (!finishedRef.current) {
            finishedRef.current = true;
            setResult('timeout');
            gameAudio.playAlert();
            window.setTimeout(() => completeCrossingChallenge(false), 1100);
          }
          return 0;
        }
        return Math.max(0, prev - 0.1);
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, [paused, result, completeCrossingChallenge]);

  // Computer move delay
  useEffect(() => {
    if (turn !== 'cpu' || result !== 'playing' || paused) return;

    const cpuTimeout = window.setTimeout(() => {
      const idx = pickCpuMove(board);
      if (idx === -1) return;

      const next = [...board];
      next[idx] = 'cpu';
      setBoard(next);
      gameAudio.playClick();

      const check = checkWinner(next);
      if (check.winner === 'cpu') {
        finishedRef.current = true;
        setWinLine(check.line);
        setResult('lose');
        gameAudio.playAlert();
        window.setTimeout(() => completeCrossingChallenge(false), 1150);
        return;
      }

      if (next.every((c) => c !== null)) {
        finishedRef.current = true;
        setResult('draw');
        gameAudio.playScan();
        window.setTimeout(() => completeCrossingChallenge(true), 950);
        return;
      }

      setTurn('player');
    }, 420);

    return () => window.clearTimeout(cpuTimeout);
  }, [turn, board, result, paused, completeCrossingChallenge]);

  const handleCellClick = (idx: number) => {
    if (paused || result !== 'playing' || turn !== 'player' || board[idx] !== null) return;
    gameAudio.unlock();
    gameAudio.playClick();

    const next = [...board];
    next[idx] = 'player';
    setBoard(next);

    const check = checkWinner(next);
    if (check.winner === 'player') {
      finishedRef.current = true;
      setWinLine(check.line);
      setResult('win');
      gameAudio.playVictory();
      window.setTimeout(() => completeCrossingChallenge(true), 950);
      return;
    }

    if (next.every((c) => c !== null)) {
      finishedRef.current = true;
      setResult('draw');
      gameAudio.playScan();
      window.setTimeout(() => completeCrossingChallenge(true), 950);
      return;
    }

    setTurn('cpu');
  };

  const timerPct = (timeLeft / 15) * 100;
  const urgent = timeLeft <= 5;

  return (
    <div className="fixed inset-0 z-40 pointer-events-auto flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md tac-panel rounded-2xl p-5 sm:p-6 border-2 border-limepulse shadow-[0_0_50px_rgba(198,240,40,0.28)] anim-panel-pop">
        {/* Header */}
        <div className="text-center mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-limepulse/20 border border-limepulse/50 text-limepulse font-display font-bold text-[10px] tracking-[0.2em] mb-1.5">
            MAIN ROAD CROSSING CHALLENGE
          </div>
          <h2 className="font-comic text-3xl sm:text-4xl text-white tracking-wider leading-none">
            🥩 BEAT CPU TO CROSS!
          </h2>
          <p className="text-xs font-display text-white/75 mt-1">
            Win or draw (<span className="text-base">🥩</span> vs <span className="text-base">🍗</span>) within 15s to cross! Only losing stops the game.
          </p>
        </div>

        {/* 15s Countdown Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs font-display font-bold mb-1">
            <span className={`flex items-center gap-1 ${urgent ? 'text-red-400 animate-pulse' : 'text-limepulse'}`}>
              <Clock className="w-4 h-4" />
              {timeLeft.toFixed(1)}s LEFT
            </span>
            <span className="text-white/70">
              {result === 'playing'
                ? turn === 'player'
                  ? 'YOUR TURN (🥩)'
                  : 'CPU THINKING (🍗)...'
                : result === 'win'
                ? 'YOU WIN!'
                : result === 'draw'
                ? 'DRAW — YOU PASS!'
                : result === 'timeout'
                ? 'TIME UP!'
                : 'CPU WINS!'}
            </span>
          </div>
          <div className="h-3 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-100"
              style={{
                width: `${timerPct}%`,
                backgroundColor: urgent ? '#ef4444' : timeLeft <= 9 ? '#facc15' : '#c6f028',
              }}
            />
          </div>
        </div>

        {/* Legend Pills */}
        <div className="flex items-center justify-center gap-3 mb-4 text-xs font-display font-bold">
          <div className={`px-3 py-1 rounded-lg border ${turn === 'player' && result === 'playing' ? 'border-limepulse bg-limepulse/20 text-limepulse' : 'border-white/15 bg-white/5 text-white/75'}`}>
            🥩 YOU
          </div>
          <span className="text-white/40">VS</span>
          <div className={`px-3 py-1 rounded-lg border ${turn === 'cpu' && result === 'playing' ? 'border-amber-400 bg-amber-500/20 text-amber-200' : 'border-white/15 bg-white/5 text-white/75'}`}>
            🍗 CPU
          </div>
        </div>

        {/* 3x3 Meat Tic-Tac-Toe Grid */}
        <div className="grid grid-cols-3 gap-2.5 max-w-[300px] mx-auto">
          {board.map((cell, i) => {
            const isWinCell = winLine?.includes(i);
            return (
              <button
                key={i}
                onClick={() => handleCellClick(i)}
                disabled={cell !== null || turn !== 'player' || result !== 'playing'}
                className={`aspect-square rounded-xl border-2 text-4xl sm:text-5xl flex items-center justify-center transition-all ${
                  isWinCell
                    ? result === 'win'
                      ? 'bg-emerald-500/35 border-limepulse scale-105 shadow-[0_0_24px_rgba(198,240,40,0.8)]'
                      : 'bg-red-500/35 border-red-400 scale-105'
                    : cell === null && turn === 'player' && result === 'playing'
                    ? 'bg-white/5 border-white/20 hover:border-limepulse hover:bg-limepulse/10 cursor-pointer'
                    : 'bg-black/35 border-white/10 cursor-default'
                }`}
              >
                {cell === 'player' ? '🥩' : cell === 'cpu' ? '🍗' : ''}
              </button>
            );
          })}
        </div>

        {/* Outcome Banner */}
        {result !== 'playing' && (
          <div
            className={`mt-4 rounded-xl px-4 py-2.5 border text-center font-display font-bold text-sm flex items-center justify-center gap-2 ${
              result === 'win' || result === 'draw'
                ? 'bg-emerald-950/90 border-limepulse text-limepulse'
                : 'bg-red-950/90 border-red-400 text-red-200'
            }`}
          >
            {result === 'win' ? (
              <>
                <Trophy className="w-4 h-4" />
                CROSSING UNLOCKED! RAJA IS CROSSING!
              </>
            ) : result === 'draw' ? (
              <>
                <Trophy className="w-4 h-4" />
                IT’S A DRAW — RAJA CAN CROSS!
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4" />
                {result === 'timeout' ? 'TIME EXPIRED — MISSION FAILED!' : 'CPU WINS — MISSION FAILED!'}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

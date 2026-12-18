import type { LeaderboardEntry } from './types';

const STORAGE_KEY = 'tiger-rush-leaderboard-v1';

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, 5);
  } catch {
    return [];
  }
}

export function saveWinningRun(entry: Omit<LeaderboardEntry, 'id' | 'date'>): {
  board: LeaderboardEntry[];
  isNewBestScore: boolean;
  isNewFastestTime: boolean;
} {
  const prev = loadLeaderboard();
  const prevBestScore = prev.length > 0 ? Math.max(...prev.map((e) => e.score)) : -1;
  const prevBestTime = prev.length > 0 ? Math.min(...prev.map((e) => e.elapsedTime)) : Infinity;

  const isNewBestScore = entry.score > prevBestScore;
  const isNewFastestTime = entry.elapsedTime < prevBestTime;

  const now = new Date();
  const newItem: LeaderboardEntry = {
    ...entry,
    id: `run-${Date.now()}`,
    date: `${now.getDate()}/${now.getMonth() + 1}`,
  };

  const next = [...prev, newItem]
    .sort((a, b) => b.score - a.score || a.elapsedTime - b.elapsedTime)
    .slice(0, 5);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }

  return { board: next, isNewBestScore, isNewFastestTime };
}

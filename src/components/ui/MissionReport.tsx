import React from 'react';
import { Award, Clock, HeartPulse, ShieldAlert, Droplets, RotateCcw, Home, CheckCircle2, XCircle, AlertTriangle, Trophy } from 'lucide-react';
import { useGameStore } from '../../game/store';

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const r = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export const MissionReport: React.FC = () => {
  const metrics = useGameStore((s) => s.metrics);
  const won = useGameStore((s) => s.won);
  const lossReason = useGameStore((s) => s.lossReason);
  const leaderboard = useGameStore((s) => s.leaderboard);
  const restartMission = useGameStore((s) => s.restartMission);
  const setScreen = useGameStore((s) => s.setScreen);

  if (!metrics) return null;

  const reasonLabels: Record<string, string> = {
    time: 'TIME EXPIRED (3:00)',
    stress: 'TIGER STRESS REACHED 100%',
    crossing_failed: 'FAILED THE 15s ROAD CROSSING TIC-TAC-TOE',
    person_attacked: 'OFFICER INTERVENED — BYSTANDER CORNERED',
    wildlife_timeout: 'FAILED TO CLEAR THE WILDLIFE RESERVE IN TIME',
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#060b09] p-4 overflow-y-auto">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: won
            ? 'radial-gradient(circle at 50% 25%, rgba(74,222,128,0.18), rgba(5,10,8,0.98) 70%)'
            : 'radial-gradient(circle at 50% 25%, rgba(239,68,68,0.18), rgba(5,10,8,0.98) 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-3xl tac-panel rounded-2xl p-6 sm:p-8 text-white anim-panel-pop my-auto">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4 mb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <div className={`inline-flex items-center gap-1.5 text-xs font-display font-bold tracking-[0.2em] px-3 py-1 rounded-full ${
                won ? 'bg-emerald-500/20 text-limepulse border border-limepulse/40' : 'bg-red-500/20 text-red-300 border border-red-400/40'
              }`}>
                {won ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                {won ? 'MISSION SUCCESSFUL' : 'MISSION FAILED'}
              </div>
              {metrics.isNewBestScore && (
                <span className="px-2.5 py-1 rounded-full bg-amber-400 text-[#1c1404] font-display font-bold text-[10px] tracking-wider">
                  🏆 NEW BEST SCORE!
                </span>
              )}
              {metrics.isNewFastestTime && (
                <span className="px-2.5 py-1 rounded-full bg-sky-400 text-[#071822] font-display font-bold text-[10px] tracking-wider">
                  ⚡ FASTEST TIME!
                </span>
              )}
            </div>
            <h1 className="font-comic text-4xl sm:text-5xl tracking-wide text-white leading-none">
              OPERATION REPORT
            </h1>
            <p className="text-xs sm:text-sm font-display tracking-widest text-white/65 mt-1.5">
              {won
                ? 'NO HARM. ALL STRATEGY. RAJA REACHED THE RESCUE VAN.'
                : reasonLabels[lossReason ?? ''] ?? 'MISSION INTERRUPTED'}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center w-20 h-20 rounded-xl border-2 border-limepulse bg-limepulse/10 shadow-[0_0_24px_rgba(198,240,40,0.25)]">
            <Award className="w-4 h-4 text-limepulse mb-0.5" />
            <span className="font-comic text-4xl leading-none text-limepulse">{metrics.rating}</span>
            <span className="text-[8px] font-display tracking-widest text-white/65">RATING</span>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-display text-white/60">
              <Award className="w-3.5 h-3.5 text-amber-300" /> SCORE
            </div>
            <div className="font-display font-bold text-2xl mt-1 text-limepulse">{metrics.finalScore}</div>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-display text-white/60">
              <Clock className="w-3.5 h-3.5 text-sky-300" /> TIME
            </div>
            <div className="font-display font-bold text-2xl mt-1">{formatTime(metrics.elapsedTime)}</div>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-display text-white/60">
              <HeartPulse className="w-3.5 h-3.5 text-amber-400" /> STRESS
            </div>
            <div className={`font-display font-bold text-2xl mt-1 ${metrics.finalStress >= 70 ? 'text-red-400' : 'text-emerald-300'}`}>
              {metrics.finalStress}%
            </div>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-display text-white/60">
              <Droplets className="w-3.5 h-3.5 text-sky-300" /> WATER STOPS
            </div>
            <div className="font-display font-bold text-2xl mt-1 text-sky-300">{metrics.waterStopsUsed}</div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="grid sm:grid-cols-2 gap-3 text-xs mb-4">
          <div className="rounded-xl bg-black/35 border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-white/65">Tools Used (max 3 each)</span>
              <span className="font-display font-bold text-white">
                {metrics.barricadesPlaced}/3 B · {metrics.mistPlaced}/3 M · {metrics.soundsPlaced}/3 S
              </span>
            </div>
            <div className="flex justify-between">
              <span className="flex items-center gap-1 text-white/65"><ShieldAlert className="w-3 h-3 text-yellow-300" /> Early Blocks</span>
              <span className="font-display font-bold text-limepulse">{metrics.earlyBarricades}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/65">Spent / Bonus Pts</span>
              <span className="font-display font-bold text-amber-300">
                -{metrics.pointsSpent} / +{metrics.pointsBonus}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-black/35 border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-white/65">Crowds Diverted Safely</span>
              <span className="font-display font-bold text-emerald-300">{metrics.crowdsAvoided}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/65">Bystanders Saved / Scattered</span>
              <span className="font-display font-bold text-emerald-300">
                {metrics.peopleSaved} Saved · {metrics.crowdsScattered} Scattered
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/65">Wildlife Reserve Rescued</span>
              <span className={`font-display font-bold ${metrics.wildlifeRescued ? 'text-limepulse' : 'text-amber-300'}`}>
                {metrics.wildlifeRescued ? 'YES (+150)' : 'NO'}
              </span>
            </div>
          </div>
        </div>

        {/* Local Best Score Leaderboard */}
        {leaderboard.length > 0 && (
          <div className="rounded-xl bg-black/45 border border-amber-400/25 p-3.5 mb-4">
            <div className="flex items-center gap-1.5 text-[11px] font-display font-bold tracking-widest text-amber-300 mb-2">
              <Trophy className="w-3.5 h-3.5" /> LOCAL LEADERBOARD · TOP RUNS
            </div>
            <div className="space-y-1 text-xs font-display">
              {leaderboard.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between px-2.5 py-1 rounded bg-white/5"
                >
                  <span className="text-white/70">
                    #{idx + 1} · <span className="text-limepulse font-bold">{entry.score} PTS</span>
                  </span>
                  <span className="text-white/80">{formatTime(entry.elapsedTime)}</span>
                  <span className="px-1.5 rounded bg-limepulse/20 text-limepulse text-[10px] font-bold">
                    {entry.rating}
                  </span>
                  <span className="text-white/45 text-[10px]">{entry.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Feedback */}
        <div className="rounded-xl bg-limepulse/10 border border-limepulse/30 p-3.5 mb-5 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-display font-bold tracking-widest text-limepulse mb-1">
            <AlertTriangle className="w-3.5 h-3.5" /> DEBRIEF FEEDBACK
          </div>
          {metrics.feedback.map((line, i) => (
            <p key={i} className="text-xs sm:text-sm text-white/90 leading-relaxed">
              • {line}
            </p>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={restartMission}
            className="tac-btn flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-limepulse text-[#0b130d] font-display font-bold text-sm tracking-widest shadow-[0_0_22px_rgba(198,240,40,0.4)]"
          >
            <RotateCcw className="w-4 h-4" />
            RETRY MISSION
          </button>
          <button
            onClick={() => setScreen('home')}
            className="tac-btn flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-display font-bold text-sm tracking-widest border border-white/15"
          >
            <Home className="w-4 h-4" />
            BACK TO HOME
          </button>
        </div>
      </div>
    </div>
  );
};

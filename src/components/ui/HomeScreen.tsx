import React from 'react';
import { HelpCircle, Play, Settings, Volume2, VolumeX, PawPrint, Trophy } from 'lucide-react';
import { useGameStore } from '../../game/store';
import { HomeScene } from '../three/HomeScene';

export const HomeScreen: React.FC = () => {
  const startIntro = useGameStore((s) => s.startIntro);
  const setModal = useGameStore((s) => s.setModal);
  const muted = useGameStore((s) => s.settings.audio.muted);
  const updateAudioSettings = useGameStore((s) => s.updateAudioSettings);
  const leaderboard = useGameStore((s) => s.leaderboard);
  const bestRun = leaderboard.length > 0 ? leaderboard[0] : null;
  const fastestTime =
    leaderboard.length > 0 ? Math.min(...leaderboard.map((e) => e.elapsedTime)) : null;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#050b0e]">
      {/* Live Cinematic 3D Nighttime Forest + Raja + Chennai Zoo Entrance */}
      <div className="absolute inset-0">
        <HomeScene />
      </div>

      {/* Atmospheric Dark Gradient Scrim for crisp title readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(100deg, rgba(4,10,12,0.88) 0%, rgba(4,10,12,0.56) 44%, rgba(4,10,12,0.12) 78%, rgba(4,10,12,0.45) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(0deg, rgba(4,9,10,0.82) 0%, transparent 28%, transparent 78%, rgba(4,9,12,0.52) 100%)',
        }}
      />

      {/* Top-Right Quick Audio + Local Best Record Badge */}
      <div className="absolute top-5 right-5 z-20 flex items-center gap-2">
        {bestRun && (
          <div className="tac-panel flex items-center gap-2 px-3 py-2 rounded-lg text-[11px] font-display tracking-wider text-amber-200 border border-amber-400/35">
            <Trophy className="w-3.5 h-3.5 text-amber-300" />
            <span>
              BEST: <strong className="text-limepulse">{bestRun.score}</strong> PTS
              {fastestTime !== null && (
                <> · {Math.floor(fastestTime / 60)}:{String(fastestTime % 60).padStart(2, '0')}</>
              )}
            </span>
          </div>
        )}
        <button
          onClick={() => updateAudioSettings({ muted: !muted })}
          className="tac-btn tac-panel flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-display tracking-wider text-white/90"
          title={muted ? 'Unmute audio' : 'Mute audio'}
        >
          {muted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-limepulse" />}
          {muted ? 'MUTED' : 'AUDIO ON'}
        </button>
      </div>

      {/* Left-Anchored Commercial Game Title & Menu */}
      <div className="relative z-10 h-full flex flex-col justify-center px-7 sm:px-14 lg:px-20 max-w-2xl">
        <div className="anim-fade-up">
          {/* Brand Crest */}
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="flex items-center gap-1.5 bg-black/55 border border-limepulse/40 px-3 py-1 rounded-full text-limepulse font-display font-bold text-xs tracking-[0.22em]">
              <PawPrint className="w-3.5 h-3.5 fill-current" />
              MVP RUSH
            </span>
            <span className="text-[11px] font-display tracking-[0.2em] text-white/65">
              WILDLIFE RESCUE OPS
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-comic text-6xl sm:text-8xl leading-[0.88] text-limepulse drop-shadow-[0_6px_0_rgba(0,0,0,0.92)] tracking-wide">
            TIGER RUSH
          </h1>

          {/* Subtitle Bar */}
          <div className="mt-2 flex items-center gap-3">
            <div className="h-[3px] w-8 bg-limepulse/80" />
            <h2 className="font-display font-bold text-lg sm:text-2xl tracking-[0.22em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              OPERATION SAFE PASSAGE
            </h2>
          </div>

          {/* Tagline */}
          <p className="mt-3 text-sm sm:text-base font-display tracking-[0.18em] text-limepulse/90 uppercase">
            No Harm. All Strategy.
          </p>

          <p className="mt-3 max-w-md text-xs sm:text-sm text-white/75 leading-relaxed">
            Guide <span className="text-amber-300 font-semibold">Raja</span> safely from the breached Chennai Zoo forest buffer back to the Sanctuary Trailer using sound relays, mist cooling, and shade — before dawn traffic overwhelms the corridor.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-7 flex flex-col gap-3 w-full max-w-xs anim-fade-up" style={{ animationDelay: '0.12s' }}>
          <button
            onClick={startIntro}
            className="tac-btn title-brush group flex items-center justify-center gap-3 px-7 py-4 text-[#09120b] font-display font-bold text-lg tracking-[0.18em] shadow-[0_12px_34px_rgba(198,240,40,0.38)]"
          >
            <Play className="w-5 h-5 fill-current transition-transform group-hover:scale-110" />
            START MISSION
          </button>

          <button
            onClick={() => setModal('howto')}
            className="tac-btn tac-panel flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg font-display font-semibold text-sm tracking-[0.16em] text-white/90 hover:text-limepulse"
          >
            <HelpCircle className="w-4 h-4 text-limepulse" />
            HOW TO PLAY
          </button>

          <button
            onClick={() => setModal('settings')}
            className="tac-btn tac-panel flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg font-display font-semibold text-sm tracking-[0.16em] text-white/90 hover:text-limepulse"
          >
            <Settings className="w-4 h-4 text-limepulse" />
            SETTINGS
          </button>
        </div>
      </div>

      {/* Bottom Corner Attribution / Mission Brief */}
      <div className="absolute bottom-4 left-7 sm:left-14 lg:left-20 right-6 z-10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-display tracking-widest text-white/50 pointer-events-none">
        <span>3-MINUTE COVERT RESCUE · 5 CONNECTED 3D ZONES</span>
        <span>DUAL-ROLE: SCOUT + CALLER</span>
      </div>
    </div>
  );
};

import React from 'react';
import {
  Clock,
  Droplets,
  Volume2,
  VolumeX,
  Pause,
  Play,
  RotateCcw,
  Home,
  AlertTriangle,
  PawPrint,
  ShieldAlert,
  Map as MapIcon,
  Award,
  Radio,
} from 'lucide-react';
import { useGameStore } from '../../game/store';
import { MAX_TOOL_USES, TOOL_COSTS } from '../../game/worldData';
import { MiniMap } from './MiniMap';
import { TicTacToeCrossing } from './TicTacToeCrossing';
import { ForestConnectPuzzle } from './ForestConnectPuzzle';

function formatTime(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const GameHUD: React.FC = () => {
  const timeRemaining = useGameStore((s) => s.timeRemaining);
  const score = useGameStore((s) => s.score);
  const tiger = useGameStore((s) => s.tiger);
  const roadStatus = useGameStore((s) => s.roadStatus);
  const activeTool = useGameStore((s) => s.activeTool);
  const barricadesLeft = MAX_TOOL_USES - useGameStore((s) => s.barricadesPlaced);
  const mistLeft = MAX_TOOL_USES - useGameStore((s) => s.mistPlaced);
  const soundLeft = MAX_TOOL_USES - useGameStore((s) => s.soundsPlaced);
  const guidance = useGameStore((s) => s.guidance);
  const alerts = useGameStore((s) => s.alerts);
  const paused = useGameStore((s) => s.paused);
  const overviewMode = useGameStore((s) => s.overviewMode);
  const settings = useGameStore((s) => s.settings);
  const screenFlash = useGameStore((s) => s.screenFlash);

  const setActiveTool = useGameStore((s) => s.setActiveTool);
  const toggleOverview = useGameStore((s) => s.toggleOverview);
  const togglePause = useGameStore((s) => s.togglePause);
  const restartMission = useGameStore((s) => s.restartMission);
  const setScreen = useGameStore((s) => s.setScreen);
  const updateAudioSettings = useGameStore((s) => s.updateAudioSettings);

  const stressColor = tiger.stress >= 75 ? '#ef4444' : tiger.stress >= 45 ? '#facc15' : '#c6f028';

  return (
    <div className="fixed inset-0 z-20 pointer-events-none select-none">
      {/* Subtle Feedback Screen Flash (No-harm close call / early block bonus) */}
      {screenFlash !== 'none' && (
        <div
          className={`fixed inset-0 pointer-events-none transition-opacity duration-300 ${
            screenFlash === 'warn' ? 'bg-red-500/20' : 'bg-emerald-400/18'
          }`}
        />
      )}

      {/* TOP TACTICAL BAR */}
      <div className="flex items-start justify-between gap-2 p-3 sm:p-4">
        <div className="tac-panel pointer-events-auto rounded-xl px-3.5 py-2.5 flex flex-wrap items-center gap-3.5 sm:gap-5">
          {/* Timer */}
          <div className="flex items-center gap-2">
            <Clock className={`w-5 h-5 ${timeRemaining < 30 ? 'text-red-400 animate-pulse' : 'text-limepulse'}`} />
            <div>
              <div className="text-[9px] font-display tracking-widest text-white/55">TIMER</div>
              <div className={`font-display font-bold text-xl leading-none ${timeRemaining < 30 ? 'text-red-400' : 'text-white'}`}>
                {formatTime(timeRemaining)}
              </div>
            </div>
          </div>

          <div className="h-8 w-px bg-white/10 hidden sm:block" />

          {/* Score Budget */}
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-300" />
            <div>
              <div className="text-[9px] font-display tracking-widest text-white/55">POINTS</div>
              <div className={`font-display font-bold text-xl leading-none ${score <= 150 ? 'text-amber-300' : 'text-limepulse'}`}>
                {Math.round(score)}
              </div>
            </div>
          </div>

          <div className="h-8 w-px bg-white/10 hidden sm:block" />

          {/* Tiger Stress */}
          <div className="min-w-[110px] sm:min-w-[135px]">
            <div className="flex items-center justify-between text-[10px] font-display tracking-wider mb-1">
              <span className="flex items-center gap-1 text-white/80">
                <PawPrint className="w-3 h-3 text-amber-400" /> STRESS
              </span>
              <span style={{ color: stressColor }} className="font-bold">
                {Math.round(tiger.stress)}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-150"
                style={{ width: `${tiger.stress}%`, backgroundColor: stressColor }}
              />
            </div>
          </div>

          {/* Progress */}
          <div className="min-w-[105px] hidden md:block">
            <div className="flex items-center justify-between text-[10px] font-display tracking-wider mb-1">
              <span className="text-emerald-300">TO VAN</span>
              <span className="font-bold text-limepulse">{tiger.progress}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-limepulse transition-all duration-200"
                style={{ width: `${tiger.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Top-Right Utility Buttons */}
        <div className="tac-panel pointer-events-auto rounded-xl p-1.5 flex items-center gap-1">
          <button
            onClick={toggleOverview}
            title="Toggle Maze Overview [Z]"
            className={`tac-btn flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[11px] font-display font-bold border ${
              overviewMode
                ? 'bg-limepulse text-[#0a130c] border-limepulse'
                : 'bg-white/5 text-limepulse border-limepulse/35 hover:bg-limepulse/15'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{overviewMode ? 'FOLLOW' : 'MAP'}</span>
            <kbd className="text-[9px] px-1 rounded bg-black/25">Z</kbd>
          </button>
          <button
            onClick={() => updateAudioSettings({ muted: !settings.audio.muted })}
            title="Mute / Unmute"
            className="p-2 rounded-lg text-white/80 hover:bg-white/10"
          >
            {settings.audio.muted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-limepulse" />}
          </button>
          <button onClick={togglePause} title="Pause [P]" className="p-2 rounded-lg text-white/80 hover:bg-white/10">
            {paused ? <Play className="w-4 h-4 text-limepulse" /> : <Pause className="w-4 h-4" />}
          </button>
          <button onClick={restartMission} title="Restart" className="p-2 rounded-lg text-white/80 hover:bg-white/10">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button onClick={() => setScreen('home')} title="Home" className="p-2 rounded-lg text-white/80 hover:bg-white/10">
            <Home className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* LIVE OBJECTIVE BANNER + ALERT TOAST */}
      <div className="absolute top-[86px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 w-[300px] sm:w-[400px] lg:w-[470px] z-30">
        <div
          className={`w-full px-3.5 py-2 rounded-xl border-2 backdrop-blur-md shadow-2xl text-center ${
            guidance.showCrossButton
              ? 'bg-emerald-950/95 border-limepulse text-white'
              : guidance.stepLabel.includes('CROWD') || guidance.stepLabel.includes('DEAD END')
              ? 'bg-amber-950/95 border-amber-400 text-amber-100'
              : 'bg-[#091812]/90 border-limepulse/75 text-white'
          }`}
        >
          <div className="text-[9px] font-display font-bold tracking-[0.2em] text-limepulse">
            {guidance.stepLabel}
          </div>
          <div className="font-display font-semibold text-xs leading-snug mt-0.5">
            {guidance.text}
          </div>
        </div>

        {alerts.slice(-1).map((a) => (
          <div
            key={a.id}
            className={`px-3 py-1 rounded-lg font-display font-bold text-[10px] text-center shadow-xl border backdrop-blur-md anim-fade-up flex items-center justify-center gap-1.5 ${
              a.type === 'danger'
                ? 'bg-red-950/92 border-red-400 text-red-200'
                : a.type === 'warn'
                ? 'bg-amber-950/92 border-amber-400 text-amber-200'
                : a.type === 'good'
                ? 'bg-emerald-950/92 border-limepulse text-limepulse'
                : 'bg-[#0b1814]/92 border-white/20 text-white'
            }`}
          >
            {a.type === 'danger' && <AlertTriangle className="w-3 h-3 shrink-0" />}
            <span>{a.text}</span>
          </div>
        ))}
      </div>

      {/* RIGHT COMPACT MINI-MAP + LEGEND */}
      <div className="hidden sm:flex flex-col absolute right-4 top-[88px] w-[202px] tac-panel pointer-events-auto rounded-xl p-2.5 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-display font-bold text-limepulse">
          <span>MAZE RADAR</span>
          <span className="text-white/55">
            {tiger.clearedForest ? 'MAZE 3' : tiger.state === 'WAITING_AT_FOREST' ? 'DEER RES.' : tiger.crossedRoad ? 'MAZE 2' : 'MAZE 1'}
          </span>
        </div>
        <MiniMap />
        <div className="grid grid-cols-2 gap-1 text-[9px] font-display text-white/75 pt-0.5">
          <div className="flex items-center gap-1"><span className="w-2 h-2 bg-red-500 rounded-sm" /> Dead End</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 bg-amber-400 rounded-full" /> Shouting</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 bg-sky-400 rounded-full" /> Water</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 bg-limepulse rounded-sm" /> Van Goal</div>
        </div>
        <div
          className={`text-[10px] font-display font-bold text-center rounded py-1 border ${
            roadStatus.state === 'safe'
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
              : roadStatus.state === 'caution'
              ? 'bg-amber-500/20 border-yellow-400 text-yellow-200'
              : 'bg-red-500/20 border-red-400 text-red-200'
          }`}
        >
          ROAD: {roadStatus.label}
        </div>
      </div>

      {/* 15s Meat Emoji Tic-Tac-Toe Road Crossing Challenge */}
      {tiger.state === 'WAITING_TO_CROSS' && <TicTacToeCrossing />}

      {/* Wildlife Forest Clearing Color Connect-the-Dots Puzzle */}
      {tiger.state === 'WAITING_AT_FOREST' && <ForestConnectPuzzle />}

      {/* Emergency Officer Standoff Overlay Banner */}
      {tiger.state === 'OFFICER_STANDOFF' && (
        <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center bg-red-950/35 backdrop-blur-[1px]">
          <div className="px-6 py-4 rounded-2xl bg-[#1a0808]/95 border-[3px] border-red-400 shadow-[0_0_50px_rgba(239,68,68,0.65)] text-center animate-pulse">
            <div className="text-xs font-display font-bold tracking-[0.25em] text-red-300">
              EMERGENCY DEMONSTRATION
            </div>
            <div className="font-comic text-3xl sm:text-4xl text-white tracking-wider mt-1">
              🚨 ARMED OFFICER INTERVENED!
            </div>
            <div className="text-xs font-display text-red-200 mt-1">
              Raja reached the stranded person — operation aborted to protect life!
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM ACTION DOCK: 3 TOOLS */}
      <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto">

        {activeTool !== 'none' && (
          <div className="px-3.5 py-1 rounded-full bg-black/88 border border-limepulse text-limepulse text-[11px] font-display font-bold tracking-wider">
            Click maze path to place {activeTool.toUpperCase()} · Right-click/ESC to cancel
          </div>
        )}

        <div className="tac-panel rounded-xl px-3 py-2 flex items-center gap-2 sm:gap-3">
          {/* Tool 1: Barricade (3 max) */}
          <button
            onClick={() => setActiveTool('barricade')}
            disabled={barricadesLeft <= 0 && activeTool !== 'barricade'}
            className={`tac-btn flex items-center gap-2.5 px-3.5 py-2 rounded-lg border font-display text-xs ${
              guidance.recommendedTool === 'barricade' && barricadesLeft > 0 ? 'tutorial-highlight' : ''
            } ${
              barricadesLeft <= 0
                ? 'bg-black/50 border-white/10 text-white/35 cursor-not-allowed'
                : activeTool === 'barricade'
                ? 'bg-yellow-400/30 border-yellow-300 text-yellow-100'
                : 'bg-white/5 border-yellow-400/35 text-white hover:border-yellow-300'
            }`}
          >
            <ShieldAlert className={`w-4 h-4 ${barricadesLeft <= 0 ? 'text-white/30' : 'text-yellow-300'}`} />
            <div className="text-left">
              <div className="font-bold leading-none flex items-center gap-1.5">
                BARRICADE <kbd className="text-[9px] px-1 rounded bg-black/45">1</kbd>
                <span className="flex gap-0.5 ml-0.5">
                  {Array.from({ length: MAX_TOOL_USES }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < barricadesLeft ? 'bg-yellow-300' : 'bg-white/15'
                      }`}
                    />
                  ))}
                </span>
              </div>
              <div className={`text-[10px] mt-0.5 ${barricadesLeft <= 0 ? 'text-red-300/75' : 'text-yellow-300'}`}>
                {barricadesLeft <= 0 ? '0 LEFT · USED' : `${barricadesLeft}/3 left · -${TOOL_COSTS.barricade} pts`}
              </div>
            </div>
          </button>

          {/* Tool 2: Mist Guide (3 max) */}
          <button
            onClick={() => setActiveTool('mist')}
            disabled={mistLeft <= 0 && activeTool !== 'mist'}
            className={`tac-btn flex items-center gap-2.5 px-3.5 py-2 rounded-lg border font-display text-xs ${
              guidance.recommendedTool === 'mist' && mistLeft > 0 ? 'tutorial-highlight' : ''
            } ${
              mistLeft <= 0
                ? 'bg-black/50 border-white/10 text-white/35 cursor-not-allowed'
                : activeTool === 'mist'
                ? 'bg-sky-400/30 border-sky-300 text-sky-100'
                : 'bg-white/5 border-sky-400/35 text-white hover:border-sky-300'
            }`}
          >
            <Droplets className={`w-4 h-4 ${mistLeft <= 0 ? 'text-white/30' : 'text-sky-300'}`} />
            <div className="text-left">
              <div className="font-bold leading-none flex items-center gap-1.5">
                MIST GUIDE <kbd className="text-[9px] px-1 rounded bg-black/45">2</kbd>
                <span className="flex gap-0.5 ml-0.5">
                  {Array.from({ length: MAX_TOOL_USES }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < mistLeft ? 'bg-sky-300' : 'bg-white/15'
                      }`}
                    />
                  ))}
                </span>
              </div>
              <div className={`text-[10px] mt-0.5 ${mistLeft <= 0 ? 'text-red-300/75' : 'text-sky-300'}`}>
                {mistLeft <= 0 ? '0 LEFT · USED' : `${mistLeft}/3 left · -${TOOL_COSTS.mist} pts`}
              </div>
            </div>
          </button>

          {/* Tool 3: Sound Lure (3 max) */}
          <button
            onClick={() => setActiveTool('sound')}
            disabled={soundLeft <= 0 && activeTool !== 'sound'}
            className={`tac-btn flex items-center gap-2.5 px-3.5 py-2 rounded-lg border font-display text-xs ${
              guidance.recommendedTool === 'sound' && soundLeft > 0 ? 'tutorial-highlight' : ''
            } ${
              soundLeft <= 0
                ? 'bg-black/50 border-white/10 text-white/35 cursor-not-allowed'
                : activeTool === 'sound'
                ? 'bg-purple-400/30 border-purple-300 text-purple-100'
                : 'bg-white/5 border-purple-400/35 text-white hover:border-purple-300'
            }`}
          >
            <Radio className={`w-4 h-4 ${soundLeft <= 0 ? 'text-white/30' : 'text-purple-300'}`} />
            <div className="text-left">
              <div className="font-bold leading-none flex items-center gap-1.5">
                SOUND LURE <kbd className="text-[9px] px-1 rounded bg-black/45">3</kbd>
                <span className="flex gap-0.5 ml-0.5">
                  {Array.from({ length: MAX_TOOL_USES }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < soundLeft ? 'bg-purple-300' : 'bg-white/15'
                      }`}
                    />
                  ))}
                </span>
              </div>
              <div className={`text-[10px] mt-0.5 ${soundLeft <= 0 ? 'text-red-300/75' : 'text-purple-300'}`}>
                {soundLeft <= 0 ? '0 LEFT · USED' : `${soundLeft}/3 left · -${TOOL_COSTS.sound} pts`}
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* PAUSE OVERLAY */}
      {paused && (
        <div className="fixed inset-0 z-40 pointer-events-auto flex items-center justify-center bg-black/65 backdrop-blur-sm">
          <div className="tac-panel rounded-2xl p-7 text-center w-80 space-y-4">
            <h2 className="font-display font-bold text-2xl text-limepulse tracking-[0.2em]">PAUSED</h2>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={togglePause}
                className="tac-btn py-2.5 rounded-lg bg-limepulse text-[#0c140e] font-display font-bold tracking-wider"
              >
                RESUME MISSION
              </button>
              <button
                onClick={restartMission}
                className="tac-btn py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-display font-semibold tracking-wider"
              >
                RESTART
              </button>
              <button
                onClick={() => setScreen('home')}
                className="tac-btn py-2.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/80 font-display font-semibold tracking-wider"
              >
                BACK TO HOME
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

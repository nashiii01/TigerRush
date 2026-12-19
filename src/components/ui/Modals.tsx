import React, { useState } from 'react';
import { X, Volume2, Monitor, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useGameStore } from '../../game/store';
import { MAX_TOOL_USES, TOOL_COSTS } from '../../game/worldData';
import { gameAudio } from '../../game/audio';
import type { GraphicsQuality } from '../../game/types';

// Stylized road-themed 3x3 Tic-Tac-Toe mini card matching the reference
const RoadTicTacToeCard: React.FC = () => (
  <div className="relative w-36 h-32 shrink-0 rounded-xl p-2 bg-[#161a20] border-[3px] border-[#5c432b] shadow-[0_10px_28px_rgba(0,0,0,0.65),0_0_18px_rgba(198,240,40,0.22)]">
    <div className="grid grid-cols-3 gap-1 w-full h-full">
      {['🥩', 'lane', ' ', ' ', 'lane', '🥩', '🥩', 'lane', ' '].map((cell, i) => (
        <div
          key={i}
          className={`rounded-md flex items-center justify-center relative overflow-hidden ${
            i === 1 || i === 4 || i === 7
              ? 'bg-[#2a2f38] border border-white/15'
              : 'bg-[#1c242b] border border-white/10'
          } ${i === 0 || i === 5 || i === 6 ? 'ring-1 ring-limepulse/60 bg-emerald-900/25' : ''}`}
        >
          {cell === 'lane' ? (
            <div className="w-[3px] h-full flex flex-col justify-between py-0.5">
              <span className="w-full h-1.5 bg-white/85 rounded-full" />
              <span className="w-full h-1.5 bg-white/85 rounded-full" />
            </div>
          ) : cell === '🥩' ? (
            <span className="text-xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">🥩</span>
          ) : null}
        </div>
      ))}
    </div>
  </div>
);

export const Modals: React.FC = () => {
  const modal = useGameStore((s) => s.modal);
  const setModal = useGameStore((s) => s.setModal);
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const updateAudioSettings = useGameStore((s) => s.updateAudioSettings);
  const [rulePage, setRulePage] = useState<0 | 1 | 2>(0);

  if (modal === 'none') return null;

  const closeAll = () => {
    setRulePage(0);
    setModal('none');
  };

  const pageTitles = ['JOURNEY & LIMITS', 'YOUR 3 TOOLS', 'HAZARDS & PUZZLES'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2.5 sm:p-4"
      onClick={closeAll}
    >
      <div
        className="relative w-full max-w-[920px] max-h-[92vh] overflow-y-auto rounded-2xl p-5 sm:p-6 text-white anim-panel-pop border border-purple-400/25 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(126,34,206,0.2)]"
        style={{
          background:
            'radial-gradient(circle at 82% 8%, rgba(126,34,206,0.26), transparent 45%), radial-gradient(circle at 12% 92%, rgba(20,83,45,0.22), transparent 45%), linear-gradient(155deg, #160a22 0%, #0d0a16 55%, #091112 100%)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeAll}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white/90 transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {modal === 'howto' && (
          <div className="space-y-4">
            {/* Header matching reference */}
            <div className="flex flex-wrap items-end justify-between gap-2 pr-12">
              <div>
                <div className="text-limepulse font-display font-bold text-xs tracking-[0.22em]">
                  RULES · PAGE {rulePage + 1} OF 3 · {pageTitles[rulePage]}
                </div>
                <h2 className="font-comic text-4xl sm:text-5xl tracking-wider text-white italic leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)] mt-0.5">
                  HOW TO PLAY
                </h2>
                <div className="h-[3px] w-32 bg-gradient-to-r from-limepulse to-transparent rounded-full mt-1" />
              </div>

              {/* Glowing Pill Dots */}
              <div className="flex items-center gap-2 mb-2">
                {[0, 1, 2].map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      gameAudio.playPageTurn();
                      setRulePage(p as 0 | 1 | 2);
                    }}
                    className={`h-2.5 rounded-full transition-all ${
                      rulePage === p
                        ? 'w-9 bg-limepulse shadow-[0_0_12px_rgba(198,240,40,0.9)]'
                        : 'w-2.5 bg-white/25 hover:bg-white/50'
                    }`}
                    aria-label={`Rule page ${p + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* ================= PAGE 1: JOURNEY & LIMITS ================= */}
            {rulePage === 0 && (
              <div key="p0" className="space-y-3.5 anim-panel-pop">
                {/* Escort Journey Showcase */}
                <div className="rounded-2xl bg-[#120b1f]/80 border border-limepulse/45 p-3.5 sm:p-4 shadow-[inset_0_0_24px_rgba(198,240,40,0.06)]">
                  <div className="text-center font-display font-bold text-xs tracking-[0.18em] text-white/90 mb-3">
                    ESCORT RAJA HOME IN <span className="text-limepulse">3:00</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                    {[
                      { img: '/howto/icon_zoo.jpg', label: 'ZOO' },
                      { img: '/howto/icon_maze.jpg', label: 'MAZE 1' },
                      { img: '/howto/icon_road.jpg', label: 'ROAD CROSS' },
                      { img: '/howto/icon_maze.jpg', label: 'MAZE 2' },
                      { img: '/howto/icon_puzzle.jpg', label: 'PUZZLE' },
                      { img: '/howto/icon_maze.jpg', label: 'MAZE 3' },
                    ].map((st, idx) => (
                      <React.Fragment key={st.label}>
                        <div className="flex flex-col items-center">
                          <img
                            src={st.img}
                            alt={st.label}
                            className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-xl object-cover border border-white/15 shadow-lg"
                          />
                          <span className="mt-1 px-2.5 py-0.5 rounded-full bg-black/70 border border-white/25 text-[9px] font-display font-bold tracking-wider text-white">
                            {st.label}
                          </span>
                        </div>
                        {idx < 5 && (
                          <span className="text-white/55 font-bold text-sm -mt-4">›</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-center">
                    <span className="px-5 py-1 rounded-full bg-limepulse text-[#0a130c] font-display font-bold text-xs tracking-widest shadow-[0_0_18px_rgba(198,240,40,0.55)]">
                      🚐 VAN ✓
                    </span>
                  </div>
                </div>

                {/* Limited Resources Showcase */}
                <div className="rounded-2xl bg-gradient-to-b from-[#2b101e]/85 to-[#160b1d]/90 border border-amber-400/50 p-3.5 sm:p-4 shadow-[0_0_24px_rgba(251,146,60,0.12)]">
                  <div className="text-center mb-3">
                    <div className="font-display font-bold text-sm sm:text-base tracking-wider text-amber-300">
                      ⚠️ LIMITED RESOURCES — ONLY {MAX_TOOL_USES} OF EACH!
                    </div>
                    <div className="text-[11px] text-white/75 mt-0.5">
                      Every use costs <strong className="text-white">1 charge + points</strong> from your{' '}
                      <strong className="text-limepulse">1,200 PTS</strong> budget. Spend wisely!
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      {
                        name: 'BARRICADE',
                        img: '/howto/scene_barricade.jpg',
                        imgClass: 'object-[78%_52%] scale-125',
                        dot: 'bg-yellow-300',
                        titleCol: 'text-yellow-300',
                        borderCol: 'border-amber-400/45',
                        cost: TOOL_COSTS.barricade,
                      },
                      {
                        name: 'MIST GUIDE',
                        img: '/howto/tool_mist.jpg',
                        imgClass: 'object-center',
                        dot: 'bg-sky-300',
                        titleCol: 'text-sky-300',
                        borderCol: 'border-sky-400/45',
                        cost: TOOL_COSTS.mist,
                      },
                      {
                        name: 'SOUND LURE',
                        img: '/howto/tool_sound.jpg',
                        imgClass: 'object-center',
                        dot: 'bg-purple-300',
                        titleCol: 'text-purple-300',
                        borderCol: 'border-purple-400/45',
                        cost: TOOL_COSTS.sound,
                      },
                    ].map((t) => (
                      <div
                        key={t.name}
                        className={`rounded-xl bg-[#0e0a1a]/90 border ${t.borderCol} p-2.5 flex flex-col items-center text-center space-y-1.5 overflow-hidden`}
                      >
                        <div className="w-full h-20 rounded-lg overflow-hidden bg-[#140a1f]">
                          <img src={t.img} alt={t.name} className={`w-full h-full object-cover ${t.imgClass}`} />
                        </div>
                        <div className={`font-display font-bold text-xs tracking-wider ${t.titleCol}`}>
                          {t.name}
                        </div>
                        <div className="flex gap-1.5">
                          {Array.from({ length: MAX_TOOL_USES }).map((_, i) => (
                            <span key={i} className={`w-3 h-3 rounded-full ${t.dot} shadow`} />
                          ))}
                        </div>
                        <div className="text-[10px] font-display text-white/75">
                          {MAX_TOOL_USES} USES · -{t.cost} PTS
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Quick Stat Pills */}
                <div className="grid grid-cols-3 gap-2.5 text-center text-xs font-display font-bold">
                  <div className="rounded-xl bg-[#10182b]/85 border border-sky-400/35 py-2.5 px-2">
                    🗺️ <span className="text-limepulse">[Z]</span> MAP VIEW
                  </div>
                  <div className="rounded-xl bg-[#0f1d27]/85 border border-sky-400/35 py-2.5 px-2">
                    💧😌 WATER <span className="text-sky-300">-15%</span>
                  </div>
                  <div className="rounded-xl bg-[#181326]/85 border border-purple-400/35 py-2.5 px-2">
                    ⏱️ MAX <span className="text-amber-300">3:00</span>
                  </div>
                </div>
              </div>
            )}

            {/* ================= PAGE 2: YOUR 3 TOOLS ================= */}
            {rulePage === 1 && (
              <div key="p1" className="grid sm:grid-cols-3 gap-3.5 anim-panel-pop">
                {/* Barricade */}
                <div className="rounded-2xl bg-gradient-to-b from-[#2b1a0c]/85 to-[#120c18]/95 border-2 border-amber-400/80 p-3 flex flex-col space-y-2.5 shadow-[0_0_26px_rgba(245,158,11,0.2)]">
                  <div className="relative h-40 rounded-xl overflow-hidden border border-amber-300/40">
                    <img src="/howto/scene_barricade.jpg" alt="Barricade" className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded bg-red-600/95 border border-white/40 text-[9px] font-display font-bold tracking-wider shadow">
                      DEAD END ↓
                    </span>
                    <span className="absolute top-12 right-2 px-2 py-0.5 rounded-full bg-emerald-950/95 border border-limepulse text-limepulse text-[10px] font-display font-bold shadow">
                      +40 PTS
                    </span>
                    <svg viewBox="0 0 200 60" className="absolute bottom-1 inset-x-0 w-full h-14 pointer-events-none">
                      <path d="M40,42 L175,28" stroke="#c6f028" strokeWidth="4" strokeDasharray="7 6" fill="none" />
                      <polygon points="172,21 188,26 174,35" fill="#c6f028" />
                    </svg>
                  </div>
                  <div className="flex items-center justify-between font-display font-bold text-sm">
                    <span className="text-amber-300">🚧 [1] BARRICADE</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/50 text-amber-200 text-[10px]">
                      3× · -{TOOL_COSTS.barricade} PTS
                    </span>
                  </div>
                  <p className="text-xs text-white/85 text-center pb-1">
                    Place at entrance early → <strong className="text-limepulse">+40 PTS</strong>
                  </p>
                </div>

                {/* Mist Guide */}
                <div className="rounded-2xl bg-gradient-to-b from-[#0b2338]/85 to-[#100c1e]/95 border-2 border-sky-400/80 p-3 flex flex-col space-y-2.5 shadow-[0_0_26px_rgba(56,189,248,0.2)]">
                  <div className="relative h-40 rounded-xl overflow-hidden border border-sky-300/40">
                    <img src="/howto/scene_mist.jpg" alt="Mist Guide" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-sky-950/95 border border-sky-300 text-sky-200 text-[10px] font-display font-bold shadow">
                      PULLS RAJA
                    </span>
                    <svg viewBox="0 0 200 60" className="absolute bottom-2 inset-x-0 w-full h-14 pointer-events-none">
                      <path d="M55,46 Q115,34 162,10" stroke="#38bdf8" strokeWidth="4" strokeDasharray="6 6" fill="none" />
                      <polygon points="154,6 172,5 164,19" fill="#38bdf8" />
                    </svg>
                  </div>
                  <div className="flex items-center justify-between font-display font-bold text-sm">
                    <span className="text-sky-300">💧 [2] MIST GUIDE</span>
                    <span className="px-2 py-0.5 rounded-full bg-sky-400/20 border border-sky-300/50 text-sky-200 text-[10px]">
                      3× · -{TOOL_COSTS.mist} PTS
                    </span>
                  </div>
                  <p className="text-xs text-white/85 text-center pb-1">
                    Pulls &amp; calms Raja down the safe lane
                  </p>
                </div>

                {/* Sound Lure */}
                <div className="rounded-2xl bg-gradient-to-b from-[#280e3b]/85 to-[#12091c]/95 border-2 border-purple-400/80 p-3 flex flex-col space-y-2.5 shadow-[0_0_26px_rgba(192,132,252,0.22)]">
                  <div className="relative h-40 rounded-xl overflow-hidden border border-purple-300/40">
                    <img src="/howto/scene_sound.jpg" alt="Sound Lure" className="w-full h-full object-cover" />
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-amber-950/95 border border-amber-400 text-amber-200 text-[9px] font-display font-bold shadow">
                      👥 SHOUT!
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-emerald-950/95 border border-limepulse text-limepulse text-[10px] font-display font-bold shadow">
                      +80
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-display font-bold text-sm">
                    <span className="text-purple-300">♪ [3] SOUND LURE</span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-400/20 border border-purple-300/50 text-purple-200 text-[10px]">
                      3× · -{TOOL_COSTS.sound} PTS
                    </span>
                  </div>
                  <p className="text-xs text-white/85 text-center pb-1">
                    Beats crowd shouting → <strong className="text-limepulse">+80 PTS</strong>
                  </p>
                </div>
              </div>
            )}

            {/* ================= PAGE 3: HAZARDS & PUZZLES ================= */}
            {rulePage === 2 && (
              <div key="p2" className="space-y-3.5 anim-panel-pop">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {/* 15s Road Crossing */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#231d14]/90 to-[#110c1c]/95 border border-limepulse/65 p-4 flex items-center gap-4 shadow-[0_0_24px_rgba(198,240,40,0.14)]">
                    <RoadTicTacToeCard />
                    <div className="space-y-1.5">
                      <div className="font-display font-bold text-base text-limepulse tracking-wide">
                        15s ROAD CROSSING
                      </div>
                      <div className="text-xs font-bold text-emerald-300">✓ Win or Draw = Cross!</div>
                      <div className="text-xs font-bold text-rose-300">✕ Lose or 0s = Game Over</div>
                    </div>
                  </div>

                  {/* 45s Deer Reserve */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#0e2636]/90 to-[#10101f]/95 border border-sky-400/65 p-3.5 flex items-center gap-4 shadow-[0_0_24px_rgba(56,189,248,0.16)] overflow-hidden">
                    <div className="relative w-40 h-32 shrink-0 rounded-xl overflow-hidden border border-sky-300/40 shadow-lg">
                      <img src="/howto/game_deer.jpg" alt="Deer Reserve" className="w-full h-full object-cover" />
                      <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded bg-[#5c3d22]/95 border border-[#a16e3d] text-[8px] font-display font-bold text-amber-100">
                        DEER RESERVE
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="font-display font-bold text-base text-sky-300 tracking-wide">
                        45s DEER RESERVE
                      </div>
                      <div className="text-xs text-white/85">Drag or tap same colors</div>
                      <div className="text-xs font-bold text-limepulse">✓ Animals safe (+150 PTS)</div>
                    </div>
                  </div>
                </div>

                {/* Scatter -> Save Before Officer Intervenes */}
                <div className="rounded-2xl bg-gradient-to-r from-[#2c0c1f]/90 via-[#1f0a18]/90 to-[#2b0b18]/90 border border-rose-500/65 p-4 space-y-3 shadow-[0_0_28px_rgba(244,63,94,0.16)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-display font-bold tracking-wider">
                    <span className="text-rose-300">SCATTER → SAVE BEFORE OFFICER INTERVENES!</span>
                    <span className="text-limepulse">USE [3] OR [2]</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-around gap-2">
                    {[
                      { img: '/howto/tool_sound.jpg', label: 'SHOUT', ring: 'border-amber-400 text-amber-300 bg-amber-950/90' },
                      { emoji: '💨', label: 'SCATTER', ring: 'border-rose-400 text-rose-200 bg-rose-950/90' },
                      { img: '/howto/scene_barricade.jpg', label: 'CHASES 1', ring: 'border-orange-400 text-orange-200 bg-orange-950/90', imgClass: 'object-[22%_60%]' },
                      { img: '/howto/icon_officer.jpg', label: 'OFFICER', ring: 'border-red-500 text-red-200 bg-red-950/95' },
                    ].map((s, i) => (
                      <React.Fragment key={s.label}>
                        <div className="flex flex-col items-center gap-1.5">
                          <div className="w-20 h-16 rounded-xl overflow-hidden bg-black/50 border border-white/15 flex items-center justify-center shadow-lg">
                            {s.img ? (
                              <img src={s.img} alt={s.label} className={`w-full h-full object-cover ${s.imgClass ?? ''}`} />
                            ) : (
                              <span className="text-4xl">{s.emoji}</span>
                            )}
                          </div>
                          <span className={`px-3 py-0.5 rounded-full border text-[10px] font-display font-bold tracking-wider ${s.ring}`}>
                            {s.label}
                          </span>
                        </div>
                        {i < 3 && <span className="text-white/55 text-xl font-bold -mt-5">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Footer matching reference */}
            <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-white/10">
              <button
                onClick={() => {
                  gameAudio.playPageTurn();
                  setRulePage((p) => Math.max(0, p - 1) as 0 | 1 | 2);
                }}
                disabled={rulePage === 0}
                className="tac-btn flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed border border-white/15 text-xs font-display font-bold tracking-wider"
              >
                <ChevronLeft className="w-4 h-4" /> PREV
              </button>

              <span className="text-xs font-display text-white/65 tracking-widest">
                {rulePage + 1} / 3
              </span>

              {rulePage < 2 ? (
                <button
                  onClick={() => {
                    gameAudio.playPageTurn();
                    setRulePage((p) => Math.min(2, p + 1) as 0 | 1 | 2);
                  }}
                  className="tac-btn flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-limepulse text-[#0c140e] text-xs font-display font-bold tracking-wider shadow-[0_0_20px_rgba(198,240,40,0.45)]"
                >
                  NEXT <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={closeAll}
                  className="tac-btn flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-limepulse text-[#0c140e] text-xs font-display font-bold tracking-wider shadow-[0_0_20px_rgba(198,240,40,0.45)]"
                >
                  <Check className="w-4 h-4" /> GOT IT!
                </button>
              )}
            </div>
          </div>
        )}

        {modal === 'settings' && (
          <div>
            <div className="text-limepulse font-display font-bold text-xs tracking-[0.22em] mb-1">
              CUSTOMIZE BEFORE YOU PLAY
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-wider mb-4">
              TIGER, WORLD &amp; SETTINGS
            </h2>

            <div className="space-y-4">
              {/* TIGER APPEARANCE */}
              <div className="rounded-lg bg-white/5 border border-limepulse/25 p-3.5 space-y-2.5">
                <div className="font-display font-bold text-xs tracking-widest text-limepulse">
                  TIGER APPEARANCE
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {([
                    { id: 'bengal', title: 'Bengal Tiger', sub: 'Orange & Black · Amber Eyes', swatch: 'linear-gradient(135deg,#e87f24 55%,#19130f 100%)', emoji: '🐅' },
                    { id: 'white', title: 'White Tiger', sub: 'White & Black · Ice Blue Eyes', swatch: 'linear-gradient(135deg,#f1f5f9 55%,#1c2128 100%)', emoji: '🤍' },
                  ] as Array<{ id: 'bengal' | 'white'; title: string; sub: string; swatch: string; emoji: string }>).map((v) => (
                    <button
                      key={v.id}
                      onClick={() => updateSettings({ tigerVariant: v.id })}
                      className={`tac-btn flex items-center gap-2.5 p-2.5 rounded-lg border text-left ${
                        settings.tigerVariant === v.id
                          ? 'bg-limepulse/20 border-limepulse shadow-[0_0_16px_rgba(198,240,40,0.3)]'
                          : 'bg-black/35 border-white/15 hover:border-white/40'
                      }`}
                    >
                      <span
                        className="w-8 h-8 rounded-full border-2 border-white/60 shrink-0 flex items-center justify-center text-sm"
                        style={{ background: v.swatch }}
                      >
                        {v.emoji}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-xs text-white leading-tight">{v.title}</div>
                        <div className="text-[10px] text-white/60 truncate">{v.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* TIME OF DAY & SEASON */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-lg bg-white/5 border border-white/10 p-3.5 space-y-2">
                  <div className="font-display font-bold text-xs tracking-widest text-amber-300">
                    TIME OF DAY
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([
                      { id: 'night', label: 'Night', emoji: '🌙' },
                      { id: 'evening', label: 'Evening', emoji: '🌇' },
                      { id: 'day', label: 'Day', emoji: '☀️' },
                    ] as Array<{ id: 'night' | 'evening' | 'day'; label: string; emoji: string }>).map((t) => (
                      <button
                        key={t.id}
                        onClick={() => updateSettings({ timeOfDay: t.id })}
                        className={`tac-btn flex flex-col items-center py-2 px-1 rounded-lg border text-[11px] font-display font-bold ${
                          settings.timeOfDay === t.id
                            ? 'bg-limepulse text-[#0c140e] border-limepulse'
                            : 'bg-black/35 text-white/80 border-white/15 hover:border-white/40'
                        }`}
                      >
                        <span className="text-base leading-none mb-1">{t.emoji}</span>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg bg-white/5 border border-white/10 p-3.5 space-y-2">
                  <div className="font-display font-bold text-xs tracking-widest text-emerald-300">
                    SEASON
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {([
                      { id: 'summer', label: 'Summer', emoji: '☀️' },
                      { id: 'spring', label: 'Spring', emoji: '🌸' },
                      { id: 'autumn', label: 'Autumn', emoji: '🍂' },
                      { id: 'rainy', label: 'Rainy', emoji: '🌧️' },
                    ] as Array<{ id: 'summer' | 'spring' | 'autumn' | 'rainy'; label: string; emoji: string }>).map((se) => (
                      <button
                        key={se.id}
                        onClick={() => updateSettings({ season: se.id })}
                        className={`tac-btn flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border text-[11px] font-display font-bold ${
                          settings.season === se.id
                            ? 'bg-limepulse text-[#0c140e] border-limepulse'
                            : 'bg-black/35 text-white/80 border-white/15 hover:border-white/40'
                        }`}
                      >
                        <span>{se.emoji}</span>
                        {se.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-white/5 border border-white/10 p-4 space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-display font-bold text-sm text-limepulse">
                    <Volume2 className="w-4 h-4" /> AUDIO MIX
                  </span>
                  <label className="flex items-center gap-2 text-xs font-display cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.audio.muted}
                      onChange={(e) => updateAudioSettings({ muted: e.target.checked })}
                      className="accent-limepulse w-4 h-4"
                    />
                    MUTE ALL
                  </label>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-white/75 mb-1">
                    <span>Master Volume</span>
                    <span>{Math.round(settings.audio.masterVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={settings.audio.masterVolume}
                    onChange={(e) => updateAudioSettings({ masterVolume: parseFloat(e.target.value) })}
                    className="w-full accent-[#c6f028]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-white/75 mb-1">
                    <span>Forest &amp; Traffic Ambience</span>
                    <span>{Math.round(settings.audio.ambientVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={settings.audio.ambientVolume}
                    onChange={(e) => updateAudioSettings({ ambientVolume: parseFloat(e.target.value) })}
                    className="w-full accent-[#c6f028]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-white/75 mb-1">
                    <span>Relays &amp; Cooling SFX</span>
                    <span>{Math.round(settings.audio.sfxVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={settings.audio.sfxVolume}
                    onChange={(e) => updateAudioSettings({ sfxVolume: parseFloat(e.target.value) })}
                    className="w-full accent-[#c6f028]"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-white/5 border border-white/10 p-4 space-y-3.5">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-limepulse">
                  <Monitor className="w-4 h-4" /> GRAPHICS &amp; CAMERA
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-white/80">Render Quality</span>
                  <div className="flex gap-1.5">
                    {(['low', 'medium', 'high'] as GraphicsQuality[]).map((q) => (
                      <button
                        key={q}
                        onClick={() => updateSettings({ graphics: q })}
                        className={`px-3 py-1 rounded text-xs font-display font-bold uppercase border ${
                          settings.graphics === q
                            ? 'bg-limepulse text-[#0c140e] border-limepulse'
                            : 'bg-white/5 text-white/75 border-white/15 hover:bg-white/15'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between text-xs text-white/80 cursor-pointer pt-1">
                  <span>Camera Auto-Follow Raja</span>
                  <input
                    type="checkbox"
                    checked={settings.cameraFollow}
                    onChange={(e) => updateSettings({ cameraFollow: e.target.checked })}
                    className="accent-[#c6f028] w-4 h-4"
                  />
                </label>

                <label className="flex items-center justify-between text-xs text-white/80 cursor-pointer">
                  <span>Show Guided Tips</span>
                  <input
                    type="checkbox"
                    checked={settings.showTutorial}
                    onChange={(e) => updateSettings({ showTutorial: e.target.checked })}
                    className="accent-[#c6f028] w-4 h-4"
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { X, Volume2, Monitor, Eye, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useGameStore } from '../../game/store';
import { MAX_TOOL_USES, TOOL_COSTS } from '../../game/worldData';
import { gameAudio } from '../../game/audio';
import type { GraphicsQuality } from '../../game/types';

const BarricadeDiagram: React.FC = () => (
  <svg viewBox="0 0 260 120" className="w-full h-32 rounded-xl bg-[#091511] border border-yellow-400/30">
    <path d="M16,86 L244,86" stroke="#6c5d42" strokeWidth="22" strokeLinecap="round" />
    <path d="M126,86 L126,28" stroke="#78483c" strokeWidth="20" strokeLinecap="round" />
    <rect x="98" y="10" width="56" height="15" rx="3" fill="#dc2626" />
    <text x="126" y="20.5" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800">DEAD END</text>
    <rect x="102" y="52" width="48" height="14" rx="2" fill="#facc15" stroke="#111" strokeWidth="2" />
    <line x1="112" y1="52" x2="119" y2="66" stroke="#111" strokeWidth="3" />
    <line x1="128" y1="52" x2="135" y2="66" stroke="#111" strokeWidth="3" />
    <rect x="158" y="48" width="60" height="20" rx="10" fill="#064e3b" stroke="#c6f028" strokeWidth="1.5" />
    <text x="188" y="61" textAnchor="middle" fill="#c6f028" fontSize="10" fontWeight="800">+40 PTS</text>
    <circle cx="54" cy="86" r="14" fill="#ea580c" stroke="#111" strokeWidth="2" />
    <text x="54" y="91" textAnchor="middle" fontSize="15">🐅</text>
    <path d="M74,86 L216,86" stroke="#c6f028" strokeWidth="3.5" strokeDasharray="6 5" />
    <polygon points="214,79 230,86 214,93" fill="#c6f028" />
  </svg>
);

const MistDiagram: React.FC = () => (
  <svg viewBox="0 0 260 120" className="w-full h-32 rounded-xl bg-[#091511] border border-sky-400/30">
    <path d="M16,74 L108,74 L222,34" stroke="#6c5d42" strokeWidth="20" strokeLinecap="round" fill="none" />
    <path d="M108,74 L222,98" stroke="#574a38" strokeWidth="16" strokeLinecap="round" opacity="0.5" fill="none" />
    <ellipse cx="176" cy="50" rx="44" ry="20" fill="#38bdf8" opacity="0.34" />
    <circle cx="158" cy="52" r="8" fill="#e0f2fe" opacity="0.85" />
    <circle cx="180" cy="45" r="11" fill="#bae6fd" opacity="0.72" />
    <circle cx="202" cy="39" r="7" fill="#e0f2fe" opacity="0.85" />
    <circle cx="52" cy="74" r="14" fill="#ea580c" stroke="#111" strokeWidth="2" />
    <text x="52" y="79" textAnchor="middle" fontSize="15">🐅</text>
    <path d="M72,74 L106,74 L148,59" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="5 5" fill="none" />
    <polygon points="145,52 161,55 150,66" fill="#38bdf8" />
    <rect x="132" y="88" width="90" height="19" rx="9" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
    <text x="177" y="100.5" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="800">PULLS RAJA</text>
  </svg>
);

const SoundDiagram: React.FC = () => (
  <svg viewBox="0 0 260 120" className="w-full h-32 rounded-xl bg-[#091511] border border-purple-400/30">
    <circle cx="178" cy="30" r="22" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
    <text x="178" y="36" textAnchor="middle" fontSize="19">👥</text>
    <text x="226" y="34" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="800">SHOUT!</text>
    <circle cx="178" cy="88" r="20" fill="none" stroke="#c084fc" strokeWidth="2.5" />
    <circle cx="178" cy="88" r="30" fill="none" stroke="#c084fc" strokeWidth="1.2" opacity="0.5" />
    <text x="178" y="93" textAnchor="middle" fill="#e9d5ff" fontSize="18">♪</text>
    <rect x="206" y="78" width="44" height="20" rx="10" fill="#064e3b" stroke="#c6f028" strokeWidth="1.4" />
    <text x="228" y="91" textAnchor="middle" fill="#c6f028" fontSize="9.5" fontWeight="800">+80</text>
    <circle cx="48" cy="60" r="14" fill="#ea580c" stroke="#111" strokeWidth="2" />
    <text x="48" y="65" textAnchor="middle" fontSize="15">🐅</text>
    <path d="M68,52 L146,32" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 4" opacity="0.65" />
    <text x="108" y="29" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="800">✕</text>
    <path d="M68,68 L146,86" stroke="#c084fc" strokeWidth="3.5" />
    <polygon points="143,78 158,88 141,92" fill="#c084fc" />
  </svg>
);

const ScatterDiagram: React.FC = () => (
  <svg viewBox="0 0 420 74" className="w-full h-[74px] rounded-xl bg-[#190a0b] border border-red-400/35">
    {[
      { x: 48, icon: '📢', label: 'SHOUT', col: '#fbbf24' },
      { x: 152, icon: '💨', label: 'SCATTER', col: '#f87171' },
      { x: 256, icon: '🐅🏃', label: 'CHASES 1', col: '#fb923c' },
      { x: 364, icon: '🚨', label: 'OFFICER', col: '#ef4444' },
    ].map((s, i) => (
      <g key={s.label}>
        <rect x={s.x - 36} y="10" width="72" height="54" rx="10" fill="rgba(0,0,0,0.45)" stroke={s.col} strokeWidth="1.5" />
        <text x={s.x} y="37" textAnchor="middle" fontSize="20">{s.icon}</text>
        <text x={s.x} y="56" textAnchor="middle" fill={s.col} fontSize="9" fontWeight="800">{s.label}</text>
        {i < 3 && (
          <text x={s.x + 52} y="42" textAnchor="middle" fill="#fca5a5" fontSize="16" fontWeight="900">→</text>
        )}
      </g>
    ))}
  </svg>
);

const TicTacToeMini: React.FC = () => (
  <div className="flex items-center gap-4">
    <div className="grid grid-cols-3 gap-1.5 p-2 rounded-xl bg-[#050e0a] border-2 border-limepulse/45 shrink-0">
      {['🥩', '🍗', ' ', ' ', '🥩', '🍗', ' ', ' ', '🥩'].map((ch, i) => (
        <div
          key={i}
          className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg ${
            i === 0 || i === 4 || i === 8
              ? 'bg-emerald-500/35 border border-limepulse'
              : 'bg-white/5 border border-white/10'
          }`}
        >
          {ch}
        </div>
      ))}
    </div>
    <div className="space-y-1.5">
      <div className="font-display font-bold text-sm text-limepulse">15s ROAD CROSSING</div>
      <div className="text-xs text-emerald-300 font-bold">✓ Win or Draw = Cross!</div>
      <div className="text-xs text-red-300 font-bold">✕ Lose or 0s = Game Over</div>
    </div>
  </div>
);

const ConnectMini: React.FC = () => (
  <div className="flex items-center gap-4">
    <div className="relative p-2 rounded-xl bg-[#050e0a] border-2 border-emerald-400/45 shrink-0">
      <svg viewBox="0 0 84 84" className="w-[100px] h-[100px]">
        <path d="M12,12 L52,12 L52,32" fill="none" stroke="#4ade80" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M72,12 L72,72 L52,72" fill="none" stroke="#fb923c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32,32 L12,32 L12,72" fill="none" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M52,52 L32,52 L32,72" fill="none" stroke="#facc15" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="7" fill="#4ade80" stroke="#fff" strokeWidth="1.5" />
        <circle cx="52" cy="32" r="7" fill="#4ade80" stroke="#fff" strokeWidth="1.5" />
        <circle cx="72" cy="12" r="7" fill="#fb923c" stroke="#fff" strokeWidth="1.5" />
        <circle cx="52" cy="72" r="7" fill="#fb923c" stroke="#fff" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="7" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
        <circle cx="12" cy="72" r="7" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
        <circle cx="52" cy="52" r="7" fill="#facc15" stroke="#fff" strokeWidth="1.5" />
        <circle cx="32" cy="72" r="7" fill="#facc15" stroke="#fff" strokeWidth="1.5" />
      </svg>
    </div>
    <div className="space-y-1.5">
      <div className="font-display font-bold text-sm text-emerald-300">45s DEER RESERVE</div>
      <div className="text-xs text-white/85">Drag or tap same colors</div>
      <div className="text-xs text-limepulse font-bold">✓ Animals safe (+150 PTS)</div>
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4"
      onClick={closeAll}
    >
      <div
        className="tac-panel relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl p-5 sm:p-6 text-white anim-panel-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeAll}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {modal === 'howto' && (
          <div className="space-y-4">
            {/* Header + Page Indicator */}
            <div className="flex flex-wrap items-end justify-between gap-2 pr-8">
              <div>
                <div className="text-limepulse font-display font-bold text-[11px] tracking-[0.22em]">
                  RULES · PAGE {rulePage + 1} OF 3 · {pageTitles[rulePage]}
                </div>
                <h2 className="font-comic text-3xl sm:text-4xl tracking-wider text-white leading-tight">
                  HOW TO PLAY
                </h2>
              </div>
              <div className="flex items-center gap-1.5 mb-1">
                {[0, 1, 2].map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      gameAudio.playPageTurn();
                      setRulePage(p as 0 | 1 | 2);
                    }}
                    className={`h-2.5 rounded-full transition-all ${
                      rulePage === p ? 'w-8 bg-limepulse' : 'w-2.5 bg-white/25 hover:bg-white/50'
                    }`}
                    aria-label={`Rule page ${p + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* PAGE 1: JOURNEY & STRICT 3-USE RESOURCE LIMIT */}
            {rulePage === 0 && (
              <div key="p0" className="space-y-4 anim-panel-pop">
                {/* Visual Journey Strip */}
                <div className="rounded-xl bg-black/45 border border-limepulse/30 p-4">
                  <div className="text-[10px] font-display font-bold tracking-widest text-white/55 mb-3 text-center">
                    ESCORT RAJA HOME IN 3:00
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-display font-bold">
                    <span className="px-2.5 py-2 rounded-lg bg-amber-500/20 border border-amber-400/40">🏛️ ZOO</span>
                    <span className="text-limepulse">→</span>
                    <span className="px-2.5 py-2 rounded-lg bg-white/10 border border-white/20">🌿 MAZE 1</span>
                    <span className="text-limepulse">→</span>
                    <span className="px-2.5 py-2 rounded-lg bg-slate-600/35 border border-slate-400/40">🛣️ 🥩/🍗</span>
                    <span className="text-limepulse">→</span>
                    <span className="px-2.5 py-2 rounded-lg bg-white/10 border border-white/20">🏘️ MAZE 2</span>
                    <span className="text-limepulse">→</span>
                    <span className="px-2.5 py-2 rounded-lg bg-emerald-500/20 border border-emerald-400/40">🦌 PUZZLE</span>
                    <span className="text-limepulse">→</span>
                    <span className="px-2.5 py-2 rounded-lg bg-white/10 border border-white/20">🌲 MAZE 3</span>
                    <span className="text-limepulse">→</span>
                    <span className="px-2.5 py-2 rounded-lg bg-limepulse text-[#0c140e]">🚐 VAN ✓</span>
                  </div>
                </div>

                {/* Limited Resource Strategy Banner */}
                <div className="rounded-xl bg-amber-950/35 border-2 border-amber-400/45 p-4 space-y-3">
                  <div className="text-center">
                    <div className="font-display font-bold text-sm tracking-widest text-amber-300">
                      ⚠️ LIMITED RESOURCES — ONLY {MAX_TOOL_USES} OF EACH!
                    </div>
                    <div className="text-[11px] text-white/70 mt-0.5">
                      Every use costs <strong>1 charge + points</strong> from your <strong>1,200 PTS</strong> budget. Spend wisely!
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { name: 'BARRICADE', color: 'text-yellow-300', dot: 'bg-yellow-300', cost: TOOL_COSTS.barricade, icon: '🚧' },
                      { name: 'MIST GUIDE', color: 'text-sky-300', dot: 'bg-sky-300', cost: TOOL_COSTS.mist, icon: '💧' },
                      { name: 'SOUND LURE', color: 'text-purple-300', dot: 'bg-purple-300', cost: TOOL_COSTS.sound, icon: '♪' },
                    ].map((t) => (
                      <div key={t.name} className="rounded-xl bg-black/45 border border-white/15 p-3 text-center space-y-1.5">
                        <div className="text-2xl">{t.icon}</div>
                        <div className={`font-display font-bold text-xs ${t.color}`}>{t.name}</div>
                        <div className="flex justify-center gap-1.5">
                          {Array.from({ length: MAX_TOOL_USES }).map((_, i) => (
                            <span key={i} className={`w-3 h-3 rounded-full ${t.dot} shadow`} />
                          ))}
                        </div>
                        <div className="text-[10px] font-display text-white/70">
                          {MAX_TOOL_USES} USES · -{t.cost} PTS
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Controls Row */}
                <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-display">
                  <div className="rounded-lg bg-white/5 border border-white/10 py-2">
                    <div className="text-base">🗺️</div>
                    <strong className="text-limepulse">[Z]</strong> MAP VIEW
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 py-2">
                    <div className="text-base">💧😌</div>
                    WATER <strong className="text-sky-300">-15%</strong>
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 py-2">
                    <div className="text-base">⏱️</div>
                    MAX <strong className="text-amber-300">3:00</strong>
                  </div>
                </div>
              </div>
            )}

            {/* PAGE 2: 3 BIG VISUAL TOOL DIAGRAMS */}
            {rulePage === 1 && (
              <div key="p1" className="grid sm:grid-cols-3 gap-3 anim-panel-pop">
                <div className="rounded-xl bg-white/5 border border-yellow-400/35 p-3 space-y-2">
                  <BarricadeDiagram />
                  <div className="flex items-center justify-between font-display font-bold text-xs">
                    <span className="text-yellow-300">[1] BARRICADE</span>
                    <span className="px-1.5 py-0.5 rounded bg-yellow-400/20 text-yellow-200 text-[10px]">
                      3× · -{TOOL_COSTS.barricade}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/75 text-center">
                    Place at entrance early → <strong>+40 PTS</strong>
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-sky-400/35 p-3 space-y-2">
                  <MistDiagram />
                  <div className="flex items-center justify-between font-display font-bold text-xs">
                    <span className="text-sky-300">[2] MIST GUIDE</span>
                    <span className="px-1.5 py-0.5 rounded bg-sky-400/20 text-sky-200 text-[10px]">
                      3× · -{TOOL_COSTS.mist}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/75 text-center">
                    Pulls &amp; calms Raja down the safe lane
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-purple-400/35 p-3 space-y-2">
                  <SoundDiagram />
                  <div className="flex items-center justify-between font-display font-bold text-xs">
                    <span className="text-purple-300">[3] SOUND LURE</span>
                    <span className="px-1.5 py-0.5 rounded bg-purple-400/20 text-purple-200 text-[10px]">
                      3× · -{TOOL_COSTS.sound}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/75 text-center">
                    Beats crowd shouting → <strong>+80 PTS</strong>
                  </p>
                </div>
              </div>
            )}

            {/* PAGE 3: HAZARDS & MINI-GAMES */}
            {rulePage === 2 && (
              <div key="p2" className="space-y-3 anim-panel-pop">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/5 border border-limepulse/30 p-4 flex items-center justify-center">
                    <TicTacToeMini />
                  </div>
                  <div className="rounded-xl bg-white/5 border border-emerald-400/30 p-4 flex items-center justify-center">
                    <ConnectMini />
                  </div>
                </div>

                <div className="rounded-xl bg-red-950/35 border border-red-400/35 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-display font-bold text-red-300 px-1">
                    <span>SCATTER → SAVE BEFORE OFFICER INTERVENES!</span>
                    <span className="text-limepulse">USE [3] OR [2]</span>
                  </div>
                  <ScatterDiagram />
                </div>

                <div className="text-center text-[11px] text-white/60 font-display flex items-center justify-center gap-2">
                  <Eye className="w-3.5 h-3.5 text-limepulse" />
                  Drag to orbit/pan · Scroll to zoom · Press <kbd className="px-1 rounded bg-white/15">Z</kbd> for full Maze Overview
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
              <button
                onClick={() => {
                  gameAudio.playPageTurn();
                  setRulePage((p) => Math.max(0, p - 1) as 0 | 1 | 2);
                }}
                disabled={rulePage === 0}
                className="tac-btn flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-display font-bold"
              >
                <ChevronLeft className="w-4 h-4" /> PREV
              </button>

              <span className="text-xs font-display text-white/55 tracking-widest">
                {rulePage + 1} / 3
              </span>

              {rulePage < 2 ? (
                <button
                  onClick={() => {
                    gameAudio.playPageTurn();
                    setRulePage((p) => Math.min(2, p + 1) as 0 | 1 | 2);
                  }}
                  className="tac-btn flex items-center gap-1.5 px-5 py-2 rounded-lg bg-limepulse text-[#0c140e] text-xs font-display font-bold tracking-wider"
                >
                  NEXT <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={closeAll}
                  className="tac-btn flex items-center gap-1.5 px-5 py-2 rounded-lg bg-limepulse text-[#0c140e] text-xs font-display font-bold tracking-wider"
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

import React from 'react';
import { X, Volume2, Monitor, Eye, MousePointerClick } from 'lucide-react';
import { useGameStore } from '../../game/store';
import type { GraphicsQuality } from '../../game/types';

// Mini illustrated visual diagrams for zero-confusion How to Play!
const BarricadeDiagram: React.FC = () => (
  <svg viewBox="0 0 220 96" className="w-full h-24 rounded-lg bg-[#091511] border border-yellow-400/25">
    {/* Main path + dead end fork */}
    <path d="M12,68 L208,68" stroke="#6c5d42" strokeWidth="18" strokeLinecap="round" />
    <path d="M105,68 L105,22" stroke="#78483c" strokeWidth="16" strokeLinecap="round" />
    {/* Dead end red wall */}
    <rect x="85" y="10" width="40" height="10" rx="2" fill="#dc2626" />
    <text x="105" y="17.5" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="800">DEAD END</text>
    {/* Yellow-black barricade placed at entrance */}
    <rect x="86" y="42" width="38" height="10" rx="2" fill="#facc15" stroke="#111" strokeWidth="1.5" />
    <line x1="94" y1="42" x2="99" y2="52" stroke="#111" strokeWidth="2.5" />
    <line x1="106" y1="42" x2="111" y2="52" stroke="#111" strokeWidth="2.5" />
    {/* Early bonus pill */}
    <rect x="128" y="37" width="46" height="15" rx="7" fill="#064e3b" stroke="#c6f028" strokeWidth="1.2" />
    <text x="151" y="47" textAnchor="middle" fill="#c6f028" fontSize="8" fontWeight="800">+40 PTS</text>
    {/* Tiger icon turning safely east */}
    <circle cx="48" cy="68" r="10" fill="#ea580c" stroke="#111" strokeWidth="1.5" />
    <text x="48" y="72" textAnchor="middle" fontSize="11">🐅</text>
    {/* Arrow curving right */}
    <path d="M62,68 L184,68" stroke="#c6f028" strokeWidth="2.5" strokeDasharray="5 4" />
    <polygon points="184,63 196,68 184,73" fill="#c6f028" />
  </svg>
);

const MistDiagram: React.FC = () => (
  <svg viewBox="0 0 220 96" className="w-full h-24 rounded-lg bg-[#091511] border border-sky-400/25">
    <path d="M12,62 L92,62 L185,30" stroke="#6c5d42" strokeWidth="16" strokeLinecap="round" fill="none" />
    <path d="M92,62 L185,78" stroke="#574a38" strokeWidth="13" strokeLinecap="round" opacity="0.55" fill="none" />
    {/* Glowing blue mist trail */}
    <ellipse cx="145" cy="44" rx="34" ry="16" fill="#38bdf8" opacity="0.32" />
    <circle cx="132" cy="44" r="6" fill="#e0f2fe" opacity="0.8" />
    <circle cx="149" cy="39" r="8" fill="#bae6fd" opacity="0.7" />
    <circle cx="164" cy="34" r="5" fill="#e0f2fe" opacity="0.8" />
    {/* Tiger following mist */}
    <circle cx="46" cy="62" r="10" fill="#ea580c" stroke="#111" strokeWidth="1.5" />
    <text x="46" y="66" textAnchor="middle" fontSize="11">🐅</text>
    <path d="M62,62 L90,62 L124,50" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
    <polygon points="122,45 134,47 125,55" fill="#38bdf8" />
    <text x="155" y="76" textAnchor="middle" fill="#7dd3fc" fontSize="7.5" fontWeight="700">PULLS RAJA</text>
  </svg>
);

const SoundDiagram: React.FC = () => (
  <svg viewBox="0 0 220 96" className="w-full h-24 rounded-lg bg-[#091511] border border-purple-400/25">
    {/* Shouting crowd top */}
    <circle cx="152" cy="24" r="18" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
    <text x="152" y="29" textAnchor="middle" fontSize="15">👥</text>
    <text x="190" y="27" textAnchor="middle" fill="#fbbf24" fontSize="7" fontWeight="800">SHOUT!</text>
    {/* Purple Sound Lure bottom */}
    <circle cx="152" cy="70" r="16" fill="none" stroke="#c084fc" strokeWidth="2" />
    <circle cx="152" cy="70" r="24" fill="none" stroke="#c084fc" strokeWidth="1" opacity="0.5" />
    <text x="152" y="74" textAnchor="middle" fill="#e9d5ff" fontSize="13">♪</text>
    {/* Bonus pill */}
    <rect x="172" y="61" width="40" height="15" rx="7" fill="#064e3b" stroke="#c6f028" strokeWidth="1.2" />
    <text x="192" y="71" textAnchor="middle" fill="#c6f028" fontSize="7.5" fontWeight="800">+80</text>
    {/* Tiger redirected away from crowd to lure */}
    <circle cx="42" cy="48" r="10" fill="#ea580c" stroke="#111" strokeWidth="1.5" />
    <text x="42" y="52" textAnchor="middle" fontSize="11">🐅</text>
    <path d="M56,42 L126,26" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
    <text x="92" y="24" textAnchor="middle" fill="#fca5a5" fontSize="8">✕</text>
    <path d="M56,54 L126,69" stroke="#c084fc" strokeWidth="2.5" />
    <polygon points="124,63 136,71 122,74" fill="#c084fc" />
  </svg>
);

const TicTacToeMini: React.FC = () => (
  <div className="flex items-center gap-3">
    <div className="grid grid-cols-3 gap-1 p-1.5 rounded-lg bg-[#050e0a] border border-limepulse/40 shrink-0">
      {['🥩', '🍗', ' ', ' ', '🥩', '🍗', ' ', ' ', '🥩'].map((ch, i) => (
        <div
          key={i}
          className={`w-7 h-7 rounded flex items-center justify-center text-sm ${
            i === 0 || i === 4 || i === 8
              ? 'bg-emerald-500/35 border border-limepulse'
              : 'bg-white/5 border border-white/10'
          }`}
        >
          {ch}
        </div>
      ))}
    </div>
    <div className="text-[11px] space-y-1">
      <div className="font-display font-bold text-limepulse">15s CROSSING</div>
      <div className="text-emerald-300 font-semibold">✓ Win or Draw = Cross!</div>
      <div className="text-red-300">✕ Lose / 0s = Game Over</div>
    </div>
  </div>
);

const ConnectMini: React.FC = () => (
  <div className="flex items-center gap-3">
    <div className="relative p-1.5 rounded-lg bg-[#050e0a] border border-emerald-400/40 shrink-0">
      <svg viewBox="0 0 84 84" className="w-[84px] h-[84px]">
        {/* Connected colored pipes */}
        <path d="M12,12 L52,12 L52,32" fill="none" stroke="#4ade80" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M72,12 L72,72 L52,72" fill="none" stroke="#fb923c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32,32 L12,32 L12,72" fill="none" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M52,52 L32,52 L32,72" fill="none" stroke="#facc15" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* Dots */}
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
    <div className="text-[11px] space-y-1">
      <div className="font-display font-bold text-emerald-300">45s DEER RESERVE</div>
      <div className="text-white/85">Drag or tap same colors</div>
      <div className="text-limepulse font-semibold">✓ Animals vanish safely (+150)</div>
    </div>
  </div>
);

export const Modals: React.FC = () => {
  const modal = useGameStore((s) => s.modal);
  const setModal = useGameStore((s) => s.setModal);
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const updateAudioSettings = useGameStore((s) => s.updateAudioSettings);

  if (modal === 'none') return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4"
      onClick={() => setModal('none')}
    >
      <div
        className="tac-panel relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl p-5 sm:p-6 text-white anim-panel-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setModal('none')}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {modal === 'howto' && (
          <div className="space-y-4">
            <div>
              <div className="text-limepulse font-display font-bold text-[11px] tracking-[0.22em]">
                VISUAL FIELD GUIDE · 3:00 MAX
              </div>
              <h2 className="font-comic text-3xl sm:text-4xl tracking-wider text-white leading-tight">
                HOW TO PLAY
              </h2>
            </div>

            {/* 1. VISUAL JOURNEY MAP */}
            <div className="rounded-xl bg-black/45 border border-limepulse/25 p-3">
              <div className="text-[10px] font-display font-bold tracking-widest text-white/55 mb-2 text-center">
                YOUR RESCUE JOURNEY
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-display font-bold">
                <span className="px-2 py-1.5 rounded-lg bg-amber-500/20 border border-amber-400/40">🏛️ ZOO</span>
                <span className="text-limepulse">→</span>
                <span className="px-2 py-1.5 rounded-lg bg-white/10 border border-white/20">🌿 MAZE 1</span>
                <span className="text-limepulse">→</span>
                <span className="px-2 py-1.5 rounded-lg bg-slate-600/35 border border-slate-400/40">🛣️ 🥩/🍗</span>
                <span className="text-limepulse">→</span>
                <span className="px-2 py-1.5 rounded-lg bg-white/10 border border-white/20">🏘️ MAZE 2</span>
                <span className="text-limepulse">→</span>
                <span className="px-2 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40">🦌 PUZZLE</span>
                <span className="text-limepulse">→</span>
                <span className="px-2 py-1.5 rounded-lg bg-white/10 border border-white/20">🌲 MAZE 3</span>
                <span className="text-limepulse">→</span>
                <span className="px-2 py-1.5 rounded-lg bg-limepulse text-[#0c140e]">🚐 VAN ✓</span>
              </div>
            </div>

            {/* 2. THREE ILLUSTRATED TOOLS */}
            <div>
              <div className="flex items-center justify-between text-[10px] font-display font-bold tracking-widest text-white/60 mb-2">
                <span>YOUR 3 TOOLS (1,200 PTS BUDGET)</span>
                <span className="text-limepulse flex items-center gap-1"><MousePointerClick className="w-3 h-3" /> PICK &amp; CLICK PATH</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-white/5 border border-yellow-400/30 p-2.5 space-y-1.5">
                  <BarricadeDiagram />
                  <div className="flex items-center justify-between text-xs font-display font-bold">
                    <span className="text-yellow-300">[1] BARRICADE</span>
                    <span className="text-white/60">-60 pts</span>
                  </div>
                  <p className="text-[11px] text-white/75 leading-snug">
                    Block dead ends early to turn Raja back fast (+40 bonus!).
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-sky-400/30 p-2.5 space-y-1.5">
                  <MistDiagram />
                  <div className="flex items-center justify-between text-xs font-display font-bold">
                    <span className="text-sky-300">[2] MIST GUIDE</span>
                    <span className="text-white/60">-40 pts</span>
                  </div>
                  <p className="text-[11px] text-white/75 leading-snug">
                    Cool mist pulls Raja smoothly down the safe path.
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-purple-400/30 p-2.5 space-y-1.5">
                  <SoundDiagram />
                  <div className="flex items-center justify-between text-xs font-display font-bold">
                    <span className="text-purple-300">[3] SOUND LURE</span>
                    <span className="text-white/60">-50 pts</span>
                  </div>
                  <p className="text-[11px] text-white/75 leading-snug">
                    Diverts Raja away from shouting crowds (+80 bonus!).
                  </p>
                </div>
              </div>
            </div>

            {/* 3. TWO ILLUSTRATED MINI-GAMES */}
            <div className="grid sm:grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white/5 border border-limepulse/25 p-3">
                <TicTacToeMini />
              </div>
              <div className="rounded-xl bg-white/5 border border-emerald-400/25 p-3">
                <ConnectMini />
              </div>
            </div>

            {/* 4. DANGER & WATER VISUAL STRIP */}
            <div className="grid sm:grid-cols-2 gap-2.5 text-[11px]">
              <div className="rounded-xl bg-red-950/45 border border-red-400/35 p-3 flex items-center gap-3">
                <div className="text-2xl shrink-0">💨→🏃→🚨</div>
                <div>
                  <div className="font-display font-bold text-red-300 text-xs">CROWD SCATTER DANGER</div>
                  <div className="text-white/80">If Raja chases a person, distract with <strong>[3]</strong> or <strong>[2]</strong> before the officer steps in!</div>
                </div>
              </div>
              <div className="rounded-xl bg-sky-950/45 border border-sky-400/35 p-3 flex items-center gap-3">
                <div className="text-2xl shrink-0">💧😌</div>
                <div>
                  <div className="font-display font-bold text-sky-300 text-xs">WATER TROUGH &amp; CAMERA</div>
                  <div className="text-white/80">Water lowers stress <strong>-15%</strong>. Press <kbd className="px-1 rounded bg-white/15">Z</kbd> Map Overview · <Eye className="w-3 h-3 inline" /> Drag/Scroll!</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {modal === 'settings' && (
          <div>
            <div className="text-limepulse font-display font-bold text-xs tracking-[0.22em] mb-1">
              SYSTEM CONFIGURATION
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-wider mb-5">
              AUDIO &amp; GRAPHICS SETTINGS
            </h2>

            <div className="space-y-5">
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

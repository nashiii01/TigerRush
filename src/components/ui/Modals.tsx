import React from 'react';
import { X, Radio, Thermometer, Droplets, Umbrella, Eye, AlertTriangle, Volume2, Monitor } from 'lucide-react';
import { useGameStore } from '../../game/store';
import type { GraphicsQuality } from '../../game/types';

export const Modals: React.FC = () => {
  const modal = useGameStore((s) => s.modal);
  const setModal = useGameStore((s) => s.setModal);
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const updateAudioSettings = useGameStore((s) => s.updateAudioSettings);

  if (modal === 'none') return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={() => setModal('none')}
    >
      <div
        className="tac-panel relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl p-6 text-white anim-panel-pop"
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
          <div>
            <div className="text-limepulse font-display font-bold text-xs tracking-[0.22em] mb-1">
              FIELD MANUAL
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-wider mb-4">
              HOW TO PLAY — OPERATION SAFE PASSAGE
            </h2>

            <p className="text-sm text-white/80 leading-relaxed mb-4">
              Escort <span className="text-amber-300 font-semibold">Raja</span> across <strong>3 Mazes</strong> inside <span className="text-amber-300 font-semibold">3:00</span>: <strong>Maze 1</strong> → <strong>Road 🥩 vs 🍗 Tic-Tac-Toe</strong> → <strong>Maze 2</strong> → <strong>Deer Reserve Color-Connect Puzzle</strong> → <strong>Maze 3</strong> → <span className="text-emerald-400 font-semibold">Sanctuary Van</span>!
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              <div className="rounded-lg bg-white/5 border border-yellow-400/25 p-3.5">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-yellow-300 mb-1.5">
                  <Radio className="w-4 h-4" />
                  3 TOOLS · 1,000 PT BUDGET
                </div>
                <ul className="text-xs text-white/80 space-y-1.5">
                  <li><kbd className="px-1.5 py-0.5 rounded bg-white/15 font-mono">1</kbd> <strong>Barricade (-60)</strong> — block dead ends early (+40 bonus!).</li>
                  <li><kbd className="px-1.5 py-0.5 rounded bg-white/15 font-mono">2</kbd> <strong>Mist Guide (-40)</strong> — cool trail pulls Raja down a fork.</li>
                  <li><kbd className="px-1.5 py-0.5 rounded bg-white/15 font-mono">3</kbd> <strong>Sound Lure (-50)</strong> — distract Raja away from crowds (+80 bonus!).</li>
                </ul>
              </div>

              <div className="rounded-lg bg-white/5 border border-emerald-400/25 p-3.5">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-emerald-300 mb-1.5">
                  <Thermometer className="w-4 h-4" />
                  ROAD CROSSING &amp; SCOUTING
                </div>
                <ul className="text-xs text-white/80 space-y-1.5">
                  <li><kbd className="px-1.5 py-0.5 rounded bg-white/15 font-mono">Z</kbd> <strong>Map Overview</strong> — zoom out to spot dead ends early.</li>
                  <li><strong>🥩 vs 🍗 Crossing Challenge</strong> — win <strong>or draw</strong> in Tic-Tac-Toe within <strong>15s</strong> to cross the road!</li>
                  <li><Droplets className="w-3 h-3 inline text-limepulse" /> Losing or running out of the 15s clock ends the mission immediately.</li>
                </ul>
              </div>
            </div>

            {/* Thermal Scale */}
            <div className="rounded-lg bg-black/40 border border-white/10 p-3 mb-4">
              <div className="text-[11px] font-display tracking-widest text-white/60 mb-2">
                THERMAL GROUND SCALE
              </div>
              <div className="grid grid-cols-5 gap-1.5 text-center text-[10px] font-display font-bold">
                <div className="py-1.5 rounded bg-sky-500/80 text-black">BLUE · COOL</div>
                <div className="py-1.5 rounded bg-emerald-400/85 text-black">GREEN · OK</div>
                <div className="py-1.5 rounded bg-yellow-400/90 text-black">YELLOW · WARM</div>
                <div className="py-1.5 rounded bg-orange-400/90 text-black">ORANGE · HOT</div>
                <div className="py-1.5 rounded bg-red-500/90 text-white">RED · DANGER</div>
              </div>
            </div>

            {/* Pro Strategy & Mistakes Warning */}
            <div className="flex items-start gap-2.5 rounded-lg bg-amber-500/10 border border-amber-400/30 p-3 text-xs text-amber-100">
              <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div><strong>Spot dead ends early!</strong> Placing a Barricade at the first entrance earns <strong>+40 pts</strong> and keeps Raja from wasting time.</div>
                <div><strong>Divert away from people:</strong> Use Sound Lure on a side path near crowds so Raja avoids onlookers (+80 pts).</div>
                <div><Eye className="w-3 h-3 inline mr-1" />Drag to orbit/pan · Scroll to zoom · Press <kbd className="px-1 rounded bg-white/15">Z</kbd> for wide Map Overview.</div>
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
              {/* Audio */}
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

              {/* Graphics & Gameplay */}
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
                  <span>Show First 30s Guided Tutorial</span>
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

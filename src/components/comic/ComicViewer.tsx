import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  FastForward,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ComicPageData } from '../../game/types';
import { gameAudio } from '../../game/audio';
import { useGameStore } from '../../game/store';
import { ChennaiStoryScene } from './ChennaiStoryScenes';

interface ComicViewerProps {
  pages: ComicPageData[];
  mode: 'intro' | 'win' | 'lose';
  onFinish: () => void;
}

// Minimum scene display duration (ms) when voiceover is off or unavailable
function getSceneDurationMs(page: ComicPageData): number {
  const words =
    page.narration.split(' ').length + (page.speech ? page.speech.text.split(' ').length : 0);
  if (page.id === 'intro-3') return 7200; // Extra beat for rising escape alert & siren
  return Math.max(5200, Math.min(9200, words * 330 + 2200));
}

// Trigger rich procedural Chennai SFX tailored to each scene
function playSceneSfx(pageId: string): number[] {
  const timers: number[] = [];
  const later = (fn: () => void, ms: number) => {
    timers.push(window.setTimeout(fn, ms));
  };

  switch (pageId) {
    case 'intro-1':
      gameAudio.playTempleBell();
      later(() => gameAudio.playAutoHorn(), 2400);
      break;
    case 'intro-2':
      gameAudio.playBranchCrack();
      later(() => gameAudio.playAlert(), 550);
      later(() => gameAudio.playAutoHorn(), 1500);
      break;
    case 'intro-3':
      gameAudio.playTigerRoar();
      later(() => gameAudio.playEscapeSiren(), 520);
      later(() => gameAudio.playBusHorn(), 2600);
      break;
    case 'intro-4':
      gameAudio.playCityWhoosh();
      later(() => gameAudio.playAutoHorn(), 900);
      later(() => gameAudio.playAlert(), 2200);
      break;
    case 'intro-5':
      gameAudio.playBusHorn();
      later(() => gameAudio.playAutoHorn(), 1300);
      later(() => gameAudio.playTempleBell(), 2900);
      break;
    case 'intro-6':
      gameAudio.playTempleBell();
      later(() => gameAudio.playScan(), 950);
      later(() => gameAudio.playRelay('whistle'), 2100);
      break;
    case 'win-1':
      gameAudio.playMist();
      later(() => gameAudio.playTempleBell(), 900);
      break;
    case 'win-2':
      gameAudio.playAutoHorn();
      later(() => gameAudio.playRelay('birds'), 1200);
      break;
    case 'win-3':
      gameAudio.playTempleBell();
      later(() => gameAudio.playRelay('birds'), 1100);
      break;
    case 'win-4':
      gameAudio.playVictory();
      later(() => gameAudio.playTempleBell(), 850);
      break;
    case 'lose-1':
      gameAudio.playEscapeSiren();
      later(() => gameAudio.playFailure(), 1300);
      break;
    case 'lose-2':
      gameAudio.playTempleBell();
      later(() => gameAudio.playAlert(), 1100);
      break;
    default:
      break;
  }
  return timers;
}

// Pick the best natural English narrator voice available in the browser
function pickNarratorVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find((v) => /en-IN/i.test(v.lang)) ||
    voices.find((v) => /Google UK English/i.test(v.name)) ||
    voices.find((v) => /Google US English/i.test(v.name)) ||
    voices.find((v) => /en-GB/i.test(v.lang)) ||
    voices.find((v) => /^en/i.test(v.lang)) ||
    voices[0]
  );
}

export const ComicViewer: React.FC<ComicViewerProps> = ({ pages, mode, onFinish }) => {
  const tigerVariant = useGameStore((s) => s.settings.tigerVariant);
  const audioSettings = useGameStore((s) => s.settings.audio);
  const muted = audioSettings.muted;
  const updateSettings = useGameStore((s) => s.updateSettings);

  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [progress, setProgress] = useState(0); // 0..1 within current scene
  const [videoEnded, setVideoEnded] = useState(false);

  const sfxTimersRef = useRef<number[]>([]);
  const progressIntervalRef = useRef<number | null>(null);
  const sceneStartRef = useRef<number>(Date.now());
  const elapsedBeforePauseRef = useRef<number>(0);

  const page = pages[index];
  const isFirst = index === 0;
  const isLast = index === pages.length - 1;
  const durationMs = getSceneDurationMs(page);

  const clearTimersAndSpeech = useCallback(() => {
    sfxTimersRef.current.forEach((t) => window.clearTimeout(t));
    sfxTimersRef.current = [];
    if (progressIntervalRef.current !== null) {
      window.clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const finishVideo = useCallback(() => {
    clearTimersAndSpeech();
    gameAudio.playClick();
    onFinish();
  }, [clearTimersAndSpeech, onFinish]);

  const jumpToScene = useCallback(
    (targetIdx: number) => {
      gameAudio.unlock();
      clearTimersAndSpeech();
      elapsedBeforePauseRef.current = 0;
      setProgress(0);
      setVideoEnded(false);
      setIndex(Math.max(0, Math.min(pages.length - 1, targetIdx)));
      setIsPlaying(true);
    },
    [clearTimersAndSpeech, pages.length]
  );

  const goNext = useCallback(() => {
    if (isLast) {
      finishVideo();
      return;
    }
    jumpToScene(index + 1);
  }, [finishVideo, index, isLast, jumpToScene]);

  const goPrev = useCallback(() => {
    if (isFirst) return;
    jumpToScene(index - 1);
  }, [index, isFirst, jumpToScene]);

  const togglePlay = useCallback(() => {
    gameAudio.unlock();
    if (videoEnded) {
      jumpToScene(0);
      return;
    }
    setIsPlaying((prev) => {
      const next = !prev;
      if (!next) {
        elapsedBeforePauseRef.current = Date.now() - sceneStartRef.current;
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.pause();
        }
      } else {
        sceneStartRef.current = Date.now() - elapsedBeforePauseRef.current;
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.resume();
        }
      }
      return next;
    });
  }, [jumpToScene, videoEnded]);

  // Speak narration + trigger Chennai SFX whenever a new scene starts playing
  useEffect(() => {
    gameAudio.unlock();
    clearTimersAndSpeech();
    elapsedBeforePauseRef.current = 0;
    setProgress(0);
    setVideoEnded(false);

    if (!isPlaying) return;

    // 1. Trigger scene-specific Chennai SFX
    sfxTimersRef.current = playSceneSfx(page.id);

    // 2. Speak voiceover narration (when enabled & unmuted)
    let speechFinished = !voiceOn || muted;
    if (!speechFinished && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const scriptParts = [page.narration];
      if (page.speech) {
        scriptParts.push(`${page.speech.speaker} says: ${page.speech.text}`);
      } else if (page.isFinal && page.finalHeadline) {
        scriptParts.push(page.finalHeadline);
      }
      const utter = new SpeechSynthesisUtterance(scriptParts.join(' '));
      const voice = pickNarratorVoice();
      if (voice) utter.voice = voice;
      utter.rate = page.id === 'intro-3' ? 1.04 : 0.96;
      utter.pitch = page.id === 'intro-3' ? 1.05 : 0.98;
      utter.volume = 0.95;
      utter.onend = () => {
        speechFinished = true;
      };
      utter.onerror = () => {
        speechFinished = true;
      };
      try {
        window.speechSynthesis.speak(utter);
      } catch {
        speechFinished = true;
      }
    }

    // 3. Smooth progress bar & auto-advance like a real video player
    sceneStartRef.current = Date.now();
    progressIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - sceneStartRef.current;
      const pct = Math.min(1, elapsed / durationMs);
      setProgress(pct);

      // Advance once timeline finishes (and speech finishes or reaches safety cap)
      if (pct >= 1 && (speechFinished || elapsed > durationMs + 4200)) {
        if (progressIntervalRef.current !== null) {
          window.clearInterval(progressIntervalRef.current);
          progressIntervalRef.current = null;
        }
        if (index < pages.length - 1) {
          setIndex((i) => Math.min(pages.length - 1, i + 1));
        } else {
          setVideoEnded(true);
          setIsPlaying(false);
        }
      }
    }, 60);

    return () => {
      clearTimersAndSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, page.id, voiceOn, muted]);

  // Keep progress timer synced cleanly if user pauses/resumes mid-scene
  useEffect(() => {
    if (!isPlaying && progressIntervalRef.current !== null) {
      window.clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    } else if (isPlaying && !videoEnded && progressIntervalRef.current === null && progress > 0 && progress < 1) {
      sceneStartRef.current = Date.now() - elapsedBeforePauseRef.current;
      progressIntervalRef.current = window.setInterval(() => {
        const elapsed = Date.now() - sceneStartRef.current;
        const pct = Math.min(1, elapsed / durationMs);
        setProgress(pct);
        if (pct >= 1) {
          if (progressIntervalRef.current !== null) {
            window.clearInterval(progressIntervalRef.current);
            progressIntervalRef.current = null;
          }
          if (index < pages.length - 1) {
            setIndex((i) => Math.min(pages.length - 1, i + 1));
          } else {
            setVideoEnded(true);
            setIsPlaying(false);
          }
        }
      }, 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'Enter' && isLast) {
        e.preventDefault();
        finishVideo();
      } else if (e.key === 'Escape') {
        finishVideo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finishVideo, goNext, goPrev, isLast, togglePlay]);

  // Clean up speechSynthesis on unmount
  useEffect(() => () => clearTimersAndSpeech(), [clearTimersAndSpeech]);

  const finishLabel = mode === 'intro' ? 'START OPERATION' : 'VIEW MISSION REPORT';
  const modeLabel =
    mode === 'intro'
      ? 'PROLOGUE VIDEO · CHENNAI'
      : mode === 'win'
      ? 'VICTORY FILM · CHENNAI'
      : 'MISSION DEBRIEF FILM';

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#040708] overflow-hidden p-2 sm:p-5 select-none">
      {/* Cinematic ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            mode === 'win'
              ? 'radial-gradient(circle at 50% 45%, rgba(74,222,128,0.16), rgba(4,7,8,0.98) 72%)'
              : mode === 'lose' || page.id === 'intro-3'
              ? 'radial-gradient(circle at 50% 45%, rgba(239,68,68,0.22), rgba(4,7,8,0.98) 72%)'
              : 'radial-gradient(circle at 50% 45%, rgba(198,240,40,0.11), rgba(4,7,8,0.98) 72%)',
        }}
      />

      {/* Top Theater Header */}
      <div className="relative z-10 w-full max-w-5xl flex items-center justify-between gap-2 mb-2 px-1">
        <div className="flex items-center gap-2.5">
          <span
            className={`px-2.5 py-1 rounded font-display font-bold text-[11px] tracking-widest uppercase ${
              page.id === 'intro-3'
                ? 'bg-red-600 text-white animate-pulse'
                : mode === 'win'
                ? 'bg-emerald-400 text-[#051a0f]'
                : 'bg-limepulse text-[#0c140e]'
            }`}
          >
            {modeLabel}
          </span>
          <span className="hidden sm:inline text-xs text-white/75 font-display tracking-wider">
            SCENE {page.pageNumber} / {page.totalPages} · {page.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setVoiceOn((v) => !v)}
            title={voiceOn ? 'Mute Voiceover' : 'Enable Voiceover'}
            className={`tac-btn flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-[11px] font-display font-bold tracking-wider ${
              voiceOn
                ? 'border-limepulse/60 bg-limepulse/15 text-limepulse'
                : 'border-white/20 bg-white/5 text-white/60'
            }`}
          >
            {voiceOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{voiceOn ? 'VOICE ON' : 'VOICE OFF'}</span>
          </button>

          <button
            onClick={() => updateSettings({ audio: { ...audioSettings, muted: !muted } })}
            title={muted ? 'Unmute Audio' : 'Mute Audio'}
            className="tac-btn p-1.5 rounded-md border border-white/20 bg-white/5 hover:bg-white/15 text-white/85"
          >
            {muted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={finishVideo}
            className="tac-btn flex items-center gap-1 px-3 py-1.5 rounded-md border border-white/20 bg-white/5 hover:bg-white/15 text-[11px] font-display font-bold tracking-wider text-white/90"
          >
            <FastForward className="w-3.5 h-3.5" />
            SKIP
          </button>
        </div>
      </div>

      {/* Main 16:9 Cinema Video Frame */}
      <div className="relative z-10 w-full max-w-5xl rounded-xl overflow-hidden border-2 border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)] bg-black">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <ChennaiStoryScene
            pageId={page.id}
            tigerVariant={tigerVariant}
            paused={!isPlaying}
          />

          {/* Top subtle letterbox vignette + scene badge */}
          <div className="absolute top-0 inset-x-0 h-14 bg-gradient-to-b from-black/75 to-transparent pointer-events-none" />
          <div
            className={`absolute ${
              page.id === 'intro-3' ? 'top-10' : 'top-3'
            } left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 border border-white/20 backdrop-blur-sm`}
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="font-display font-bold text-[10px] sm:text-xs tracking-[0.18em] text-limepulse">
              {page.badge}
            </span>
          </div>

          {/* Cinematic Comic SFX Pop */}
          {page.sfx && (
            <div
              key={`sfx-${page.id}`}
              className={`anim-sfx absolute ${
                page.id === 'intro-3' ? 'top-20' : 'top-14'
              } left-4 bg-[#ffe14a] border-[3px] border-[#141414] px-3 py-0.5 shadow-[4px_4px_0_#141414]`}
            >
              <span className="font-comic text-xl sm:text-3xl text-[#c81e1e] tracking-widest">
                {page.sfx}
              </span>
            </div>
          )}

          {/* Final Headline Overlay (solid dark plate placed cleanly in upper open sky!) */}
          {page.isFinal && (
            <div
              className="absolute top-12 sm:top-14 left-1/2 -translate-x-1/2 max-w-[90%] sm:max-w-lg text-center border-2 border-limepulse px-5 py-3 rounded-xl shadow-[0_10px_38px_rgba(0,0,0,0.85),0_0_26px_rgba(198,240,40,0.42)] anim-fade-up"
              style={{ backgroundColor: 'rgba(8, 15, 11, 0.94)' }}
            >
              <div className="font-comic text-xl sm:text-3xl text-limepulse tracking-wide leading-tight drop-shadow">
                {page.finalHeadline}
              </div>
              <div className="font-display font-bold text-[11px] sm:text-xs text-white tracking-[0.22em] mt-1">
                {page.finalSub}
              </div>
            </div>
          )}

          {/* Cinema Subtitle Bar (Voiceover captions) */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/78 to-transparent pt-10 pb-3 px-4 sm:px-8 text-center pointer-events-none">
            <p className="font-comic-body font-bold text-sm sm:text-lg text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] leading-snug max-w-3xl mx-auto">
              {page.narration}
            </p>
            {page.speech && (
              <p className="mt-1 text-xs sm:text-sm font-display text-limepulse/95 tracking-wide">
                <span className="font-bold uppercase mr-1.5">{page.speech.speaker}:</span>
                <span className="text-amber-100">“{page.speech.text}”</span>
              </p>
            )}
          </div>
        </div>

        {/* Interactive Video Scrub Timeline */}
        <div className="bg-[#0b1012] px-4 pt-2.5 pb-1 border-t border-white/10">
          <div className="flex gap-1.5">
            {pages.map((p, i) => {
              const fill = i < index ? 100 : i === index ? progress * 100 : 0;
              return (
                <button
                  key={p.id}
                  onClick={() => jumpToScene(i)}
                  aria-label={`Jump to scene ${i + 1}: ${p.title}`}
                  className="group relative flex-1 h-2 rounded-full bg-white/15 overflow-hidden hover:h-2.5 transition-all"
                >
                  <div
                    className={`h-full transition-[width] duration-75 ${
                      p.id === 'intro-3'
                        ? 'bg-gradient-to-r from-amber-400 to-red-500'
                        : 'bg-limepulse'
                    }`}
                    style={{ width: `${fill}%` }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Video Transport Controls */}
        <div className="bg-[#0b1012] px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={goPrev}
              disabled={isFirst}
              aria-label="Previous scene"
              className="tac-btn p-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={togglePlay}
              aria-label={videoEnded ? 'Replay video' : isPlaying ? 'Pause video' : 'Play video'}
              className="tac-btn flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-display font-bold tracking-wider text-white"
            >
              {videoEnded ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5" />
                  REPLAY
                </>
              ) : isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  PAUSE
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  PLAY
                </>
              )}
            </button>
            <button
              onClick={() => jumpToScene(0)}
              title="Restart Video"
              className="tac-btn hidden sm:inline-flex p-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-white/80"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 text-[11px] font-display text-white/55 tracking-wider">
            <span>{isPlaying ? '● PLAYING WITH VOICEOVER' : videoEnded ? '■ VIDEO COMPLETE' : '❚❚ PAUSED'}</span>
            <span>·</span>
            <span>[SPACE] PLAY/PAUSE</span>
          </div>

          <button
            onClick={goNext}
            className={`tac-btn flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg font-display font-bold text-xs sm:text-sm tracking-wider ${
              isLast || videoEnded
                ? 'bg-limepulse text-[#0c140e] shadow-[0_0_24px_rgba(198,240,40,0.55)] anim-pulse-glow'
                : 'bg-limepulse/90 text-[#0c140e]'
            }`}
          >
            {isLast || videoEnded ? (
              <>
                {mode === 'intro' ? <Play className="w-4 h-4 fill-current" /> : <BarChart3 className="w-4 h-4" />}
                {finishLabel}
              </>
            ) : (
              <>
                NEXT SCENE
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

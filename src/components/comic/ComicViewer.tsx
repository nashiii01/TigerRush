import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FastForward, Play, BarChart3 } from 'lucide-react';
import type { ComicPageData } from '../../game/types';
import { gameAudio } from '../../game/audio';
import { ComicArtwork } from './ComicArtwork';

interface ComicViewerProps {
  pages: ComicPageData[];
  mode: 'intro' | 'win' | 'lose';
  onFinish: () => void;
}

export const ComicViewer: React.FC<ComicViewerProps> = ({ pages, mode, onFinish }) => {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<'next' | 'prev'>('next');

  const page = pages[index];
  const isFirst = index === 0;
  const isLast = index === pages.length - 1;

  const goNext = () => {
    gameAudio.unlock();
    if (isLast) {
      gameAudio.playClick();
      onFinish();
      return;
    }
    gameAudio.playPageTurn();
    setDir('next');
    setIndex((i) => Math.min(pages.length - 1, i + 1));
  };

  const goPrev = () => {
    if (isFirst) return;
    gameAudio.unlock();
    gameAudio.playPageTurn();
    setDir('prev');
    setIndex((i) => Math.max(0, i - 1));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        onFinish();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, isLast]);

  const finishLabel =
    mode === 'intro' ? 'START OPERATION' : 'VIEW MISSION REPORT';

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#060908] overflow-hidden p-3 sm:p-6">
      {/* Subtle dark desk vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            mode === 'win'
              ? 'radial-gradient(circle at 50% 40%, rgba(74,222,128,0.16), rgba(5,10,8,0.96) 72%)'
              : mode === 'lose'
              ? 'radial-gradient(circle at 50% 40%, rgba(239,68,68,0.16), rgba(5,10,8,0.96) 72%)'
              : 'radial-gradient(circle at 50% 40%, rgba(198,240,40,0.12), rgba(5,10,8,0.96) 72%)',
        }}
      />

      {/* Top Comic Header Bar */}
      <div className="relative z-10 w-full max-w-5xl flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded bg-limepulse text-[#0c140e] font-display font-bold text-xs tracking-widest uppercase">
            {mode === 'intro' ? 'PROLOGUE COMIC' : mode === 'win' ? 'VICTORY COMIC' : 'DEBRIEF COMIC'}
          </span>
          <span className="text-xs sm:text-sm text-white/70 font-display tracking-wider">
            PAGE {page.pageNumber} OF {page.totalPages}
          </span>
        </div>

        <button
          onClick={onFinish}
          className="tac-btn flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/20 bg-white/5 hover:bg-white/15 text-xs font-display tracking-wider text-white/85"
        >
          <FastForward className="w-3.5 h-3.5" />
          SKIP STORY
        </button>
      </div>

      {/* Main Graphic Novel Page */}
      <div
        key={page.id}
        className={`relative z-10 w-full max-w-5xl comic-paper-frame rounded-lg p-3 sm:p-5 border-[5px] border-[#1a1612] ${
          dir === 'next' ? 'anim-page-next' : 'anim-page-prev'
        }`}
      >
        {/* Subtle halftone paper texture overlay */}
        <div className="comic-halftone absolute inset-0 rounded pointer-events-none opacity-40" />

        {/* Spine accent stripe */}
        <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-[#2c2217]/40 to-transparent pointer-events-none rounded-l" />

        {/* Panel Content */}
        <div className="relative z-10">
          {/* Chapter Ribbon */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="inline-flex items-center gap-2 bg-[#141414] text-limepulse px-3 py-1 font-display text-xs sm:text-sm font-bold tracking-widest uppercase">
              {page.badge}
            </div>
            <div className="font-comic text-xl sm:text-3xl text-[#141414] tracking-wider">
              {page.title}
            </div>
          </div>

          {/* Primary Illustrated Panel */}
          <div className="relative comic-panel-border bg-[#0b1315] rounded-sm overflow-hidden aspect-[16/8.6] anim-panel-pop">
            <ComicArtwork pageId={page.id} />

            {/* Top-left Narration Box */}
            <div className="absolute top-3 left-3 max-w-[82%] sm:max-w-[60%] comic-caption px-3.5 py-2 -rotate-1">
              <p className="font-comic-body font-bold text-xs sm:text-base leading-snug">
                {page.narration}
              </p>
            </div>

            {/* Dramatic Comic SFX Burst */}
            {page.sfx && (
              <div className="anim-sfx absolute top-3 right-3 sm:top-5 sm:right-6 bg-[#ffe14a] border-[4px] border-[#141414] px-3 py-1 shadow-[5px_5px_0_#141414]">
                <span className="font-comic text-xl sm:text-4xl text-[#c81e1e] tracking-widest">
                  {page.sfx}
                </span>
              </div>
            )}

            {/* Speech Bubble */}
            {page.speech && (
              <div
                className={`absolute bottom-3 ${
                  page.speech.position === 'left' ? 'left-3' : 'right-3'
                } max-w-[78%] sm:max-w-[50%] comic-speech rounded-2xl px-4 py-2.5`}
              >
                <div className="text-[10px] font-display font-bold tracking-wider text-emerald-800 uppercase mb-0.5">
                  {page.speech.speaker}
                </div>
                <p className="font-comic-body font-bold text-xs sm:text-sm leading-snug text-[#141414]">
                  “{page.speech.text}”
                </p>
              </div>
            )}

            {/* Final Dramatic Mission / Ending Banner */}
            {page.isFinal && (
              <div className="absolute bottom-3 inset-x-3 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-md bg-[#121614]/95 border-[4px] border-limepulse px-5 py-3.5 shadow-[6px_6px_0_#141414] -rotate-1 anim-panel-pop">
                <div className="font-comic text-2xl sm:text-3xl text-limepulse tracking-wide leading-tight">
                  {page.finalHeadline}
                </div>
                <div className="font-display font-bold text-xs sm:text-sm text-white tracking-[0.2em] mt-1">
                  {page.finalSub}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Comic Controls */}
      <div className="relative z-10 w-full max-w-5xl flex items-center justify-between gap-3 mt-4">
        <button
          onClick={goPrev}
          disabled={isFirst}
          className="tac-btn flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed text-xs sm:text-sm font-display font-bold tracking-wider"
        >
          <ChevronLeft className="w-4 h-4" />
          PREVIOUS
        </button>

        {/* Page Indicator Dots */}
        <div className="flex items-center gap-2">
          {pages.map((p, i) => (
            <button
              key={p.id}
              onClick={() => {
                gameAudio.playPageTurn();
                setDir(i >= index ? 'next' : 'prev');
                setIndex(i);
              }}
              aria-label={`Go to page ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index
                  ? 'w-8 bg-limepulse shadow-[0_0_10px_rgba(198,240,40,0.8)]'
                  : 'w-2.5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          className={`tac-btn flex items-center gap-2 px-5 py-2.5 rounded-lg font-display font-bold text-xs sm:text-sm tracking-wider ${
            isLast
              ? 'bg-limepulse text-[#0c140e] shadow-[0_0_24px_rgba(198,240,40,0.5)] anim-pulse-glow'
              : 'bg-limepulse/90 text-[#0c140e]'
          }`}
        >
          {isLast ? (
            <>
              {mode === 'intro' ? <Play className="w-4 h-4 fill-current" /> : <BarChart3 className="w-4 h-4" />}
              {finishLabel}
            </>
          ) : (
            <>
              NEXT PAGE
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

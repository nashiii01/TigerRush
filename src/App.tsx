import React, { useEffect } from 'react';
import { useGameStore } from './game/store';
import { INTRO_COMIC_PAGES, LOSE_COMIC_PAGES, WIN_COMIC_PAGES } from './game/worldData';
import { HomeScreen } from './components/ui/HomeScreen';
import { Modals } from './components/ui/Modals';
import { ComicViewer } from './components/comic/ComicViewer';
import { GameWorld } from './components/three/GameWorld';
import { GameHUD } from './components/ui/GameHUD';
import { MissionReport } from './components/ui/MissionReport';

export const App: React.FC = () => {
  const screen = useGameStore((s) => s.screen);
  const startMission = useGameStore((s) => s.startMission);
  const setScreen = useGameStore((s) => s.setScreen);
  const setActiveTool = useGameStore((s) => s.setActiveTool);
  const toggleOverview = useGameStore((s) => s.toggleOverview);
  const togglePause = useGameStore((s) => s.togglePause);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const cameraFollow = useGameStore((s) => s.settings.cameraFollow);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (screen !== 'playing') return;
      const key = e.key.toLowerCase();

      if (key === '1' || key === 'b') {
        setActiveTool('barricade');
      } else if (key === '2' || key === 'm') {
        setActiveTool('mist');
      } else if (key === '3' || key === 's') {
        setActiveTool('sound');
      } else if (key === 'z') {
        toggleOverview();
      } else if (key === 'f') {
        updateSettings({ cameraFollow: !cameraFollow });
      } else if (key === 'p') {
        togglePause();
      } else if (key === 'escape') {
        if (useGameStore.getState().activeTool !== 'none') {
          setActiveTool('none');
        } else {
          togglePause();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    screen,
    setActiveTool,
    toggleOverview,
    togglePause,
    updateSettings,
    cameraFollow,
  ]);

  return (
    <div
      className="w-screen h-screen overflow-hidden bg-[#050a08] relative"
      onContextMenu={(e) => {
        if (screen === 'playing' && useGameStore.getState().activeTool !== 'none') {
          e.preventDefault();
          setActiveTool('none');
        }
      }}
    >
      {screen === 'home' && <HomeScreen />}

      {screen === 'intro_comic' && (
        <ComicViewer
          pages={INTRO_COMIC_PAGES}
          mode="intro"
          onFinish={startMission}
        />
      )}

      {screen === 'playing' && (
        <>
          <GameWorld />
          <GameHUD />
        </>
      )}

      {screen === 'win_comic' && (
        <ComicViewer
          pages={WIN_COMIC_PAGES}
          mode="win"
          onFinish={() => setScreen('report')}
        />
      )}

      {screen === 'lose_comic' && (
        <ComicViewer
          pages={LOSE_COMIC_PAGES}
          mode="lose"
          onFinish={() => setScreen('report')}
        />
      )}

      {screen === 'report' && <MissionReport />}

      <Modals />
    </div>
  );
};

export default App;

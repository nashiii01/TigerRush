import { create } from 'zustand';
import { gameAudio } from './audio';
import { loadLeaderboard, saveWinningRun } from './leaderboard';
import {
  INITIAL_TRAFFIC,
  MAX_TOOL_USES,
  MAZE_NODES,
  MISSION_DURATION,
  START_SCORE,
  TOOL_COSTS,
  TOOL_DURATIONS,
} from './worldData';
import type {
  ChasedPerson,
  GameAlert,
  GameScreen,
  GameSettings,
  LeaderboardEntry,
  LiveGuidance,
  LossReason,
  MissionMetrics,
  PlacedTool,
  RoadStatus,
  TigerEntity,
  ToolType,
  TrafficCar,
} from './types';

function angleDiff(a: number, b: number): number {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function makeInitialTiger(): TigerEntity {
  const start = MAZE_NODES.w_start;
  return {
    x: start.x,
    z: start.z,
    yaw: 0,
    targetYaw: 0,
    speed: 0,
    state: 'OBSERVING',
    currentNodeId: 'w_start',
    targetNodeId: 'w_fork1',
    prevNodeId: 'w_start',
    stress: 12,
    pauseTimer: 1.8,
    agitatedTimer: 0,
    progress: 0,
    walkPhase: 0,
    crossedRoad: false,
    clearedForest: false,
    alertIndicator: 'calm',
  };
}

function makeInitialTraffic(): TrafficCar[] {
  return INITIAL_TRAFFIC.map((c) => ({ ...c }));
}

function findNearestNodeId(x: number, z: number, maxDist = 7.6): string | null {
  let bestId: string | null = null;
  let bestD = maxDist;
  for (const node of Object.values(MAZE_NODES)) {
    const d = Math.hypot(node.x - x, node.z - z);
    if (d < bestD) {
      bestD = d;
      bestId = node.id;
    }
  }
  return bestId;
}

function isNodeBarricaded(nodeId: string, tools: PlacedTool[]): boolean {
  return tools.some((t) => t.type === 'barricade' && t.nodeId === nodeId);
}

function computeProgress(x: number): number {
  // Total journey: -52 (0%) -> +94 (100%)
  return Math.max(0, Math.min(100, Math.round(((x + 52) / 146) * 100)));
}

function computeRoadStatus(traffic: TrafficCar[]): RoadStatus {
  let nearestDist = 999;
  for (const car of traffic) {
    const signedDist = -car.dir * car.z;
    const absDist = Math.abs(car.z);
    if (absDist < 5.2) nearestDist = Math.min(nearestDist, absDist);
    else if (signedDist > 0 && signedDist < nearestDist) nearestDist = signedDist;
  }
  if (nearestDist < 9.5) return { state: 'danger', nearestDist, label: 'WAIT · CAR NEAR' };
  if (nearestDist < 15.5) return { state: 'caution', nearestDist, label: 'CAUTION · FAST CAR' };
  return { state: 'safe', nearestDist, label: 'SAFE GAP · GO' };
}

function pickNextNode(
  currentId: string,
  prevId: string,
  tools: PlacedTool[],
  elapsed: number,
  crowdsClearedIds: string[],
  crowdsScatteredIds: string[],
  usedWaterIds: string[],
  tigerStress: number
): string {
  const cur = MAZE_NODES[currentId];
  if (!cur || cur.neighbors.length === 0) return currentId;

  const openNeighbors = cur.neighbors.filter((nId) => !isNodeBarricaded(nId, tools));
  const candidates = openNeighbors.length > 0 ? openNeighbors : cur.neighbors;
  if (candidates.length === 1) return candidates[0];

  const hasActiveSound = tools.some((t) => t.type === 'sound' && t.remaining > 0);
  const hasActiveMist = tools.some((t) => t.type === 'mist' && t.remaining > 0);

  let bestId = candidates[0];
  let bestScore = -9999;

  for (const candId of candidates) {
    const wp = MAZE_NODES[candId];
    if (!wp) continue;
    let score = 0;

    if (candId === prevId) score -= 24;

    for (const t of tools) {
      if (t.type === 'mist' && t.remaining > 0) {
        const dCand = Math.hypot(wp.x - t.x, wp.z - t.z);
        const dCur = Math.hypot(cur.x - t.x, cur.z - t.z);
        if (dCand < 6.5) score += 68;
        else if (dCand < dCur) score += 28;
      }
    }

    for (const t of tools) {
      if (t.type === 'sound' && t.remaining > 0) {
        const dCand = Math.hypot(wp.x - t.x, wp.z - t.z);
        const dCur = Math.hypot(cur.x - t.x, cur.z - t.z);
        if (dCand < 8.5) score += 84;
        else if (dCand < dCur) score += 36;
        if (wp.hasCrowd) score -= 60;
      }
    }

    if (wp.hasCrowd && !crowdsClearedIds.includes(wp.id) && !crowdsScatteredIds.includes(wp.id)) {
      if (!hasActiveSound) score += hasActiveMist ? 12 : 44;
    }

    if (wp.hasWaterTrough && !usedWaterIds.includes(wp.id) && tigerStress >= 22) {
      score += 34;
    }

    if (wp.isDeadEndEntrance && !isNodeBarricaded(candId, tools)) {
      score += 18;
    }

    score += (wp.x - cur.x) * 0.45;
    if (wp.isSanctuary) score += 52;
    if (wp.isForestEntry) score += 40;
    if (wp.isWaitCurb) score += 34;

    score += Math.sin(elapsed * 0.37 + wp.x * 0.5 + wp.z * 0.7) * 2.4;

    if (score > bestScore) {
      bestScore = score;
      bestId = candId;
    }
  }

  return bestId;
}

function computeGuidance(
  tiger: TigerEntity,
  tools: PlacedTool[],
  activeTool: ToolType,
  crowdsClearedIds: string[],
  crowdsScatteredIds: string[]
): LiveGuidance {
  if (tiger.state === 'OFFICER_STANDOFF') {
    return {
      stepLabel: 'EMERGENCY INTERVENTION',
      text: 'Armed officer stepped in to protect the bystander! Mission aborted.',
      recommendedTool: 'none',
      showCrossButton: false,
    };
  }

  if (tiger.state === 'CHASING_PERSON') {
    return {
      stepLabel: '⚠ ATTACK IMMINENT — ACT NOW!',
      text: 'Raja is chasing a scattered person! Drop [3] SOUND LURE or [2] MIST immediately!',
      recommendedTool: 'sound',
      showCrossButton: false,
    };
  }

  if (tiger.state === 'WAITING_TO_CROSS') {
    return {
      stepLabel: 'ROAD CROSSING CHALLENGE',
      text: 'Win or draw Tic-Tac-Toe (🥩 vs 🍗) within 15 seconds to cross the road!',
      recommendedTool: 'none',
      showCrossButton: true,
    };
  }

  if (tiger.state === 'WAITING_AT_FOREST') {
    return {
      stepLabel: 'WILDLIFE RESERVE PUZZLE',
      text: 'Raja spotted the deer! Connect matching colors to guide the animals to safety!',
      recommendedTool: 'none',
      showCrossButton: false,
    };
  }

  if (tiger.state === 'CROSSING_ROAD') {
    return {
      stepLabel: 'CROSSING HIGHWAY...',
      text: 'Traffic halted — Raja is crossing into Maze 2!',
      recommendedTool: 'none',
      showCrossButton: false,
    };
  }

  if (tiger.state === 'DRINKING') {
    return {
      stepLabel: 'WATER REST SPOT',
      text: 'Raja is drinking cool water (-15% stress, +35 bonus pts)!',
      recommendedTool: 'none',
      showCrossButton: false,
    };
  }

  if (activeTool === 'barricade') {
    return {
      stepLabel: 'PLACE BARRICADE (-60 · 3 MAX)',
      text: 'Click a yellow BLOCK HERE (+40) ring to stop Raja from wasting time!',
      recommendedTool: 'barricade',
      showCrossButton: false,
    };
  }
  if (activeTool === 'mist') {
    return {
      stepLabel: 'PLACE MIST (-40 · 3 MAX)',
      text: 'Click any safe path fork to calm & guide Raja with cool mist.',
      recommendedTool: 'mist',
      showCrossButton: false,
    };
  }
  if (activeTool === 'sound') {
    return {
      stepLabel: 'PLACE SOUND (-50 · 3 MAX)',
      text: 'Click a safe lane away from people to distract Raja!',
      recommendedTool: 'sound',
      showCrossButton: false,
    };
  }

  const nextNode = MAZE_NODES[tiger.targetNodeId];
  if (nextNode?.hasCrowd && !crowdsClearedIds.includes(nextNode.id) && !crowdsScatteredIds.includes(nextNode.id)) {
    return {
      stepLabel: 'SHOUTING CROWD!',
      text: 'Shouting pulls Raja toward people! Place [3] Sound Lure away from them (+80 pts)!',
      recommendedTool: 'sound',
      showCrossButton: false,
    };
  }

  if (nextNode?.isDeadEndEntrance || nextNode?.deadEndGroup) {
    return {
      stepLabel: 'DEAD END AHEAD!',
      text: 'Block this dead end early with [1] Barricade (+40 bonus)!',
      recommendedTool: 'barricade',
      showCrossButton: false,
    };
  }

  if (!tiger.crossedRoad) {
    return {
      stepLabel: 'CHAPTER 1 · MAZE 1 (WEST)',
      text: 'Reach the Main Highway for the Tic-Tac-Toe crossing. Press [Z] to zoom out!',
      recommendedTool: tools.some((t) => t.type === 'barricade') ? 'sound' : 'barricade',
      showCrossButton: false,
    };
  }

  if (!tiger.clearedForest) {
    return {
      stepLabel: 'CHAPTER 2 · MAZE 2 (MIDDLE)',
      text: 'Guide Raja past crowds & dead ends to the Wildlife Forest Clearing!',
      recommendedTool: 'mist',
      showCrossButton: false,
    };
  }

  return {
    stepLabel: 'CHAPTER 3 · MAZE 3 (FINAL)',
    text: 'Deer rescued! Guide Raja past the final crowd straight to the Sanctuary Van!',
    recommendedTool: 'mist',
    showCrossButton: false,
  };
}

function makeMetrics(
  state: GameStore,
  isNewBestScore = false,
  isNewFastestTime = false
): MissionMetrics {
  const {
    elapsed,
    score,
    tiger,
    barricadesPlaced,
    earlyBarricades,
    mistPlaced,
    soundsPlaced,
    crowdsAvoided,
    crowdsScattered,
    peopleSaved,
    waterStopsUsed,
    wildlifeVanished,
    crossingAttempts,
    crossingCloseCalls,
    pointsSpent,
    pointsBonus,
    lossReason,
  } = state;

  const feedback: string[] = [];
  if (lossReason === 'person_attacked') {
    feedback.push('After the crowd scattered, Raja lunged toward a stranded bystander and an armed officer had to step in.');
    feedback.push('Next run: trigger Sound Lure [3] or Mist [2] right after scattering (or before Raja arrives!) to save them.');
  } else if (lossReason === 'crossing_failed') {
    feedback.push('Raja couldn’t cross the road — win or draw the 15s 🥩 vs 🍗 Tic-Tac-Toe to pass!');
  } else if (lossReason === 'wildlife_timeout') {
    feedback.push('The wildlife puzzle timer ran out before all animals were cleared to safety.');
  } else if (lossReason === 'time') {
    feedback.push('The 3:00 mission timer ran out before Raja reached the final Sanctuary Van.');
  } else if (lossReason === 'stress') {
    feedback.push('Stress reached 100%. Use Water Troughs and Sound Lure [3] to keep Raja calm.');
  } else {
    if (peopleSaved > 0) feedback.push(`Heroic save! You distracted Raja away from ${peopleSaved} chased bystander${peopleSaved > 1 ? 's' : ''}!`);
    if (earlyBarricades >= 2) feedback.push(`Sharp scouting — ${earlyBarricades} early dead-end barricades saved huge time!`);
    if (wildlifeVanished) feedback.push('Every deer, rabbit, and peacock was rescued safely before Raja entered the reserve!');
    if (isNewBestScore) feedback.push('🏆 NEW HIGH SCORE saved to your local leaderboard!');
    if (isNewFastestTime) feedback.push('⚡ NEW FASTEST TIME saved to your local leaderboard!');
  }

  let rating: MissionMetrics['rating'] = 'F';
  if (!lossReason) {
    if (score >= 1180 && tiger.stress <= 45) rating = 'S';
    else if (score >= 950) rating = 'A';
    else if (score >= 740) rating = 'B';
    else rating = 'C';
  }

  return {
    elapsedTime: Math.round(elapsed),
    finalScore: Math.round(score),
    finalStress: Math.round(tiger.stress),
    barricadesPlaced,
    earlyBarricades,
    mistPlaced,
    soundsPlaced,
    crowdsAvoided,
    crowdsScattered,
    peopleSaved,
    waterStopsUsed,
    wildlifeRescued: wildlifeVanished,
    crossingAttempts,
    crossingCloseCalls,
    pointsSpent,
    pointsBonus,
    isNewBestScore,
    isNewFastestTime,
    rating,
    feedback,
  };
}

export interface GameStore {
  screen: GameScreen;
  modal: 'none' | 'howto' | 'settings';
  paused: boolean;
  settings: GameSettings;
  overviewMode: boolean;
  leaderboard: LeaderboardEntry[];

  elapsed: number;
  timeRemaining: number;
  score: number;
  lossReason: LossReason;
  won: boolean;
  tiger: TigerEntity;
  chasedPerson: ChasedPerson | null;
  standoffTimer: number;
  officerPos: { x: number; z: number } | null;
  wildlifeVanished: boolean;
  traffic: TrafficCar[];
  roadStatus: RoadStatus;
  tools: PlacedTool[];
  activeTool: ToolType;
  hoveredGround: { x: number; z: number } | null;
  guidance: LiveGuidance;
  alerts: GameAlert[];
  crowdsClearedIds: string[];
  crowdsScatteredIds: string[];
  usedWaterIds: string[];
  screenFlash: 'none' | 'warn' | 'good';
  screenFlashTimer: number;

  barricadesPlaced: number;
  earlyBarricades: number;
  mistPlaced: number;
  soundsPlaced: number;
  crowdsAvoided: number;
  crowdsScattered: number;
  peopleSaved: number;
  waterStopsUsed: number;
  crossingAttempts: number;
  crossingCloseCalls: number;
  pointsSpent: number;
  pointsBonus: number;
  metrics: MissionMetrics | null;

  setScreen: (screen: GameScreen) => void;
  setModal: (modal: 'none' | 'howto' | 'settings') => void;
  updateSettings: (partial: Partial<GameSettings>) => void;
  updateAudioSettings: (partial: Partial<GameSettings['audio']>) => void;
  startIntro: () => void;
  startMission: () => void;
  restartMission: () => void;
  togglePause: () => void;
  toggleOverview: () => void;

  setActiveTool: (tool: ToolType) => void;
  placeToolAt: (x: number, z: number) => void;
  completeCrossingChallenge: (won: boolean) => void;
  completeForestPuzzle: (won: boolean) => void;
  setHoveredGround: (pos: { x: number; z: number } | null) => void;
  pushAlert: (text: string, type: GameAlert['type'], ttl?: number) => void;
  tick: (dt: number) => void;
}

let alertSeq = 1;
let toolSeq = 1;

const SETTINGS_STORAGE_KEY = 'tiger-rush-env-settings-v1';

function loadSavedEnvSettings(): Pick<GameSettings, 'tigerVariant' | 'timeOfDay' | 'season'> {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(SETTINGS_STORAGE_KEY) : null;
    if (!raw) return { tigerVariant: 'bengal', timeOfDay: 'night', season: 'summer' };
    const parsed = JSON.parse(raw);
    return {
      tigerVariant: parsed.tigerVariant === 'white' ? 'white' : 'bengal',
      timeOfDay: ['night', 'evening', 'day'].includes(parsed.timeOfDay) ? parsed.timeOfDay : 'night',
      season: ['summer', 'spring', 'autumn', 'rainy'].includes(parsed.season) ? parsed.season : 'summer',
    };
  } catch {
    return { tigerVariant: 'bengal', timeOfDay: 'night', season: 'summer' };
  }
}

const initialEnv = loadSavedEnvSettings();

export const useGameStore = create<GameStore>((set, get) => ({
  screen: 'home',
  modal: 'none',
  paused: false,
  overviewMode: false,
  leaderboard: typeof window !== 'undefined' ? loadLeaderboard() : [],
  settings: {
    audio: {
      muted: false,
      masterVolume: 0.72,
      ambientVolume: 0.55,
      sfxVolume: 0.82,
    },
    graphics: 'high',
    showTutorial: true,
    cameraFollow: true,
    ...initialEnv,
  },

  elapsed: 0,
  timeRemaining: MISSION_DURATION,
  score: START_SCORE,
  lossReason: null,
  won: false,
  tiger: makeInitialTiger(),
  chasedPerson: null,
  standoffTimer: 0,
  officerPos: null,
  wildlifeVanished: false,
  traffic: makeInitialTraffic(),
  roadStatus: { state: 'safe', nearestDist: 20, label: 'SAFE GAP · GO' },
  tools: [],
  activeTool: 'none',
  hoveredGround: null,
  guidance: {
    stepLabel: 'CHAPTER 1 · MAZE 1 (WEST)',
    text: 'Reach the Main Highway for the Tic-Tac-Toe crossing. Press [Z] to zoom out!',
    recommendedTool: 'barricade',
    showCrossButton: false,
  },
  alerts: [],
  crowdsClearedIds: [],
  crowdsScatteredIds: [],
  usedWaterIds: [],
  screenFlash: 'none',
  screenFlashTimer: 0,

  barricadesPlaced: 0,
  earlyBarricades: 0,
  mistPlaced: 0,
  soundsPlaced: 0,
  crowdsAvoided: 0,
  crowdsScattered: 0,
  peopleSaved: 0,
  waterStopsUsed: 0,
  crossingAttempts: 0,
  crossingCloseCalls: 0,
  pointsSpent: 0,
  pointsBonus: 0,
  metrics: null,

  setScreen: (screen) => set({ screen }),
  setModal: (modal) => {
    gameAudio.unlock();
    gameAudio.playClick();
    set({ modal });
  },

  updateSettings: (partial) =>
    set((s) => {
      const next = { ...s.settings, ...partial };
      try {
        window.localStorage.setItem(
          SETTINGS_STORAGE_KEY,
          JSON.stringify({
            tigerVariant: next.tigerVariant,
            timeOfDay: next.timeOfDay,
            season: next.season,
          })
        );
      } catch {
        // ignore storage errors
      }
      return { settings: next };
    }),

  updateAudioSettings: (partial) => {
    const nextAudio = { ...get().settings.audio, ...partial };
    gameAudio.updateSettings(nextAudio);
    set((s) => ({ settings: { ...s.settings, audio: nextAudio } }));
  },

  startIntro: () => {
    gameAudio.unlock();
    gameAudio.playPageTurn();
    set({ screen: 'intro_comic', modal: 'none', paused: false });
  },

  startMission: () => {
    gameAudio.unlock();
    gameAudio.playScan();
    set({
      screen: 'playing',
      modal: 'none',
      paused: false,
      overviewMode: false,
      elapsed: 0,
      timeRemaining: MISSION_DURATION,
      score: START_SCORE,
      lossReason: null,
      won: false,
      tiger: makeInitialTiger(),
      chasedPerson: null,
      standoffTimer: 0,
      officerPos: null,
      wildlifeVanished: false,
      traffic: makeInitialTraffic(),
      roadStatus: { state: 'safe', nearestDist: 20, label: 'SAFE GAP · GO' },
      tools: [],
      activeTool: 'none',
      hoveredGround: null,
      crowdsClearedIds: [],
      crowdsScatteredIds: [],
      usedWaterIds: [],
      screenFlash: 'none',
      screenFlashTimer: 0,
      alerts: [
        {
          id: `a-${alertSeq++}`,
          text: '3 MAZES · ROAD TIC-TAC-TOE · DEER RESCUE PUZZLE — Protect Raja & Every Person!',
          type: 'info',
          ttl: 4.5,
        },
      ],
      barricadesPlaced: 0,
      earlyBarricades: 0,
      mistPlaced: 0,
      soundsPlaced: 0,
      crowdsAvoided: 0,
      crowdsScattered: 0,
      peopleSaved: 0,
      waterStopsUsed: 0,
      crossingAttempts: 0,
      crossingCloseCalls: 0,
      pointsSpent: 0,
      pointsBonus: 0,
      metrics: null,
    });
  },

  restartMission: () => get().startMission(),

  togglePause: () => {
    if (get().screen !== 'playing') return;
    gameAudio.playClick();
    set((s) => ({ paused: !s.paused }));
  },

  toggleOverview: () => {
    gameAudio.playClick();
    set((s) => ({ overviewMode: !s.overviewMode }));
  },

  setActiveTool: (tool) => {
    const st = get();
    gameAudio.unlock();
    if (tool !== 'none') {
      const used =
        tool === 'barricade'
          ? st.barricadesPlaced
          : tool === 'mist'
          ? st.mistPlaced
          : st.soundsPlaced;
      if (used >= MAX_TOOL_USES) {
        gameAudio.playAlert();
        st.pushAlert(`No ${tool.toUpperCase()} charges left (${MAX_TOOL_USES}/${MAX_TOOL_USES} used)!`, 'warn', 2.4);
        return;
      }
    }
    gameAudio.playClick();
    set((s) => ({ activeTool: s.activeTool === tool ? 'none' : tool }));
  },

  setHoveredGround: (pos) => set({ hoveredGround: pos }),

  pushAlert: (text, type, ttl = 3.2) => {
    const id = `a-${alertSeq++}`;
    set((s) => ({ alerts: [...s.alerts.slice(-1), { id, text, type, ttl }] }));
  },

  placeToolAt: (x, z) => {
    const st = get();
    if (
      st.screen !== 'playing' ||
      st.paused ||
      st.activeTool === 'none' ||
      st.tiger.state === 'OFFICER_STANDOFF' ||
      st.tiger.state === 'WAITING_AT_FOREST'
    ) {
      return;
    }

    if (Math.abs(x) < 5.6) {
      gameAudio.playAlert();
      st.pushAlert('Place tools inside the maze — win/draw Tic-Tac-Toe at the road!', 'warn', 2.4);
      return;
    }

    const toolType = st.activeTool;
    const usedSoFar =
      toolType === 'barricade'
        ? st.barricadesPlaced
        : toolType === 'mist'
        ? st.mistPlaced
        : st.soundsPlaced;
    if (usedSoFar >= MAX_TOOL_USES) {
      gameAudio.playAlert();
      st.pushAlert(`All ${MAX_TOOL_USES} ${toolType.toUpperCase()} charges have been used!`, 'warn', 2.4);
      set({ activeTool: 'none' });
      return;
    }

    const rawCost = TOOL_COSTS[toolType];
    const actualCost = Math.min(st.score, rawCost);
    const nodeId = findNearestNodeId(x, z, 8.0);

    if (toolType === 'barricade') {
      if (!nodeId) {
        gameAudio.playAlert();
        st.pushAlert('Click closer to a maze path or dead-end branch!', 'warn', 2.2);
        return;
      }
      const node = MAZE_NODES[nodeId];
      if (node.isWaitCurb || node.isEastCurb || node.isSanctuary || node.isForestEntry || node.isForestExit) {
        gameAudio.playAlert();
        st.pushAlert('Don’t block crossings, the Forest Reserve, or the Sanctuary Van!', 'warn', 2.4);
        return;
      }
      if (isNodeBarricaded(nodeId, st.tools)) {
        st.pushAlert('Already barricaded there.', 'info', 2.0);
        return;
      }

      const isEarlyBonus = Boolean(node.isDeadEndEntrance) && st.tiger.currentNodeId !== nodeId;
      const bonus = isEarlyBonus ? 40 : 0;

      const placed: PlacedTool = {
        id: `t-${toolSeq++}`,
        type: 'barricade',
        x: node.x,
        z: node.z,
        nodeId,
        remaining: TOOL_DURATIONS.barricade,
        maxDuration: TOOL_DURATIONS.barricade,
        cost: actualCost,
        isEarlyBonus,
      };

      gameAudio.playShade();
      st.pushAlert(
        isEarlyBonus
          ? `EARLY BARRICADE! (-${actualCost} / +40 BONUS PTS)`
          : `Barricade deployed (-${actualCost} pts) — Raja turns back here.`,
        isEarlyBonus ? 'good' : 'info',
        3.0
      );

      const tiger = { ...st.tiger };
      if (tiger.targetNodeId === nodeId && Math.hypot(tiger.x - node.x, tiger.z - node.z) > 1.8) {
        tiger.targetNodeId = pickNextNode(
          tiger.currentNodeId,
          nodeId,
          [...st.tools, placed],
          st.elapsed,
          st.crowdsClearedIds,
          st.crowdsScatteredIds,
          st.usedWaterIds,
          tiger.stress
        );
        tiger.state = 'BLOCKED_TURN';
        tiger.pauseTimer = 0.6;
      }

      set({
        tools: [...st.tools, placed],
        tiger,
        score: Math.max(0, st.score - actualCost + bonus),
        pointsSpent: st.pointsSpent + actualCost,
        pointsBonus: st.pointsBonus + bonus,
        barricadesPlaced: st.barricadesPlaced + 1,
        earlyBarricades: st.earlyBarricades + (isEarlyBonus ? 1 : 0),
        activeTool: 'none',
        screenFlash: isEarlyBonus ? 'good' : 'none',
        screenFlashTimer: isEarlyBonus ? 0.35 : 0,
      });
      return;
    }

    // MIST or SOUND: Both can rescue a chased bystander in time!
    const targetPos = nodeId ? { x: MAZE_NODES[nodeId].x, z: MAZE_NODES[nodeId].z } : { x, z };
    const placed: PlacedTool = {
      id: `t-${toolSeq++}`,
      type: toolType,
      x: targetPos.x,
      z: targetPos.z,
      nodeId: nodeId ?? undefined,
      remaining: TOOL_DURATIONS[toolType],
      maxDuration: TOOL_DURATIONS[toolType],
      cost: actualCost,
    };

    if (toolType === 'mist') gameAudio.playMist();
    else gameAudio.playRelay('birds');

    const tiger = { ...st.tiger };
    const newTools = [...st.tools, placed];
    let bonus = 0;
    let peopleSaved = st.peopleSaved;
    let crowdsAvoided = st.crowdsAvoided;
    let chasedPerson = st.chasedPerson;
    const crowdsClearedIds = [...st.crowdsClearedIds];

    // CRITICAL SAVE: Distracting Raja BEFORE he reaches the chased scattered bystander!
    if (tiger.state === 'CHASING_PERSON' && chasedPerson) {
      bonus = 50;
      peopleSaved += 1;
      chasedPerson = null;
      tiger.agitatedTimer = 0;
      tiger.stress = Math.max(0, tiger.stress - 8);
      tiger.state = 'MOVING';
      tiger.pauseTimer = 0.6;
      tiger.alertIndicator = 'listen';
      tiger.targetNodeId = pickNextNode(
        tiger.currentNodeId,
        tiger.prevNodeId,
        newTools,
        st.elapsed,
        crowdsClearedIds,
        st.crowdsScatteredIds,
        st.usedWaterIds,
        tiger.stress
      );
      st.pushAlert(`BYSTANDER SAVED! Raja distracted just in time (-${actualCost} / +50 BONUS PTS)!`, 'good', 3.6);
    } else if (toolType === 'sound') {
      const curTarget = MAZE_NODES[tiger.targetNodeId];
      if (
        curTarget?.hasCrowd &&
        !crowdsClearedIds.includes(curTarget.id) &&
        !st.crowdsScatteredIds.includes(curTarget.id) &&
        nodeId !== curTarget.id
      ) {
        bonus = 80;
        crowdsAvoided += 1;
        crowdsClearedIds.push(curTarget.id);
        tiger.stress = Math.max(0, tiger.stress - 6);
        tiger.targetNodeId = pickNextNode(
          tiger.currentNodeId,
          curTarget.id,
          newTools,
          st.elapsed,
          crowdsClearedIds,
          st.crowdsScatteredIds,
          st.usedWaterIds,
          tiger.stress
        );
        tiger.alertIndicator = 'listen';
        st.pushAlert(`CROWD DIVERTED! Shouting overridden (-${actualCost} / +80 BONUS PTS)`, 'good', 3.4);
      } else {
        if (tiger.state !== 'WAITING_TO_CROSS' && tiger.state !== 'CROSSING_ROAD') {
          tiger.targetNodeId = pickNextNode(
            tiger.currentNodeId,
            tiger.prevNodeId,
            newTools,
            st.elapsed,
            crowdsClearedIds,
            st.crowdsScatteredIds,
            st.usedWaterIds,
            tiger.stress
          );
          tiger.alertIndicator = 'listen';
        }
        st.pushAlert(`Bird Sound Lure active (-${actualCost} pts)!`, 'good', 2.4);
      }
    } else {
      if (tiger.state !== 'WAITING_TO_CROSS' && tiger.state !== 'CROSSING_ROAD') {
        const nextId = pickNextNode(
          tiger.currentNodeId,
          tiger.prevNodeId,
          newTools,
          st.elapsed,
          crowdsClearedIds,
          st.crowdsScatteredIds,
          st.usedWaterIds,
          tiger.stress
        );
        if (nextId !== tiger.currentNodeId) tiger.targetNodeId = nextId;
      }
      st.pushAlert(`Mist Guide active (-${actualCost} pts)!`, 'info', 2.4);
    }

    set({
      tools: newTools,
      tiger,
      chasedPerson,
      crowdsClearedIds,
      crowdsAvoided,
      peopleSaved,
      score: Math.max(0, st.score - actualCost + bonus),
      pointsSpent: st.pointsSpent + actualCost,
      pointsBonus: st.pointsBonus + bonus,
      mistPlaced: st.mistPlaced + (toolType === 'mist' ? 1 : 0),
      soundsPlaced: st.soundsPlaced + (toolType === 'sound' ? 1 : 0),
      activeTool: 'none',
      screenFlash: bonus > 0 ? 'good' : 'none',
      screenFlashTimer: bonus > 0 ? 0.35 : 0,
    });
  },

  completeCrossingChallenge: (won) => {
    const st = get();
    if (st.screen !== 'playing' || st.won || st.lossReason) return;
    gameAudio.unlock();
    if (won) {
      gameAudio.playScan();
      st.pushAlert('PASSED! Traffic halted — Raja is crossing into Maze 2!', 'good', 2.8);
      set((s) => ({
        tiger: {
          ...s.tiger,
          state: 'CROSSING_ROAD',
          targetNodeId: 'e_curb',
          targetYaw: 0,
          yaw: 0,
          alertIndicator: 'listen',
        },
        crossingAttempts: s.crossingAttempts + 1,
        screenFlash: 'good',
        screenFlashTimer: 0.45,
      }));
    } else {
      gameAudio.playFailure();
      const failState = {
        ...st,
        lossReason: 'crossing_failed' as const,
        crossingCloseCalls: st.crossingCloseCalls + 1,
      };
      set({
        lossReason: 'crossing_failed',
        crossingAttempts: st.crossingAttempts + 1,
        crossingCloseCalls: st.crossingCloseCalls + 1,
        metrics: makeMetrics(failState),
        screen: 'lose_comic',
      });
    }
  },

  completeForestPuzzle: (won) => {
    const st = get();
    if (st.screen !== 'playing' || st.won || st.lossReason) return;
    gameAudio.unlock();
    if (won) {
      gameAudio.playVictory();
      st.pushAlert('WILDLIFE RESCUED! Deer & animals moved safely away (+150 PTS)!', 'good', 3.6);
      set((s) => ({
        wildlifeVanished: true,
        score: s.score + 150,
        pointsBonus: s.pointsBonus + 150,
        tiger: {
          ...s.tiger,
          x: MAZE_NODES.f_forest_exit.x,
          z: MAZE_NODES.f_forest_exit.z,
          clearedForest: true,
          currentNodeId: 'f_forest_exit',
          prevNodeId: 'e_forest_entry',
          targetNodeId: 'm3_fork1',
          state: 'MOVING',
          pauseTimer: 0.8,
          stress: Math.max(0, s.tiger.stress - 10),
          alertIndicator: 'calm',
        },
        screenFlash: 'good',
        screenFlashTimer: 0.5,
      }));
    } else {
      gameAudio.playFailure();
      const failState = {
        ...st,
        lossReason: 'wildlife_timeout' as const,
      };
      set({
        lossReason: 'wildlife_timeout',
        metrics: makeMetrics(failState),
        screen: 'lose_comic',
      });
    }
  },

  tick: (rawDt) => {
    const st = get();
    if (st.screen !== 'playing' || st.paused || st.won || st.lossReason) return;

    const dt = Math.min(rawDt, 0.06);
    const tiger: TigerEntity = { ...st.tiger };

    // Handle dramatic Armed Officer Standoff sequence before ending game!
    if (tiger.state === 'OFFICER_STANDOFF') {
      const nextTimer = st.standoffTimer - dt;
      if (nextTimer <= 0) {
        const failState = {
          ...st,
          lossReason: 'person_attacked' as const,
        };
        set({
          lossReason: 'person_attacked',
          metrics: makeMetrics(failState),
          screen: 'lose_comic',
        });
      } else {
        set({ standoffTimer: nextTimer });
      }
      return;
    }

    // Pause world timer & danger while player plays the two mini-game puzzles!
    const inMiniGame = tiger.state === 'WAITING_TO_CROSS' || tiger.state === 'WAITING_AT_FOREST';
    const elapsed = inMiniGame ? st.elapsed : st.elapsed + dt;
    const timeRemaining = Math.max(0, MISSION_DURATION - elapsed);

    let score = st.score;
    let pointsBonus = st.pointsBonus;
    let crowdsScattered = st.crowdsScattered;
    let waterStopsUsed = st.waterStopsUsed;
    let chasedPerson = st.chasedPerson;
    const crowdsScatteredIds = [...st.crowdsScatteredIds];
    const usedWaterIds = [...st.usedWaterIds];
    let screenFlash = st.screenFlash;
    let screenFlashTimer = Math.max(0, st.screenFlashTimer - dt);
    if (screenFlashTimer <= 0) screenFlash = 'none';

    const alerts =
      st.alerts.length === 0
        ? st.alerts
        : st.alerts.map((a) => ({ ...a, ttl: a.ttl - dt })).filter((a) => a.ttl > 0);
    const tools =
      inMiniGame || st.tools.every((t) => t.type === 'barricade')
        ? st.tools
        : st.tools
            .map((t) => (t.type === 'barricade' ? t : { ...t, remaining: t.remaining - dt }))
            .filter((t) => t.type === 'barricade' || t.remaining > 0);

    // Highway traffic keeps flowing visually!
    const traffic = st.traffic.map((car) => {
      const nc = { ...car };
      const nearCrossing =
        tiger.state === 'CROSSING_ROAD' && Math.abs(nc.z) < 9.5 && Math.sign(-nc.dir * nc.z) >= 0;
      nc.braking = nearCrossing;
      nc.speed = nearCrossing ? Math.max(0.8, nc.speed - dt * 20) : nc.baseSpeed;
      nc.z += nc.dir * nc.speed * dt;
      if (nc.z > 36) {
        nc.z = -36 - Math.random() * 14;
        nc.baseSpeed = 8.4 + Math.random() * 4.4;
      } else if (nc.z < -36) {
        nc.z = 36 + Math.random() * 14;
        nc.baseSpeed = 8.4 + Math.random() * 4.4;
      }
      return nc;
    });
    const roadStatus = computeRoadStatus(traffic);

    if (inMiniGame) {
      set({ traffic, roadStatus, alerts });
      return;
    }

    // CHASING A SCATTERED PERSON! Player MUST distract with [3] Sound or [2] Mist before Raja arrives!
    if (tiger.state === 'CHASING_PERSON' && chasedPerson) {
      const dx = chasedPerson.x - tiger.x;
      const dz = chasedPerson.z - tiger.z;
      const dist = Math.hypot(dx, dz);
      tiger.targetYaw = Math.atan2(dz, dx);
      tiger.yaw = tiger.targetYaw;
      const chaseSpeed = 1.05; // ~6.5–8s clear window for the player to react!
      if (dist > 0.01) {
        const step = Math.min(dist, chaseSpeed * dt);
        tiger.x += (dx / dist) * step;
        tiger.z += (dz / dist) * step;
        tiger.walkPhase += step * 3.8;
      }
      tiger.stress = Math.min(99, tiger.stress + 2.5 * dt);
      tiger.alertIndicator = 'warn';

      if (dist < 1.35) {
        // Person cornered -> OFFICER ENTERS TO STANDOFF (demonstration before game over!)
        gameAudio.playFailure();
        const officerPos = {
          x: chasedPerson.x + 1.8,
          z: chasedPerson.z + 1.6,
        };
        tiger.state = 'OFFICER_STANDOFF';
        tiger.speed = 0;
        screenFlash = 'warn';
        screenFlashTimer = 2.6;
        alerts.push({
          id: `a-${alertSeq++}`,
          text: '🚨 OFFICER INTERVENED! Ready to fire to protect the bystander — Mission Ended!',
          type: 'danger',
          ttl: 3.0,
        });
        set({
          tiger,
          officerPos,
          standoffTimer: 2.7,
          screenFlash,
          screenFlashTimer,
          alerts,
          traffic,
          roadStatus,
        });
        return;
      }

      set({
        elapsed,
        timeRemaining,
        tiger,
        traffic,
        roadStatus,
        tools,
        alerts,
        screenFlash,
        screenFlashTimer,
        guidance: computeGuidance(tiger, tools, st.activeTool, st.crowdsClearedIds, crowdsScatteredIds),
      });
      return;
    }

    // Detect proximity to shouting crowd -> SCATTER + STRANDED PERSON CHASE!
    if (tiger.state !== 'CROSSING_ROAD') {
      for (const node of Object.values(MAZE_NODES)) {
        if (!node.hasCrowd) continue;
        if (crowdsScatteredIds.includes(node.id) || st.crowdsClearedIds.includes(node.id)) continue;
        const d = Math.hypot(tiger.x - node.x, tiger.z - node.z);
        if (d < 6.0) {
          crowdsScatteredIds.push(node.id);
          crowdsScattered += 1;
          tiger.stress = Math.min(98, tiger.stress + 18);
          tiger.agitatedTimer = 10.0;
          score = Math.max(0, score - 90);
          tiger.state = 'CHASING_PERSON';
          tiger.alertIndicator = 'warn';
          chasedPerson = {
            nodeId: node.id,
            x: node.x + (node.z < 0 ? 5.2 : -5.2),
            z: node.z + (node.z < 0 ? -4.8 : 4.8),
            label: node.crowdLabel ?? 'BYSTANDER',
          };
          screenFlash = 'warn';
          screenFlashTimer = 0.6;
          gameAudio.playAlert();
          alerts.push({
            id: `a-${alertSeq++}`,
            text: `⚠ ${node.crowdLabel} SCATTERED! Raja locked onto one person — USE [3] SOUND or [2] MIST NOW (-90 pts)!`,
            type: 'danger',
            ttl: 4.5,
          });
          set({
            elapsed,
            timeRemaining,
            score,
            tiger,
            chasedPerson,
            crowdsScatteredIds,
            crowdsScattered,
            alerts,
            traffic,
            roadStatus,
            screenFlash,
            screenFlashTimer,
          });
          return;
        }
      }
    }

    if (tiger.state === 'CROSSING_ROAD') {
      const crossSpeed = 7.6;
      tiger.x += crossSpeed * dt;
      tiger.z += (0 - tiger.z) * Math.min(1, dt * 6);
      tiger.yaw = 0;
      tiger.walkPhase += crossSpeed * dt * 3.2;

      if (tiger.x >= MAZE_NODES.e_curb.x) {
        tiger.x = MAZE_NODES.e_curb.x;
        tiger.z = MAZE_NODES.e_curb.z;
        tiger.crossedRoad = true;
        tiger.currentNodeId = 'e_curb';
        tiger.prevNodeId = 'w_curb';
        tiger.targetNodeId = 'e_fork1';
        tiger.state = 'MOVING';
        tiger.stress = Math.max(0, tiger.stress - 8);
        tiger.pauseTimer = 1.0;
        score += 120;
        pointsBonus += 120;
        screenFlash = 'good';
        screenFlashTimer = 0.45;
        gameAudio.playScan();
        alerts.push({
          id: `a-${alertSeq++}`,
          text: 'SAFE CROSSING! +120 PTS — Now reach the Deer Reserve Clearing!',
          type: 'good',
          ttl: 3.6,
        });
      }
    } else if (tiger.pauseTimer > 0) {
      tiger.pauseTimer = Math.max(0, tiger.pauseTimer - dt);
      tiger.speed = 0;
      const wp = MAZE_NODES[tiger.targetNodeId];
      if (wp && tiger.state !== 'DRINKING') {
        tiger.targetYaw = Math.atan2(wp.z - tiger.z, wp.x - tiger.x);
        const diff = angleDiff(tiger.yaw, tiger.targetYaw);
        tiger.yaw += Math.sign(diff) * Math.min(Math.abs(diff), dt * 3.0);
      }
      if (tiger.pauseTimer <= 0 && tiger.state === 'DRINKING') {
        tiger.state = 'MOVING';
        tiger.alertIndicator = 'calm';
      }
    } else {
      const wp = MAZE_NODES[tiger.targetNodeId];
      if (wp) {
        if (isNodeBarricaded(wp.id, tools)) {
          tiger.targetNodeId = pickNextNode(
            tiger.currentNodeId,
            wp.id,
            tools,
            elapsed,
            st.crowdsClearedIds,
            crowdsScatteredIds,
            usedWaterIds,
            tiger.stress
          );
          tiger.state = 'BLOCKED_TURN';
          tiger.pauseTimer = 0.65;
          alerts.push({
            id: `a-${alertSeq++}`,
            text: 'Barricade spotted — Raja turned back!',
            type: 'good',
            ttl: 2.0,
          });
        } else {
          const dx = wp.x - tiger.x;
          const dz = wp.z - tiger.z;
          const dist = Math.hypot(dx, dz);
          tiger.targetYaw = Math.atan2(dz, dx);
          const diff = angleDiff(tiger.yaw, tiger.targetYaw);

          if (Math.abs(diff) > 0.38) {
            tiger.state = 'TURNING';
            tiger.speed = 0.72;
            tiger.yaw += Math.sign(diff) * Math.min(Math.abs(diff), dt * 3.5);
          } else {
            tiger.yaw += Math.sign(diff) * Math.min(Math.abs(diff), dt * 4.2);
            const hasMist = tools.some((t) => t.type === 'mist' && Math.hypot(t.x - wp.x, t.z - wp.z) < 7);
            tiger.speed = hasMist ? 3.5 : 2.8;
            tiger.state = wp.isSanctuary ? 'APPROACHING_VAN' : tiger.stress > 70 ? 'STRESSED' : 'MOVING';
          }

          if (dist > 0.01) {
            const step = Math.min(dist, tiger.speed * dt);
            tiger.x += (dx / dist) * step;
            tiger.z += (dz / dist) * step;
            tiger.walkPhase += step * 2.8;
          }

          if (dist < 0.75) {
            const prevId = tiger.currentNodeId;
            tiger.prevNodeId = prevId;
            tiger.currentNodeId = wp.id;

            // 1. VICTORY AT SANCTUARY VAN!
            if (wp.isSanctuary) {
              tiger.state = 'SAFE';
              tiger.progress = 100;
              tiger.alertIndicator = 'safe';
              const finalScore = Math.round(score);
              const finalTime = Math.round(elapsed);
              const rating: LeaderboardEntry['rating'] =
                finalScore >= 1180 && tiger.stress <= 45
                  ? 'S'
                  : finalScore >= 950
                  ? 'A'
                  : finalScore >= 740
                  ? 'B'
                  : 'C';
              const saved = saveWinningRun({ score: finalScore, elapsedTime: finalTime, rating });
              const winState = {
                ...st,
                elapsed,
                timeRemaining,
                score,
                pointsBonus,
                tiger,
                crowdsScattered,
                waterStopsUsed,
                won: true,
              };
              gameAudio.playVictory();
              set({
                elapsed,
                timeRemaining,
                score,
                pointsBonus,
                tiger,
                traffic,
                roadStatus,
                tools,
                crowdsScatteredIds,
                crowdsScattered,
                usedWaterIds,
                waterStopsUsed,
                leaderboard: saved.board,
                won: true,
                metrics: makeMetrics(winState, saved.isNewBestScore, saved.isNewFastestTime),
                screen: 'win_comic',
              });
              return;
            }

            // 2. HIGHWAY CROSSING -> TIC-TAC-TOE
            if (wp.isWaitCurb && !tiger.crossedRoad) {
              tiger.state = 'WAITING_TO_CROSS';
              tiger.yaw = 0;
              tiger.alertIndicator = 'wait';
              gameAudio.playScan();
            } else if (wp.isForestEntry && !tiger.clearedForest) {
              // 3. DEER & WILDLIFE RESERVE -> CONNECT-THE-DOTS PUZZLE
              tiger.state = 'WAITING_AT_FOREST';
              tiger.yaw = 0;
              tiger.alertIndicator = 'hungry';
              gameAudio.playAlert();
              alerts.push({
                id: `a-${alertSeq++}`,
                text: 'HUNGRY RAJA SPOTTED THE DEER! Solve the Color Connect Puzzle to rescue them!',
                type: 'warn',
                ttl: 4.0,
              });
            } else if (wp.hasWaterTrough && !usedWaterIds.includes(wp.id) && tiger.stress > 10) {
              usedWaterIds.push(wp.id);
              waterStopsUsed += 1;
              const drop = Math.min(15, Math.max(0, tiger.stress - 8));
              tiger.stress = Math.max(8, tiger.stress - 15);
              score += 35;
              pointsBonus += 35;
              tiger.state = 'DRINKING';
              tiger.pauseTimer = 1.8;
              tiger.alertIndicator = 'drink';
              screenFlash = 'good';
              screenFlashTimer = 0.35;
              gameAudio.playMist();
              alerts.push({
                id: `a-${alertSeq++}`,
                text: `WATER TROUGH REST! Stress -${Math.round(drop)}% (+35 PTS)`,
                type: 'good',
                ttl: 3.2,
              });
              tiger.targetNodeId = pickNextNode(
                wp.id,
                prevId,
                tools,
                elapsed,
                st.crowdsClearedIds,
                crowdsScatteredIds,
                usedWaterIds,
                tiger.stress
              );
            } else {
              tiger.targetNodeId = pickNextNode(
                wp.id,
                prevId,
                tools,
                elapsed,
                st.crowdsClearedIds,
                crowdsScatteredIds,
                usedWaterIds,
                tiger.stress
              );
              tiger.pauseTimer = wp.isDeadEndTip ? 0.85 : 0.9;
            }
          }
        }
      }
    }

    tiger.progress = computeProgress(tiger.x);
    const guidance = computeGuidance(
      tiger,
      tools,
      st.activeTool,
      st.crowdsClearedIds,
      crowdsScatteredIds
    );

    if (tiger.stress >= 100) {
      const failState = {
        ...st,
        elapsed,
        timeRemaining,
        score,
        tiger,
        crowdsScattered,
        waterStopsUsed,
        lossReason: 'stress' as const,
      };
      gameAudio.playFailure();
      set({
        elapsed,
        timeRemaining,
        score,
        tiger,
        traffic,
        roadStatus,
        lossReason: 'stress',
        metrics: makeMetrics(failState),
        screen: 'lose_comic',
      });
      return;
    }

    if (timeRemaining <= 0) {
      const failState = {
        ...st,
        elapsed,
        timeRemaining: 0,
        score,
        tiger,
        crowdsScattered,
        waterStopsUsed,
        lossReason: 'time' as const,
      };
      gameAudio.playFailure();
      set({
        elapsed,
        timeRemaining: 0,
        score,
        tiger,
        traffic,
        roadStatus,
        lossReason: 'time',
        metrics: makeMetrics(failState),
        screen: 'lose_comic',
      });
      return;
    }

    gameAudio.setTrafficIntensity(roadStatus.state === 'danger' ? 1.0 : 0.4);

    set({
      elapsed,
      timeRemaining,
      score,
      pointsBonus,
      tiger,
      traffic,
      roadStatus,
      tools,
      guidance,
      alerts,
      crowdsScatteredIds,
      crowdsScattered,
      usedWaterIds,
      waterStopsUsed,
      screenFlash,
      screenFlashTimer,
    });
  },
}));

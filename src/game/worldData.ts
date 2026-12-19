import type { ComicPageData, MazeNode, TrafficCar } from './types';

export const MISSION_DURATION = 180; // 3:00 exact maximum mission time

export const START_SCORE = 1200;

export const TOOL_COSTS = {
  barricade: 60,
  mist: 40,
  sound: 50,
} as const;

export const MAX_TOOL_USES = 3;

export const TOOL_DURATIONS = {
  barricade: 999,
  mist: 24,
  sound: 16,
} as const;

export const HIGHWAY_CENTER_X = 0;
export const HIGHWAY_WIDTH = 10.4;

// FULL JOURNEY:
// West Maze (-52..-7.2) -> Highway Tic-Tac-Toe (0) -> East Maze (7.2..44)
// -> Wildlife Forest Clearing Connect-the-Dots (50..60) -> Final Maze 3 (64..92) -> Sanctuary Van (94)
export const MAZE_NODES: Record<string, MazeNode> = {
  // === MAZE 1: WEST FOREST BUFFER ===
  w_start: { id: 'w_start', x: -52, z: 0, side: 'west', neighbors: ['w_fork1'], isMainPath: true },
  w_fork1: { id: 'w_fork1', x: -41, z: 0, side: 'west', neighbors: ['w_deA_1', 'w_mid1', 'w_south1'], isMainPath: true },
  w_deA_1: { id: 'w_deA_1', x: -41, z: -11, side: 'west', neighbors: ['w_fork1', 'w_deA_2'], isDeadEndEntrance: true, deadEndGroup: 'A' },
  w_deA_2: { id: 'w_deA_2', x: -41, z: -22, side: 'west', neighbors: ['w_deA_1'], isDeadEndTip: true, deadEndGroup: 'A' },
  w_south1: { id: 'w_south1', x: -36, z: 11, side: 'west', neighbors: ['w_fork1', 'w_water1', 'w_deB_1'] },
  w_deB_1: { id: 'w_deB_1', x: -27, z: 17, side: 'west', neighbors: ['w_south1', 'w_deB_2'], isDeadEndEntrance: true, deadEndGroup: 'B' },
  w_deB_2: { id: 'w_deB_2', x: -17, z: 21, side: 'west', neighbors: ['w_deB_1', 'w_deB_3'], deadEndGroup: 'B' },
  w_deB_3: { id: 'w_deB_3', x: -15, z: 28, side: 'west', neighbors: ['w_deB_2'], isDeadEndTip: true, deadEndGroup: 'B' },
  w_water1: { id: 'w_water1', x: -26, z: 5, side: 'west', neighbors: ['w_south1', 'w_mid2', 'w_mid1'], hasWaterTrough: true, isMainPath: true },
  w_mid1: { id: 'w_mid1', x: -31, z: -1, side: 'west', neighbors: ['w_fork1', 'w_north1', 'w_water1', 'w_mid2'], isMainPath: true },
  w_north1: { id: 'w_north1', x: -29, z: -11, side: 'west', neighbors: ['w_mid1', 'w_crowd1'] },
  w_crowd1: { id: 'w_crowd1', x: -20, z: -11, side: 'west', neighbors: ['w_north1', 'w_deC_1', 'w_mid2', 'w_curb'], hasCrowd: true, crowdLabel: 'ONLOOKERS' },
  w_deC_1: { id: 'w_deC_1', x: -12, z: -18, side: 'west', neighbors: ['w_crowd1', 'w_deC_2'], isDeadEndEntrance: true, deadEndGroup: 'C' },
  w_deC_2: { id: 'w_deC_2', x: -12, z: -26, side: 'west', neighbors: ['w_deC_1'], isDeadEndTip: true, deadEndGroup: 'C' },
  w_mid2: { id: 'w_mid2', x: -20, z: 1, side: 'west', neighbors: ['w_mid1', 'w_water1', 'w_crowd1', 'w_crowd2', 'w_safe_west'], isMainPath: true },
  w_crowd2: { id: 'w_crowd2', x: -13, z: 9, side: 'west', neighbors: ['w_mid2', 'w_safe_west'], hasCrowd: true, crowdLabel: 'SHOPPERS' },
  w_safe_west: { id: 'w_safe_west', x: -12.5, z: 0, side: 'west', neighbors: ['w_mid2', 'w_crowd2', 'w_curb'], isMainPath: true },
  w_curb: { id: 'w_curb', x: -7.2, z: 0, side: 'road', neighbors: ['w_safe_west', 'w_crowd1'], isWaitCurb: true, isMainPath: true },

  // === MAZE 2: MIDDLE RESIDENTIAL CORRIDOR ===
  e_curb: { id: 'e_curb', x: 7.2, z: 0, side: 'road', neighbors: ['e_fork1'], isEastCurb: true, isMainPath: true },
  e_fork1: { id: 'e_fork1', x: 16, z: 0, side: 'east', neighbors: ['e_curb', 'e_deD_1', 'e_mid', 'e_north_e'], isMainPath: true },
  e_deD_1: { id: 'e_deD_1', x: 16, z: 12, side: 'east', neighbors: ['e_fork1', 'e_deD_2'], isDeadEndEntrance: true, deadEndGroup: 'D' },
  e_deD_2: { id: 'e_deD_2', x: 24, z: 19, side: 'east', neighbors: ['e_deD_1'], isDeadEndTip: true, deadEndGroup: 'D' },
  e_north_e: { id: 'e_north_e', x: 17, z: -11, side: 'east', neighbors: ['e_fork1', 'e_crowd3'] },
  e_crowd3: { id: 'e_crowd3', x: 26, z: -11, side: 'east', neighbors: ['e_north_e', 'e_deE_1', 'e_mid'], hasCrowd: true, crowdLabel: 'MARKET CROWD' },
  e_deE_1: { id: 'e_deE_1', x: 33, z: -18, side: 'east', neighbors: ['e_crowd3', 'e_deE_2'], isDeadEndEntrance: true, deadEndGroup: 'E' },
  e_deE_2: { id: 'e_deE_2', x: 35, z: -25, side: 'east', neighbors: ['e_deE_1'], isDeadEndTip: true, deadEndGroup: 'E' },
  e_mid: { id: 'e_mid', x: 27, z: 1, side: 'east', neighbors: ['e_fork1', 'e_crowd3', 'e_water2', 'e_forest_entry'], isMainPath: true },
  e_water2: { id: 'e_water2', x: 34, z: 9, side: 'east', neighbors: ['e_mid', 'e_forest_entry'], hasWaterTrough: true, isMainPath: true },

  // === WILDLIFE FOREST CLEARING (Connect-the-Dots Puzzle to rescue Deer & Animals!) ===
  e_forest_entry: { id: 'e_forest_entry', x: 43, z: 0, side: 'forest', neighbors: ['e_mid', 'e_water2'], isForestEntry: true, isMainPath: true },
  f_forest_exit: { id: 'f_forest_exit', x: 58, z: 0, side: 'forest', neighbors: ['m3_fork1'], isForestExit: true, isMainPath: true },

  // === MAZE 3: FINAL SANCTUARY APPROACH ===
  m3_fork1: { id: 'm3_fork1', x: 67, z: 0, side: 'final', neighbors: ['f_forest_exit', 'm3_deF_1', 'm3_crowd4', 'm3_mid'], isMainPath: true },
  m3_deF_1: { id: 'm3_deF_1', x: 67, z: 12, side: 'final', neighbors: ['m3_fork1', 'm3_deF_2'], isDeadEndEntrance: true, deadEndGroup: 'F' },
  m3_deF_2: { id: 'm3_deF_2', x: 75, z: 19, side: 'final', neighbors: ['m3_deF_1'], isDeadEndTip: true, deadEndGroup: 'F' },
  m3_crowd4: { id: 'm3_crowd4', x: 72, z: -11, side: 'final', neighbors: ['m3_fork1', 'm3_deG_1', 'm3_safe'], hasCrowd: true, crowdLabel: 'CAMPERS' },
  m3_deG_1: { id: 'm3_deG_1', x: 81, z: -18, side: 'final', neighbors: ['m3_crowd4', 'm3_deG_2'], isDeadEndEntrance: true, deadEndGroup: 'G' },
  m3_deG_2: { id: 'm3_deG_2', x: 84, z: -25, side: 'final', neighbors: ['m3_deG_1'], isDeadEndTip: true, deadEndGroup: 'G' },
  m3_mid: { id: 'm3_mid', x: 76, z: 1, side: 'final', neighbors: ['m3_fork1', 'm3_safe'], isMainPath: true },
  m3_safe: { id: 'm3_safe', x: 85, z: 0, side: 'final', neighbors: ['m3_mid', 'm3_crowd4', 's_van'], isMainPath: true },
  s_van: { id: 's_van', x: 94, z: 0, side: 'sanctuary', neighbors: [], isSanctuary: true, isMainPath: true },
};

export const MAZE_SEGMENTS: Array<[string, string]> = (() => {
  const seen = new Set<string>();
  const segs: Array<[string, string]> = [];
  Object.values(MAZE_NODES).forEach((node) => {
    node.neighbors.forEach((nId) => {
      const key = [node.id, nId].sort().join('|');
      if (!seen.has(key) && MAZE_NODES[nId]) {
        seen.add(key);
        segs.push([node.id, nId]);
      }
    });
  });
  return segs;
})();

export const INITIAL_TRAFFIC: TrafficCar[] = [
  { id: 'c1', laneX: -2.4, dir: 1, z: -26, baseSpeed: 10.5, speed: 10.5, color: '#cbd5e1', kind: 'sedan', length: 3.3, braking: false },
  { id: 'c2', laneX: -2.4, dir: 1, z: -4, baseSpeed: 9.2, speed: 9.2, color: '#f59e0b', kind: 'suv', length: 3.8, braking: false },
  { id: 'c3', laneX: -2.4, dir: 1, z: 20, baseSpeed: 11.2, speed: 11.2, color: '#38bdf8', kind: 'sedan', length: 3.3, braking: false },
  { id: 'c4', laneX: 2.4, dir: -1, z: 26, baseSpeed: 9.8, speed: 9.8, color: '#e2e8f0', kind: 'truck', length: 4.5, braking: false },
  { id: 'c5', laneX: 2.4, dir: -1, z: 5, baseSpeed: 11.0, speed: 11.0, color: '#f87171', kind: 'sedan', length: 3.3, braking: false },
  { id: 'c6', laneX: 2.4, dir: -1, z: -18, baseSpeed: 9.4, speed: 9.4, color: '#94a3b8', kind: 'suv', length: 3.8, braking: false },
];

export const FOREST_TREES: Array<{ x: number; z: number; scale: number; type: 'banyan' | 'palm' | 'bush' }> = [
  { x: -55, z: -12, scale: 1.3, type: 'banyan' },
  { x: -55, z: 12, scale: 1.25, type: 'banyan' },
  { x: -49, z: -16, scale: 1.15, type: 'palm' },
  { x: -48, z: 16, scale: 1.1, type: 'banyan' },
  { x: -34, z: -24, scale: 1.2, type: 'banyan' },
  { x: -24, z: -23, scale: 1.1, type: 'palm' },
  { x: -42, z: 22, scale: 1.2, type: 'banyan' },
  { x: -32, z: 26, scale: 1.05, type: 'palm' },
  { x: -8, z: -20, scale: 0.95, type: 'banyan' },
  { x: 10, z: -22, scale: 1.15, type: 'palm' },
  { x: 22, z: -24, scale: 1.25, type: 'banyan' },
  { x: 10, z: 20, scale: 1.1, type: 'banyan' },
  { x: 32, z: 22, scale: 1.1, type: 'banyan' },
  // Dense Wildlife Clearing framing trees
  { x: 46, z: -9, scale: 1.35, type: 'banyan' },
  { x: 52, z: -11, scale: 1.2, type: 'palm' },
  { x: 56, z: -9, scale: 1.3, type: 'banyan' },
  { x: 46, z: 9, scale: 1.3, type: 'banyan' },
  { x: 52, z: 12, scale: 1.25, type: 'palm' },
  { x: 57, z: 10, scale: 1.2, type: 'banyan' },
  // Maze 3 & Sanctuary framing
  { x: 65, z: -22, scale: 1.2, type: 'banyan' },
  { x: 76, z: 24, scale: 1.1, type: 'palm' },
  { x: 92, z: -16, scale: 1.3, type: 'banyan' },
  { x: 94, z: 14, scale: 1.2, type: 'palm' },
];

export const ROCKS: Array<{ x: number; z: number; scale: number; rot: number }> = [
  { x: -47, z: 6, scale: 1.1, rot: 0.4 },
  { x: -36, z: -19, scale: 0.95, rot: 1.2 },
  { x: -20, z: -18, scale: 0.8, rot: 2.0 },
  { x: -22, z: 24, scale: 0.9, rot: 0.7 },
  { x: 11, z: -8, scale: 0.85, rot: 1.6 },
  { x: 29, z: -22, scale: 1.0, rot: 2.5 },
  { x: 62, z: -10, scale: 0.95, rot: 1.1 },
  { x: 86, z: 14, scale: 0.9, rot: 0.6 },
];

// Keep exact beloved comic scripts untouched!
export const INTRO_COMIC_PAGES: ComicPageData[] = [
  {
    id: 'intro-1',
    pageNumber: 1,
    totalPages: 6,
    title: 'THE PEACEFUL BEGINNING',
    badge: 'CHAPTER I · CHENNAI ZOO',
    narration: 'In the heart of Chennai, a majestic tiger called Raja lived peacefully in its sanctuary.',
    speech: {
      speaker: 'RANGER ANANYA',
      text: 'Quiet night across the enclosure. Raja looks calm under the full moon.',
      position: 'right',
    },
  },
  {
    id: 'intro-2',
    pageNumber: 2,
    totalPages: 6,
    title: 'THE UNEXPECTED INCIDENT',
    badge: '02:14 AM · PERIMETER BREACH',
    narration: 'But one night, something unexpected happened...',
    sfx: 'CRAAACK!',
    speech: {
      speaker: 'SECURITY RADIO',
      text: 'Watchtower! A heavy branch snapped the east gate latch—lights are flickering!',
      position: 'left',
    },
  },
  {
    id: 'intro-3',
    pageNumber: 3,
    totalPages: 6,
    title: 'THE ESCAPE',
    badge: 'ALERT · OUTER FENCE',
    narration: 'Before anyone could react, Raja had escaped.',
    sfx: 'WHOOOSH!',
    speech: {
      speaker: 'RANGER ANANYA',
      text: 'No tranquillizers! No sirens! We guide him home calmly—zero harm.',
      position: 'right',
    },
  },
  {
    id: 'intro-4',
    pageNumber: 4,
    totalPages: 6,
    title: 'BEYOND THE ZOO',
    badge: 'ZONE B · FOREST BUFFER',
    narration: 'The tiger was now moving beyond the zoo, approaching unfamiliar surroundings.',
    speech: {
      speaker: 'SCOUT LEAD',
      text: 'Shouting crowds are drawing Raja off course! Distract him before anyone gets hurt.',
      position: 'left',
    },
  },
  {
    id: 'intro-5',
    pageNumber: 5,
    totalPages: 6,
    title: 'THE DANGER',
    badge: 'DAWN APPROACHING · MAIN ROAD',
    narration: 'With dawn approaching, the situation became increasingly dangerous.',
    sfx: 'HONK! VROOM!',
    speech: {
      speaker: 'GROUND CREW',
      text: 'He’ll have to cross the highway and pass a deer reserve to reach the sanctuary!',
      position: 'right',
    },
  },
  {
    id: 'intro-6',
    pageNumber: 6,
    totalPages: 6,
    title: 'THE MISSION',
    badge: 'OPERATION SAFE PASSAGE',
    narration: 'A coordinated rescue team must guide Raja safely back.',
    isFinal: true,
    finalHeadline: 'YOUR MISSION: GUIDE THE TIGER HOME.',
    finalSub: 'NO HARM. ALL STRATEGY.',
  },
];

export const WIN_COMIC_PAGES: ComicPageData[] = [
  {
    id: 'win-1',
    pageNumber: 1,
    totalPages: 4,
    title: 'INTO THE COOL PATH',
    badge: 'RESCUE VAN APPROACH',
    narration: 'Guided past dead ends, crowds, traffic, and wildlife reserves, Raja stepped calmly toward safety.',
    sfx: 'SHHHHH...',
  },
  {
    id: 'win-2',
    pageNumber: 2,
    totalPages: 4,
    title: 'SECURED WITH CARE',
    badge: 'ZERO STRESS PROTOCOL',
    narration: 'Rescue personnel smoothly secured the ramp from a respectful distance as dawn broke.',
    speech: {
      speaker: 'RANGER ANANYA',
      text: 'Ramp locked! Heart rate normal. Not a single scratch—textbook teamwork.',
      position: 'left',
    },
  },
  {
    id: 'win-3',
    pageNumber: 3,
    totalPages: 4,
    title: 'HOME AT LAST',
    badge: 'SANCTUARY SAFE ZONE',
    narration: 'Safe inside the lush shaded enclosure, Raja settled peacefully in the morning light.',
  },
  {
    id: 'win-4',
    pageNumber: 4,
    totalPages: 4,
    title: 'MISSION SUCCESSFUL',
    badge: 'OPERATION COMPLETE',
    narration: 'One coordinated effort. One safe return. One life protected.',
    isFinal: true,
    finalHeadline: 'MISSION SUCCESSFUL.',
    finalSub: 'NO HARM. ALL STRATEGY.',
  },
];

export const LOSE_COMIC_PAGES: ComicPageData[] = [
  {
    id: 'lose-1',
    pageNumber: 1,
    totalPages: 2,
    title: 'SAFE PASSAGE LOST',
    badge: 'OPERATION ABORTED',
    narration: 'An emergency intervention halted the rescue before Raja could reach the sanctuary safely.',
    sfx: 'BRRRRR!',
    speech: {
      speaker: 'SCOUT LEAD',
      text: 'Stand down! Human and animal safety first—regroup and protect every life.',
      position: 'right',
    },
  },
  {
    id: 'lose-2',
    pageNumber: 2,
    totalPages: 2,
    title: 'REGROUP & RETRY',
    badge: 'SECOND CHANCE',
    narration: 'Distract Raja before he chases scattered crowds, win the crossings, and save the deer!',
    isFinal: true,
    finalHeadline: 'MISSION FAILED.',
    finalSub: 'LEARN. ADAPT. PROTECT.',
  },
];

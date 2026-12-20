export type GameScreen =
  | 'home'
  | 'intro_comic'
  | 'playing'
  | 'win_comic'
  | 'lose_comic'
  | 'report';

export type TigerState =
  | 'CALM'
  | 'OBSERVING'
  | 'TURNING'
  | 'MOVING'
  | 'DRINKING'
  | 'BLOCKED_TURN'
  | 'WAITING_TO_CROSS'
  | 'CROSSING_ROAD'
  | 'WAITING_AT_FOREST'
  | 'CHASING_PERSON'
  | 'OFFICER_STANDOFF'
  | 'DISTRACTED'
  | 'STRESSED'
  | 'APPROACHING_VAN'
  | 'SAFE';

export type ToolType = 'none' | 'barricade' | 'mist' | 'sound';

export type LossReason =
  | 'time'
  | 'stress'
  | 'crossing_failed'
  | 'person_attacked'
  | 'wildlife_timeout'
  | null;

export type GraphicsQuality = 'low' | 'medium' | 'high';

export type TigerVariant = 'bengal' | 'white';

export type TimeOfDay = 'night' | 'evening' | 'day';

export type Season = 'summer' | 'spring' | 'autumn' | 'rainy';

export interface MazeNode {
  id: string;
  x: number;
  z: number;
  side: 'west' | 'road' | 'east' | 'forest' | 'final' | 'sanctuary';
  neighbors: string[];
  isDeadEndTip?: boolean;
  deadEndGroup?: string;
  isDeadEndEntrance?: boolean;
  hasCrowd?: boolean;
  crowdLabel?: string;
  hasWaterTrough?: boolean;
  isWaitCurb?: boolean;
  isEastCurb?: boolean;
  isForestEntry?: boolean;
  isForestExit?: boolean;
  isSanctuary?: boolean;
  isMainPath?: boolean;
}

export interface PlacedTool {
  id: string;
  type: 'barricade' | 'mist' | 'sound';
  x: number;
  z: number;
  nodeId?: string;
  remaining: number;
  maxDuration: number;
  cost: number;
  isEarlyBonus?: boolean;
}

export interface TrafficCar {
  id: string;
  laneX: number;
  dir: 1 | -1;
  z: number;
  baseSpeed: number;
  speed: number;
  color: string;
  kind: 'sedan' | 'suv' | 'truck' | 'auto' | 'bus';
  length: number;
  braking: boolean;
}

export interface GameAlert {
  id: string;
  text: string;
  type: 'info' | 'good' | 'warn' | 'danger';
  ttl: number;
}

export interface AudioSettings {
  muted: boolean;
  masterVolume: number;
  ambientVolume: number;
  sfxVolume: number;
}

export interface GameSettings {
  audio: AudioSettings;
  graphics: GraphicsQuality;
  showTutorial: boolean;
  cameraFollow: boolean;
  tigerVariant: TigerVariant;
  timeOfDay: TimeOfDay;
  season: Season;
}

export interface LeaderboardEntry {
  id: string;
  score: number;
  elapsedTime: number;
  rating: 'S' | 'A' | 'B' | 'C' | 'F';
  date: string;
}

export interface MissionMetrics {
  elapsedTime: number;
  finalScore: number;
  finalStress: number;
  barricadesPlaced: number;
  earlyBarricades: number;
  mistPlaced: number;
  soundsPlaced: number;
  crowdsAvoided: number;
  crowdsScattered: number;
  peopleSaved: number;
  waterStopsUsed: number;
  wildlifeRescued: boolean;
  crossingAttempts: number;
  crossingCloseCalls: number;
  pointsSpent: number;
  pointsBonus: number;
  isNewBestScore: boolean;
  isNewFastestTime: boolean;
  rating: 'S' | 'A' | 'B' | 'C' | 'F';
  feedback: string[];
}

export interface ComicPageData {
  id: string;
  pageNumber: number;
  totalPages: number;
  title: string;
  narration: string;
  speech?: {
    speaker: string;
    text: string;
    position: 'left' | 'right';
  };
  sfx?: string;
  badge?: string;
  isFinal?: boolean;
  finalHeadline?: string;
  finalSub?: string;
}

export interface ChasedPerson {
  nodeId: string;
  x: number;
  z: number;
  label: string;
}

export interface TigerEntity {
  x: number;
  z: number;
  yaw: number;
  targetYaw: number;
  speed: number;
  state: TigerState;
  currentNodeId: string;
  targetNodeId: string;
  prevNodeId: string;
  stress: number;
  pauseTimer: number;
  agitatedTimer: number;
  progress: number;
  walkPhase: number;
  crossedRoad: boolean;
  clearedForest: boolean;
  alertIndicator: 'none' | 'calm' | 'listen' | 'warn' | 'wait' | 'drink' | 'hungry' | 'safe';
}

export interface LiveGuidance {
  stepLabel: string;
  text: string;
  recommendedTool: ToolType;
  showCrossButton: boolean;
}

export interface RoadStatus {
  state: 'safe' | 'caution' | 'danger';
  nearestDist: number;
  label: string;
}

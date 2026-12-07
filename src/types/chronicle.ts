export type PageId = 'overview' | 'setup' | 'lore' | 'guide';

export type BracketId =
  | 'lv-1-5'
  | 'lv-6-10'
  | 'lv-11-15'
  | 'lv-16-20'
  | 'lv-21-25'
  | 'lv-26-30'
  | 'lv-31-35'
  | 'lv-36-40'
  | 'lv-41-45'
  | 'lv-46-50'
  | 'lv-51-55'
  | 'lv-56-60'
  | 'lv-60-endgame';

export type StepCategory =
  | 'setup'
  | 'quest'
  | 'class-quest'
  | 'profession-stop'
  | 'missable-drop'
  | 'elite-warning'
  | 'breadcrumb'
  | 'audit';

export type ControllerMode = 'gamepad' | 'keyboard';
export type SealTrackerChoice = 'seal-cooldowns' | 'unsealed-wrath' | 'built-in-only';

export interface SetupProfileConfig {
  controllerMode: ControllerMode;
  pingMs: number;
  useForeverQuestFilter: boolean;
  useSpokenStorylines: boolean;
  useForeverLootSparkles: boolean;
  useManners: boolean;
  sealTracker: SealTrackerChoice;
}

export interface DynamicStepAdaptation {
  badge: string;
  tone: 'cyan' | 'violet' | 'emerald' | 'amber';
  message: string;
}

export interface OverviewMilestone {
  id: string;
  label: string;
  achieved: boolean;
}

export interface OverviewCompletionFeed {
  nextStepOrder: number | null;
  nextStepTitle: string | null;
  nextStepId: string | null;
  isCurrentBracketComplete: boolean;
  milestones: OverviewMilestone[];
  activeEssentialAddonsCount: number;
}

export interface CharacterProfile {
  appName: string;
  gameTitle: string;
  gameLaunchDate: string;
  characterName: string;
  faction: 'Alliance';
  race: 'Human';
  className: 'Paladin';
  targetSpec: string;
  playstyle: string;
  ruleset: string;
  birthplace: string;
  racials: {
    name: string;
    type: 'Active' | 'Passive';
    effect: string;
  }[];
  hardwareConstraints: {
    controller: string;
    controllerLimitation: string;
    uiMode: string;
    networkLatency: string;
    addonPriorityRule: string;
  };
}

export interface GamepadMappingRow {
  id: string;
  physicalInput: string;
  layer: string;
  binding: string;
  notes: string;
}

export interface ConsoleCommandItem {
  id: string;
  title: string;
  commandBlock: string;
  purpose: string;
}

export interface MacroEntry {
  id: string;
  name: string;
  gamepadSlot: string;
  unlockedAtLevel: number;
  futureNote?: string;
  code: string;
  explanation: string;
}

export interface MacroTier {
  levelRange: '1-10' | '11-20' | '21-30' | '31-40' | '41-50' | '51-60+';
  unlockSummary: string;
  macros: MacroEntry[];
}

export interface AddonTooltipGuide {
  id: string;
  pillLabel: string;
  kind: 'settings' | 'tips' | 'anti-overlap';
  title: string;
  slashCommands?: string[];
  bullets: string[];
}

export interface AddonConfigEntry {
  addonName: string;
  status: 'enabled' | 'disabled' | 'recommended-add';
  category:
    | 'Navigation & Quests'
    | 'Combat & UI'
    | 'Lore & Immersion'
    | 'Economy & Loot';
  priorityRank?: 1 | 2 | 3;
  installTiming?: string;
  whyEssential?: string;
  overlapsWith: string[];
  settingsInstructions: string[];
  tooltipGuides?: AddonTooltipGuide[];
}

export interface AddonSkipRule {
  skipName: string;
  alreadyCoveredBy: string;
  reason: string;
}

export interface LoreTermEntry {
  key: string;
  term: string;
  category: 'Cosmic' | 'Human' | 'Paladin' | 'Location' | 'Threat' | 'Forever-System';
  shortDefinition: string;
  loreContext: string;
}

export interface TimelineEra {
  id: string;
  eraNumber: string;
  title: string;
  timeframe: string;
  summaryParagraphs: string[];
  humanPaladinConnection?: string;
}

export interface CharacterLoreProfile {
  title: string;
  archetypeTraits: string[];
  originStoryParagraphs: string[];
  humanAndCityLoreParagraphs: string[];
  paladinCallingParagraphs: string[];
  coreGoals: {
    id: string;
    title: string;
    description: string;
  }[];
}

export interface GuideStep {
  id: string;
  order: number;
  title: string;
  category: StepCategory;
  zone: string;
  coordinates?: string;
  npc?: string;
  questLevel?: number;
  isNewInForever?: boolean;
  loreNotes: string;
  instructions: string[];
  rewards?: string[];
  warnings?: string[];
  tipsAndTricks?: string[];
}

export interface PvPBracketAdvisory {
  levelRange: string;
  unlockedBGs: string[];
  retPowerTier: 'Locked' | 'Developing' | 'Strong' | 'Dominant';
  shouldQueueNow: boolean;
  summary: string;
  futurePowerSpikes: string[];
}

export interface LevelBracket {
  id: BracketId;
  label: string;
  zoneFocus: string;
  isSpoiler: boolean;
  spoilerTeaser: string;
  professionTargets: string[];
  steps: GuideStep[];
  pvpAdvisory: PvPBracketAdvisory;
}
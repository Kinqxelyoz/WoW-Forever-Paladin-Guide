import {
  AddonConfigEntry,
  BracketId,
  DynamicStepAdaptation,
  LevelBracket,
  OverviewCompletionFeed,
  SetupProfileConfig,
} from '../types/chronicle';

export type LoreSegment =
  | { type: 'text'; value: string }
  | { type: 'term'; key: string };

export const DEFAULT_SETUP_CONFIG: SetupProfileConfig = {
  controllerMode: 'gamepad',
  pingMs: 150,
  useForeverQuestFilter: true,
  useSpokenStorylines: true,
  useForeverLootSparkles: true,
  useManners: true,
  sealTracker: 'seal-cooldowns',
};

export function computeSpellQueueWindow(pingMs: number): number {
  const clamped = Math.max(20, Math.min(350, Math.round(pingMs)));
  return clamped + 100;
}

export function parseLoreSegments(text: string): LoreSegment[] {
  if (!text) return [];
  const regex = /\[\[([a-z0-9_]+)\]\]/gi;
  const segments: LoreSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        value: text.slice(lastIndex, match.index),
      });
    }
    segments.push({
      type: 'term',
      key: match[1],
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({
      type: 'text',
      value: text.slice(lastIndex),
    });
  }

  return segments;
}

export function isBracketSpoilerSealed(
  bracket: Pick<LevelBracket, 'id' | 'isSpoiler'>,
  revealedSpoilers: readonly BracketId[]
): boolean {
  return bracket.isSpoiler && !revealedSpoilers.includes(bracket.id);
}

export function computeBracketSummary(
  bracket: LevelBracket,
  completedStepIds: readonly string[],
  revealedSpoilers: readonly BracketId[]
) {
  const total = bracket.steps.length;
  const completed = bracket.steps.filter((s) =>
    completedStepIds.includes(s.id)
  ).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    id: bracket.id,
    label: bracket.label,
    zoneFocus: bracket.zoneFocus,
    isSpoiler: isBracketSpoilerSealed(bracket, revealedSpoilers),
    total,
    completed,
    percent,
  };
}

export function computeOverallStats(
  brackets: readonly LevelBracket[],
  completedStepIds: readonly string[]
) {
  const activeSteps = brackets.flatMap((b) => b.steps);
  const total = activeSteps.length;
  const completed = activeSteps.filter((s) =>
    completedStepIds.includes(s.id)
  ).length;
  return {
    total,
    completed,
    percent: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
}

export function toggleStepId(
  completedStepIds: readonly string[],
  stepId: string
): string[] {
  return completedStepIds.includes(stepId)
    ? completedStepIds.filter((id) => id !== stepId)
    : [...completedStepIds, stepId];
}

export function revealBracketId(
  revealedSpoilers: readonly BracketId[],
  bracketId: BracketId
): BracketId[] {
  return revealedSpoilers.includes(bracketId)
    ? [...revealedSpoilers]
    : [...revealedSpoilers, bracketId];
}

export function filterAddonConfigs(
  entries: readonly AddonConfigEntry[],
  category: string,
  searchQuery: string
): AddonConfigEntry[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return entries.filter((entry) => {
    const matchesCategory = category === 'ALL' || entry.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      entry.addonName,
      entry.category,
      entry.whyEssential ?? '',
      ...entry.overlapsWith,
      ...entry.settingsInstructions,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function deriveStepSetupAdaptations(
  stepId: string,
  setup: SetupProfileConfig
): DynamicStepAdaptation[] {
  const adaptations: DynamicStepAdaptation[] = [];
  const sqw = computeSpellQueueWindow(setup.pingMs);

  if (stepId === 'nv-01-setup') {
    adaptations.push(
      setup.controllerMode === 'gamepad'
        ? {
            badge: `GameSir Nova 2 Lite · ${setup.pingMs}ms`,
            tone: 'cyan',
            message: `Run /console SpellQueueWindow ${sqw} and /console nameplateMaxDistance 41. Verify L4 mirrors D-Pad Left and Backpedal/Run Stick Thresholds are set to 60–70% before pulling your first wolf.`,
          }
        : {
            badge: `Keyboard & Mouse · ${setup.pingMs}ms`,
            tone: 'cyan',
            message: `Run /console SpellQueueWindow ${sqw}, /console nameplateMaxDistance 41, and enable Built-in Swing Timer + Cooldown Manager in Options -> Advanced Options.`,
          }
    );

    if (!setup.useForeverLootSparkles) {
      adaptations.push({
        badge: 'Manual Sparkles CVar Needed',
        tone: 'amber',
        message:
          'Forever Loot Sparkles is marked OFF in Setup Guide — run /console outlineModeShowLootEffectWhenDisabled 1 and /console graphicsOutlineMode 0 manually if crates look dim.',
      });
    } else {
      adaptations.push({
        badge: 'Forever Loot Sparkles Active',
        tone: 'emerald',
        message:
          'Classic golden sparkles remain locked ON across reloads so quest crates, tracks, and copper veins stand out clearly.',
      });
    }
  }

  if (stepId === 'nv-02-threat-within' || stepId === 'nv-05-abbey-library-chain') {
    if (setup.useSpokenStorylines) {
      adaptations.push({
        badge: 'Spoken Storylines (/sps)',
        tone: 'violet',
        message:
          setup.controllerMode === 'gamepad'
            ? 'Use /sps focus to browse Northshire story continuity with your D-Pad while keeping Blizzard_ObjectiveTracker enabled.'
            : 'Open /sps active to track Northshire Abbey story arcs alongside Spoken voice narration.',
      });
    }
  }

  if (stepId === 'nv-03-profession-skinning') {
    if (setup.controllerMode === 'gamepad') {
      adaptations.push({
        badge: 'Controller Skinning Flow',
        tone: 'cyan',
        message:
          'Hold RB + Right Stick to cone-target wolves, spam L4 (D-Pad Left) as you walk up, and tap X directly on corpses to loot & skin without touching mouse.',
      });
    }
  }

  if (stepId === 'nv-07-vineyards-lv4-spike') {
    adaptations.push(
      setup.controllerMode === 'gamepad'
        ? {
            badge: 'Gamepad Combat & Sparkle Cue',
            tone: 'cyan',
            message: `Bind Judgement (off-GCD!) + Holy Light on L4/RT+X cleanly at ${sqw}ms SQW. Tap B to drop target for self-heal (never use [@mouseover] due to Forever's analog center-cursor bug!). ${
              setup.useForeverLootSparkles
                ? "Spot all 8 Milly's Harvest crates easily via golden sparkles and tap X."
                : 'Enable graphicsOutlineMode 0 manually if crates are hard to spot behind grapevines.'
            }`,
          }
        : {
            badge: 'Lv. 4 Off-GCD Judgement Timing',
            tone: 'cyan',
            message: `At ${setup.pingMs}ms ping (${sqw}ms SQW), weave off-GCD Judgement immediately on cooldown without resetting your Seal of Righteousness.`,
          }
    );
  }

  if (stepId === 'nv-08-profession-mining-elite') {
    if (setup.controllerMode === 'gamepad') {
      adaptations.push({
        badge: 'Gamepad Elite Pull',
        tone: 'cyan',
        message:
          'Pull Shinyfinder Narf clean with RT+X (10-yd Ranged Judgement), hold L4 for Judgement + melee swings, and tap B -> Holy Light if needed.',
      });
    }
    if (setup.useManners) {
      adaptations.push({
        badge: 'Manners Buff Ready',
        tone: 'emerald',
        message:
          'If grouping with nearby Alliance players in Echo Ridge Mine, tap your Manners action slot once to drop Blessing of Might on party members automatically.',
      });
    }
  }

  if (stepId === 'nv-09-finale-breadcrumbs-audit') {
    adaptations.push(
      setup.useForeverQuestFilter
        ? {
            badge: 'ForeverQuestFilter Pre-Exit Sweep',
            tone: 'emerald',
            message:
              'Before crossing the Northshire Exit Gate, open ForeverQuestFilter -> click "Accept-Ready Preset" + "Here" -> push any missed NPCs to TomTom Crazy Arrow for a 100% clean clear!',
          }
        : {
            badge: 'Manual Questie Sweep',
            tone: 'amber',
            message:
              'ForeverQuestFilter is marked OFF in Setup Guide — open your World Map and zoom over Northshire Valley to double-check no teal or yellow Questie ! icons remain.',
          }
    );
  }

  return adaptations;
}

export function derivePvpSetupSummary(setup: SetupProfileConfig): string[] {
  const notes: string[] = [];
  const sqw = computeSpellQueueWindow(setup.pingMs);

  notes.push(
    setup.controllerMode === 'gamepad'
      ? 'Control Readiness: GameSir Nova 2 Lite configured for RB directional cone-targeting, L4 off-GCD Judgement+Holy Strike, and B self-heal (avoid [@mouseover]).'
      : 'Control Readiness: Keyboard & Mouse mode active with Focus Hammer of Justice macro ready for Lv. 8+ healer interrupts.'
  );

  notes.push(
    `Latency Profile: ${setup.pingMs}ms ping -> SpellQueueWindow ${sqw}ms prevents dropped inputs during Seal swaps and Judgement bursts.`
  );

  notes.push(
    setup.useManners
      ? 'Party Buffing: Manners active — 1-tap Blessing distribution on BG teammates restores your enemy kill target automatically.'
      : 'Party Buffing: Manners OFF — cycle friendly BG allies manually with LB (or unit frames) to maintain Might/Wisdom/Kings.'
  );

  const trackerMap: Record<SetupProfileConfig['sealTracker'], string> = {
    'seal-cooldowns':
      'Seal Tracking: Forever Pally Seal Cooldowns active alongside Blizzard Built-in Swing Timer.',
    'unsealed-wrath':
      'Seal Tracking: Unsealed Wrath Tracker ready for Lv. 40 3-Echo twist timing.',
    'built-in-only':
      'Seal Tracking: Relying strictly on Blizzard Built-in Cooldown Manager & Swing Timer.',
  };
  notes.push(trackerMap[setup.sealTracker]);

  return notes;
}

export function computeOverviewCompletionFeed(
  brackets: readonly LevelBracket[],
  activeBracketId: BracketId,
  completedStepIds: readonly string[],
  setup: SetupProfileConfig
): OverviewCompletionFeed {
  const currentBracket =
    brackets.find((b) => b.id === activeBracketId) ?? brackets[0];
  const steps = currentBracket?.steps ?? [];
  const nextUnchecked = steps.find((s) => !completedStepIds.includes(s.id)) ?? null;
  const isCurrentBracketComplete =
    steps.length > 0 && steps.every((s) => completedStepIds.includes(s.id));

  const has = (id: string) => completedStepIds.includes(id);

  const milestones = [
    {
      id: 'ms-skinning',
      label: 'Skinning & 20+ Wolf Meat',
      achieved: has('nv-03-profession-skinning'),
    },
    {
      id: 'ms-library',
      label: 'Nibbled-On Book Chain',
      achieved: has('nv-04-kobold-camp-missable') && has('nv-06-echo-workers-books'),
    },
    {
      id: 'ms-warhammer',
      label: 'Militia Warhammer & Lv. 4 Judge',
      achieved: has('nv-07-vineyards-lv4-spike'),
    },
    {
      id: 'ms-mining',
      label: 'Mining (~35 Ore) & Elite Narf',
      achieved: has('nv-08-profession-mining-elite'),
    },
    {
      id: 'ms-exit',
      label: 'Northshire Gate & Breadcrumbs',
      achieved: has('nv-09-finale-breadcrumbs-audit'),
    },
  ];

  const activeEssentialAddonsCount =
    (setup.useForeverQuestFilter ? 1 : 0) +
    (setup.useSpokenStorylines ? 1 : 0) +
    (setup.useForeverLootSparkles ? 1 : 0) +
    (setup.useManners ? 1 : 0) +
    (setup.sealTracker !== 'built-in-only' ? 1 : 0);

  return {
    nextStepOrder: nextUnchecked ? nextUnchecked.order + 1 : null,
    nextStepTitle: nextUnchecked ? nextUnchecked.title : null,
    nextStepId: nextUnchecked ? nextUnchecked.id : null,
    isCurrentBracketComplete,
    milestones,
    activeEssentialAddonsCount,
  };
}
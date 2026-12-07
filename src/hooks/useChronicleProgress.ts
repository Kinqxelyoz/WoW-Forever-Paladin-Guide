import { useEffect, useMemo, useState } from 'react';
import { completionistBrackets } from '../data/completionistBracketsData';
import { BracketId, PageId, SetupProfileConfig } from '../types/chronicle';
import {
  computeOverviewCompletionFeed,
  DEFAULT_SETUP_CONFIG,
} from '../utils/chronicleLogic';

const STORAGE_KEY = 'kinqxelyoz_chronicle_state_v1';

interface PersistedState {
  completedStepIds: string[];
  revealedSpoilers: BracketId[];
  setupConfig: SetupProfileConfig;
}

function sanitizeSetupConfig(raw?: Partial<SetupProfileConfig>): SetupProfileConfig {
  return {
    controllerMode:
      raw?.controllerMode === 'keyboard' ? 'keyboard' : DEFAULT_SETUP_CONFIG.controllerMode,
    pingMs:
      typeof raw?.pingMs === 'number' && Number.isFinite(raw.pingMs)
        ? Math.max(20, Math.min(350, Math.round(raw.pingMs)))
        : DEFAULT_SETUP_CONFIG.pingMs,
    useForeverQuestFilter:
      typeof raw?.useForeverQuestFilter === 'boolean'
        ? raw.useForeverQuestFilter
        : DEFAULT_SETUP_CONFIG.useForeverQuestFilter,
    useSpokenStorylines:
      typeof raw?.useSpokenStorylines === 'boolean'
        ? raw.useSpokenStorylines
        : DEFAULT_SETUP_CONFIG.useSpokenStorylines,
    useForeverLootSparkles:
      typeof raw?.useForeverLootSparkles === 'boolean'
        ? raw.useForeverLootSparkles
        : DEFAULT_SETUP_CONFIG.useForeverLootSparkles,
    useManners:
      typeof raw?.useManners === 'boolean'
        ? raw.useManners
        : DEFAULT_SETUP_CONFIG.useManners,
    sealTracker:
      raw?.sealTracker === 'unsealed-wrath' || raw?.sealTracker === 'built-in-only'
        ? raw.sealTracker
        : DEFAULT_SETUP_CONFIG.sealTracker,
  };
}

export function useChronicleProgress() {
  const [activePage, setActivePage] = useState<PageId>('overview');
  const [activeBracket, setActiveBracket] = useState<BracketId>('lv-1-5');

  const [state, setState] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        return {
          completedStepIds: Array.isArray(parsed.completedStepIds)
            ? parsed.completedStepIds
            : [],
          revealedSpoilers: Array.isArray(parsed.revealedSpoilers)
            ? parsed.revealedSpoilers
            : [],
          setupConfig: sanitizeSetupConfig(parsed.setupConfig),
        };
      }
    } catch {
      // Ignore storage errors
    }
    return {
      completedStepIds: [],
      revealedSpoilers: [],
      setupConfig: DEFAULT_SETUP_CONFIG,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const toggleStep = (stepId: string) => {
    setState((prev) => {
      const exists = prev.completedStepIds.includes(stepId);
      return {
        ...prev,
        completedStepIds: exists
          ? prev.completedStepIds.filter((id) => id !== stepId)
          : [...prev.completedStepIds, stepId],
      };
    });
  };

  const revealSpoilerBracket = (bracketId: BracketId) => {
    setState((prev) =>
      prev.revealedSpoilers.includes(bracketId)
        ? prev
        : { ...prev, revealedSpoilers: [...prev.revealedSpoilers, bracketId] }
    );
  };

  const reSealSpoilerBracket = (bracketId: BracketId) => {
    setState((prev) => ({
      ...prev,
      revealedSpoilers: prev.revealedSpoilers.filter((id) => id !== bracketId),
    }));
  };

  const updateSetupConfig = (patch: Partial<SetupProfileConfig>) => {
    setState((prev) => ({
      ...prev,
      setupConfig: sanitizeSetupConfig({ ...prev.setupConfig, ...patch }),
    }));
  };

  const resetSetupConfig = () => {
    setState((prev) => ({
      ...prev,
      setupConfig: DEFAULT_SETUP_CONFIG,
    }));
  };

  const jumpToBracketGuide = (bracketId: BracketId) => {
    setActiveBracket(bracketId);
    setActivePage('guide');
  };

  const bracketSummaries = useMemo(() => {
    return completionistBrackets.map((bracket) => {
      const total = bracket.steps.length;
      const completed = bracket.steps.filter((s) =>
        state.completedStepIds.includes(s.id)
      ).length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      return {
        id: bracket.id,
        label: bracket.label,
        zoneFocus: bracket.zoneFocus,
        isSpoiler: bracket.isSpoiler && !state.revealedSpoilers.includes(bracket.id),
        total,
        completed,
        percent,
      };
    });
  }, [state.completedStepIds, state.revealedSpoilers]);

  const overallUnlockedStats = useMemo(() => {
    const activeSteps = completionistBrackets.flatMap((b) => b.steps);
    const total = activeSteps.length;
    const completed = activeSteps.filter((s) =>
      state.completedStepIds.includes(s.id)
    ).length;
    return {
      total,
      completed,
      percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [state.completedStepIds]);

  const overviewFeed = useMemo(
    () =>
      computeOverviewCompletionFeed(
        completionistBrackets,
        activeBracket,
        state.completedStepIds,
        state.setupConfig
      ),
    [activeBracket, state.completedStepIds, state.setupConfig]
  );

  return {
    activePage,
    setActivePage,
    activeBracket,
    setActiveBracket,
    completedStepIds: state.completedStepIds,
    revealedSpoilers: state.revealedSpoilers,
    setupConfig: state.setupConfig,
    toggleStep,
    revealSpoilerBracket,
    reSealSpoilerBracket,
    updateSetupConfig,
    resetSetupConfig,
    jumpToBracketGuide,
    bracketSummaries,
    overallUnlockedStats,
    overviewFeed,
  };
}
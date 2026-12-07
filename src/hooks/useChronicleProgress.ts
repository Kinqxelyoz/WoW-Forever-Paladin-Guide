import { useEffect, useMemo, useState } from 'react';
import { BracketId, PageId } from '../types/chronicle';
import { completionistBrackets } from '../data/completionistBracketsData';

const STORAGE_KEY = 'kinqxelyoz_chronicle_state_v1';

interface PersistedState {
  completedStepIds: string[];
  revealedSpoilers: BracketId[];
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
          completedStepIds: Array.isArray(parsed.completedStepIds) ? parsed.completedStepIds : [],
          revealedSpoilers: Array.isArray(parsed.revealedSpoilers) ? parsed.revealedSpoilers : [],
        };
      }
    } catch {
      // Ignore storage errors
    }
    return { completedStepIds: [], revealedSpoilers: [] };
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

  return {
    activePage,
    setActivePage,
    activeBracket,
    setActiveBracket,
    completedStepIds: state.completedStepIds,
    revealedSpoilers: state.revealedSpoilers,
    toggleStep,
    revealSpoilerBracket,
    reSealSpoilerBracket,
    jumpToBracketGuide,
    bracketSummaries,
    overallUnlockedStats,
  };
}

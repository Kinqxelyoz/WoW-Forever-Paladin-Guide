import { AddonConfigEntry, BracketId, LevelBracket } from '../types/chronicle';

export type LoreSegment =
  | { type: 'text'; value: string }
  | { type: 'term'; key: string };

/**
 * Splits lore prose containing [[term_key]] markers into structured segments
 * so <LoreTextRenderer /> can render interactive <LoreTerm /> buttons safely.
 */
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
      ...entry.overlapsWith,
      ...entry.settingsInstructions,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

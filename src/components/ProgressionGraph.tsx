import { CheckCircle2, Lock } from 'lucide-react';
import { arcaneTheme } from '../theme/arcaneTheme';
import { BracketId } from '../types/chronicle';

export interface BracketSummaryItem {
  id: BracketId;
  label: string;
  zoneFocus: string;
  isSpoiler: boolean;
  total: number;
  completed: number;
  percent: number;
}

interface ProgressionGraphProps {
  bracketSummaries: BracketSummaryItem[];
  overallUnlockedStats: {
    total: number;
    completed: number;
    percent: number;
  };
  activeBracketId?: BracketId;
  onSelectBracket: (bracketId: BracketId) => void;
  heading?: string;
  subheading?: string;
}

export function ProgressionGraph({
  bracketSummaries,
  overallUnlockedStats,
  activeBracketId,
  onSelectBracket,
  heading = 'Completionist Progression Track',
  subheading = 'Synced with Page 4 Completionist Guide. Select any bracket to jump straight to that tier.',
}: ProgressionGraphProps) {
  return (
    <section className={`${arcaneTheme.classes.card} p-6 sm:p-7`}>
      <div className="flex flex-col gap-4 border-b border-slate-400/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC] sm:text-xl">
            {heading}
          </h2>
          <p className="mt-1 text-xs text-[#94A3B8]">{subheading}</p>
        </div>

        <div className="w-full sm:w-72">
          <div className="mb-1.5 flex items-center justify-between text-xs text-[#CBD5E1] tabular-nums">
            <span>Unlocked Progress</span>
            <span className="font-mono text-[#38BDF8]">
              {overallUnlockedStats.completed} / {overallUnlockedStats.total} ({overallUnlockedStats.percent}%)
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Overall unlocked completionist progress"
            aria-valuenow={overallUnlockedStats.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2 w-full overflow-hidden rounded-full border border-slate-700/60 bg-[#02040A]"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] transition-all duration-300"
              style={{ width: `${overallUnlockedStats.percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Sleek 13-Bracket Node Track */}
      <div className="mt-5 flex flex-wrap gap-2.5">
        {bracketSummaries.map((bracket) => {
          const isCurrent = activeBracketId === bracket.id;
          const isComplete = bracket.total > 0 && bracket.completed === bracket.total;

          if (bracket.isSpoiler) {
            return (
              <button
                key={bracket.id}
                type="button"
                onClick={() => onSelectBracket(bracket.id)}
                aria-label={`Jump to ${bracket.label} (${bracket.zoneFocus})`}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] whitespace-nowrap shrink-0 tabular-nums ${
                  isCurrent
                    ? 'border-[#8B5CF6] bg-[#02040A] text-[#F8FAFC]'
                    : 'border-slate-700/70 bg-[#02040A] text-[#94A3B8] hover:border-[#8B5CF6]/60 hover:text-[#CBD5E1]'
                }`}
              >
                <Lock className="h-3.5 w-3.5 text-[#8B5CF6] shrink-0" aria-hidden="true" />
                <span>{bracket.label}</span>
              </button>
            );
          }

          return (
            <button
              key={bracket.id}
              type="button"
              onClick={() => onSelectBracket(bracket.id)}
              aria-label={`Jump to ${bracket.label} (${bracket.zoneFocus})`}
              className={`group flex min-w-[168px] flex-col justify-between rounded-lg border px-3.5 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                isCurrent
                  ? 'border-[#38BDF8]/85 bg-[#09132A] shadow-[0_0_18px_rgba(56,189,248,0.16)]'
                  : 'border-slate-400/25 bg-[#09132A]/80 hover:border-[#38BDF8]/55 hover:bg-[#09132A]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-xs font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors whitespace-nowrap">
                  {bracket.label}
                </span>
                {isComplete ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399] shrink-0" aria-hidden="true" />
                ) : (
                  <span className="font-mono text-[11px] font-semibold text-[#38BDF8] tabular-nums">
                    {bracket.total > 0 ? `${bracket.percent}%` : 'Open'}
                  </span>
                )}
              </div>

              {bracket.total > 0 ? (
                <div className="mt-2">
                  <div className="mb-1 flex items-center justify-between text-[11px] text-[#94A3B8] tabular-nums">
                    <span>
                      {bracket.completed}/{bracket.total} steps
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-[#02040A]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isComplete
                          ? 'bg-[#34D399]'
                          : 'bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]'
                      }`}
                      style={{ width: `${bracket.percent}%` }}
                    />
                  </div>
                </div>
              ) : (
                <span className="mt-1.5 text-[11px] text-[#94A3B8]">Unlocked</span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

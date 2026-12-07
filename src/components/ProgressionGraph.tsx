import { ArrowRight, CheckCircle2, Lock, Unlock } from 'lucide-react';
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
  heading = 'Completionist Progression Graph (Lv. 1–60+)',
  subheading = 'Synchronized live with Completionist Guide checklists. Click any bracket node to jump straight to that tier.',
}: ProgressionGraphProps) {
  return (
    <section className={`${arcaneTheme.classes.arcaneCard} p-5 sm:p-6`}>
      <div className="flex flex-col gap-4 border-b border-slate-400/15 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
            {heading}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[#94A3B8]">{subheading}</p>
        </div>

        {/* Overall Checklist Progress Metric */}
        <div className="w-full lg:w-80">
          <div className="flex items-center justify-between text-xs font-medium text-[#CBD5E1] mb-2 tabular-nums">
            <span>Unlocked Checklist Progress</span>
            <span className="font-mono text-[#38BDF8]">
              {overallUnlockedStats.completed} / {overallUnlockedStats.total} steps ({overallUnlockedStats.percent}%)
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Overall unlocked completionist progress"
            aria-valuenow={overallUnlockedStats.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2.5 w-full overflow-hidden rounded-full bg-[#02040A] border border-slate-700/60"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] transition-all duration-300"
              style={{ width: `${overallUnlockedStats.percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Interactive 13-Node Progression Grid */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {bracketSummaries.map((bracket, idx) => {
          const isCurrent = activeBracketId === bracket.id;
          const isComplete = bracket.total > 0 && bracket.completed === bracket.total;

          return (
            <button
              key={bracket.id}
              type="button"
              onClick={() => onSelectBracket(bracket.id)}
              aria-label={`Jump to ${bracket.label} (${bracket.zoneFocus})`}
              className={`group flex flex-col justify-between rounded-lg border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                isCurrent
                  ? 'border-[#38BDF8]/80 bg-[#0F1D3D] shadow-[0_0_20px_rgba(56,189,248,0.18)]'
                  : bracket.isSpoiler
                  ? 'border-slate-700/70 bg-[#02040A]/90 hover:border-[#8B5CF6]/55'
                  : 'border-slate-400/20 bg-[#0F1D3D]/65 hover:border-[#38BDF8]/50 hover:bg-[#0F1D3D]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#94A3B8] tabular-nums">
                    Node {String(idx + 1).padStart(2, '0')}
                  </span>
                  {bracket.isSpoiler ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#94A3B8]">
                      <Lock className="h-3 w-3 text-[#8B5CF6]" aria-hidden="true" />
                      <span>Sealed</span>
                    </span>
                  ) : isComplete ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#34D399]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Complete</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#38BDF8]">
                      <Unlock className="h-3 w-3" aria-hidden="true" />
                      <span>Open</span>
                    </span>
                  )}
                </div>

                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                    {bracket.label}
                  </h3>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#94A3B8] opacity-60 group-hover:translate-x-0.5 group-hover:text-[#38BDF8] group-hover:opacity-100 transition-all"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#94A3B8]">
                  {bracket.zoneFocus}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-400/10">
                {bracket.isSpoiler ? (
                  <p className="text-[11px] text-[#94A3B8]">Click to inspect gate</p>
                ) : bracket.total > 0 ? (
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#CBD5E1] tabular-nums mb-1">
                      <span>{bracket.completed}/{bracket.total} steps</span>
                      <span className="font-mono text-[#38BDF8]">{bracket.percent}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#02040A]">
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
                  <p className="text-[11px] text-[#38BDF8]">Unlocked · Roadmap Ready</p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

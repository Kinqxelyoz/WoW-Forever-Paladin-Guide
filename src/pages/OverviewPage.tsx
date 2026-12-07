import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Compass,
  Gamepad2,
  Layers,
  Shield,
} from 'lucide-react';
import { useState } from 'react';
import { BracketSummaryItem, ProgressionGraph } from '../components/ProgressionGraph';
import { characterProfile } from '../data/characterData';
import { arcaneTheme } from '../theme/arcaneTheme';
import {
  BracketId,
  OverviewCompletionFeed,
  PageId,
  SetupProfileConfig,
} from '../types/chronicle';
import { computeSpellQueueWindow } from '../utils/chronicleLogic';

interface OverviewPageProps {
  bracketSummaries: BracketSummaryItem[];
  overallUnlockedStats: {
    total: number;
    completed: number;
    percent: number;
  };
  activeBracket: BracketId;
  setupConfig: SetupProfileConfig;
  overviewFeed: OverviewCompletionFeed;
  onJumpToBracket: (bracketId: BracketId) => void;
  onNavigatePage: (page: PageId) => void;
}

const HERO_EMBLEM_SRC = new URL(
  '../assets/images/regenerated_image_1796649912170.png',
  import.meta.url
).href;

const COMPACT_RACIALS = [
  'Will to Survive (Stun Break)',
  'Perception (Stealth)',
  'Ruthless (+1% Crit)',
  'Human Spirit (+10% Spirit)',
] as const;

export function OverviewPage({
  bracketSummaries,
  overallUnlockedStats,
  activeBracket,
  setupConfig,
  overviewFeed,
  onJumpToBracket,
  onNavigatePage,
}: OverviewPageProps) {
  const [portraitError, setPortraitError] = useState(false);

  const activeBracketSummary =
    bracketSummaries.find((b) => b.id === activeBracket) ?? bracketSummaries[0];
  const activeBracketLabel = activeBracketSummary?.label ?? 'Lv. 1–5';
  const activeZoneFocus = activeBracketSummary?.zoneFocus ?? 'Northshire Valley';

  const sqw = computeSpellQueueWindow(setupConfig.pingMs);

  const ctaLabel = overviewFeed.isCurrentBracketComplete
    ? `${activeBracketLabel} 100% Complete — Next Tier`
    : overviewFeed.nextStepOrder
    ? `Resume Step ${String(overviewFeed.nextStepOrder).padStart(2, '0')}`
    : `Continue ${activeBracketLabel} Guide`;

  return (
    <div className="space-y-8 py-2">
      <section className={`${arcaneTheme.classes.arcaneCard} p-6 sm:p-8`}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#38BDF8]/50 bg-[#02040A] p-1 shadow-[0_8px_24px_rgba(2,4,10,0.75)]">
              {!portraitError ? (
                <img
                  src={HERO_EMBLEM_SRC}
                  alt="World of Warcraft: Forever emblem for Kinqxelyoz Kinqxelyoz"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#0F1D3D] text-[#38BDF8]">
                  <Shield className="h-8 w-8" aria-hidden="true" />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                World of Warcraft: Forever · PC (Nov 2026) · Client 1.60.1
              </p>

              <h1 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl [text-wrap:balance]">
                {characterProfile.characterName}
              </h1>

              <p className="text-xs font-medium text-[#CBD5E1]">
                <span className="text-[#38BDF8]">{characterProfile.faction}</span>
                <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
                <span>Human Paladin (Retribution)</span>
                <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
                <span>US Normal PvE</span>
                <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
                <span className="text-[#94A3B8]">Northshire Valley</span>
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {COMPACT_RACIALS.map((racial) => (
                  <span key={racial} className={arcaneTheme.classes.badgeSilver}>
                    {racial}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 border-t border-slate-400/15 pt-5 lg:items-end lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0 shrink-0">
            <div className="lg:text-right">
              <p className="text-xs font-medium text-[#94A3B8]">Current Stage</p>
              <p className="mt-0.5 font-display text-lg font-bold text-[#F8FAFC]">
                {activeBracketLabel}
              </p>
              <p className="text-xs text-[#38BDF8]">{activeZoneFocus}</p>
            </div>

            <button
              type="button"
              onClick={() => onJumpToBracket(activeBracket)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/65 bg-[#38BDF8]/15 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 hover:bg-[#38BDF8]/25 hover:border-[#38BDF8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section
        aria-label="Account and environment essentials"
        className="grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        <div className={`${arcaneTheme.classes.card} p-5`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <Gamepad2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <h2>Control &amp; Network</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('setup')}
              className="text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC] transition-colors rounded"
            >
              Setup →
            </button>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1]">
            {setupConfig.controllerMode === 'gamepad'
              ? 'GameSir Nova 2 Lite · Native UI (L4→Left, R4→A)'
              : 'Keyboard & Mouse Mode'}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
            {setupConfig.pingMs}ms Ping (SQW {sqw}ms) · Judgement Off-GCD
          </p>
        </div>

        <div className={`${arcaneTheme.classes.card} p-5`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <Compass className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <h2>Account Ruleset</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('lore')}
              className="text-xs font-medium text-[#8B5CF6] hover:text-[#C4B5FD] transition-colors rounded"
            >
              Chronicle →
            </button>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1]">
            Single Main · Permanent Lv. 60 (&quot;Year 1&quot;)
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
            Dual Spec Lv. 40 · Cooking (+5% XP) &amp; Camping 101
          </p>
        </div>

        <div className={`${arcaneTheme.classes.card} p-5`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <Layers className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
              <h2>Addons &amp; BG Schedule</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('setup')}
              className="text-xs font-medium text-[#34D399] hover:text-[#6EE7B7] transition-colors rounded"
            >
              Addons →
            </button>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1]">
            Questie &gt; OneForAll &gt; RareScanner ({overviewFeed.activeEssentialAddonsCount}/5 Extras ON)
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
            BGs: 10 WSG · 20 AB · 30 Darkspear · 51 AV
          </p>
        </div>
      </section>

      <div className="space-y-4">
        <ProgressionGraph
          bracketSummaries={bracketSummaries}
          overallUnlockedStats={overallUnlockedStats}
          activeBracketId={activeBracket}
          onSelectBracket={onJumpToBracket}
        />

        <section className={`${arcaneTheme.classes.card} p-5`}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
                Live Completion Results (Synced from Page 4)
              </p>
              {overviewFeed.isCurrentBracketComplete ? (
                <p className="mt-1 text-sm font-semibold text-[#34D399]">
                  All {activeBracketLabel} objectives complete — ready for the next level bracket!
                </p>
              ) : overviewFeed.nextStepTitle ? (
                <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                  Next Objective:{' '}
                  <span className="text-[#38BDF8]">
                    Step {String(overviewFeed.nextStepOrder).padStart(2, '0')} —{' '}
                    {overviewFeed.nextStepTitle}
                  </span>
                </p>
              ) : (
                <p className="mt-1 text-sm text-[#CBD5E1]">
                  Open Page 4 Completionist Guide to track steps.
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {overviewFeed.milestones.map((ms) => (
                <span
                  key={ms.id}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                    ms.achieved
                      ? 'border-[#34D399]/50 bg-[#34D399]/15 text-[#6EE7B7]'
                      : 'border-slate-700 bg-[#02040A] text-[#94A3B8]'
                  }`}
                >
                  {ms.achieved ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                  ) : (
                    <Circle className="h-3 w-3 text-slate-600" aria-hidden="true" />
                  )}
                  <span>{ms.label}</span>
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
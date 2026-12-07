import {
  AlertTriangle,
  Award,
  Check,
  Compass,
  Lock,
  MapPin,
  ShieldAlert,
  Sliders,
  Sparkles,
  Swords,
} from 'lucide-react';
import { BracketSummaryItem, ProgressionGraph } from '../components/ProgressionGraph';
import { SpoilerBracket } from '../components/SpoilerBracket';
import { completionistBrackets } from '../data/completionistBracketsData';
import { arcaneTheme } from '../theme/arcaneTheme';
import {
  BracketId,
  PageId,
  SetupProfileConfig,
  StepCategory,
} from '../types/chronicle';
import {
  computeSpellQueueWindow,
  derivePvpSetupSummary,
  deriveStepSetupAdaptations,
} from '../utils/chronicleLogic';

interface CompletionistGuidePageProps {
  activeBracket: BracketId;
  onSelectBracket: (bracketId: BracketId) => void;
  completedStepIds: string[];
  revealedSpoilers: BracketId[];
  onToggleStep: (stepId: string) => void;
  onUnlockSpoiler: (bracketId: BracketId) => void;
  onReSealSpoiler: (bracketId: BracketId) => void;
  bracketSummaries: BracketSummaryItem[];
  overallUnlockedStats: {
    total: number;
    completed: number;
    percent: number;
  };
  setupConfig: SetupProfileConfig;
  onNavigatePage: (page: PageId) => void;
}

const CATEGORY_LABELS: Record<StepCategory, string> = {
  setup: 'Setup Check',
  quest: 'Quest Route',
  'class-quest': 'Paladin Oath',
  'profession-stop': 'Profession Stop',
  'missable-drop': 'Missable Drop',
  'elite-warning': 'Elite Warning',
  breadcrumb: 'Breadcrumb & Audit',
  audit: 'Audit',
};

const ADAPTATION_STYLES = {
  cyan: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#7DD3FC]',
  violet: 'border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-[#C4B5FD]',
  emerald: 'border-[#34D399]/40 bg-[#34D399]/10 text-[#6EE7B7]',
  amber: 'border-amber-400/45 bg-amber-500/10 text-amber-200',
} as const;

export function CompletionistGuidePage({
  activeBracket,
  onSelectBracket,
  completedStepIds,
  revealedSpoilers,
  onToggleStep,
  onUnlockSpoiler,
  onReSealSpoiler,
  bracketSummaries,
  overallUnlockedStats,
  setupConfig,
  onNavigatePage,
}: CompletionistGuidePageProps) {
  const currentBracket =
    completionistBrackets.find((b) => b.id === activeBracket) ?? completionistBrackets[0];

  const isSealed =
    currentBracket.isSpoiler && !revealedSpoilers.includes(currentBracket.id);

  const currentCompletedCount = currentBracket.steps.filter((s) =>
    completedStepIds.includes(s.id)
  ).length;

  const sqw = computeSpellQueueWindow(setupConfig.pingMs);
  const pvpSetupReadiness = derivePvpSetupSummary(setupConfig);

  return (
    <div className="space-y-8">
      <ProgressionGraph
        bracketSummaries={bracketSummaries}
        overallUnlockedStats={overallUnlockedStats}
        activeBracketId={activeBracket}
        onSelectBracket={onSelectBracket}
        heading="Completionist Chronicle & Bracket Progress"
        subheading="Check off steps below to update your live milestones on Page 1 Overview."
      />

      <section className="rounded-xl border border-[#38BDF8]/30 bg-[#09132A]/90 px-5 py-3.5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Sliders className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
            <span className="font-semibold text-[#F8FAFC]">Synced from Page 2 Setup:</span>
            <span className={arcaneTheme.classes.badgeCyan}>
              {setupConfig.controllerMode === 'gamepad'
                ? 'GameSir Nova 2 Lite (Native UI)'
                : 'Keyboard & Mouse'}
            </span>
            <span className={arcaneTheme.classes.badgeArcane}>
              {setupConfig.pingMs}ms Ping (SQW {sqw}ms)
            </span>
            {setupConfig.useForeverQuestFilter && (
              <span className={arcaneTheme.classes.badgeSilver}>ForeverQuestFilter</span>
            )}
            {setupConfig.useSpokenStorylines && (
              <span className={arcaneTheme.classes.badgeSilver}>Spoken Storylines</span>
            )}
            {setupConfig.useForeverLootSparkles && (
              <span className={arcaneTheme.classes.badgeSilver}>Loot Sparkles</span>
            )}
            {setupConfig.useManners && (
              <span className={arcaneTheme.classes.badgeSilver}>Manners</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigatePage('setup')}
            className="self-start sm:self-auto text-xs font-semibold text-[#38BDF8] hover:text-[#7DD3FC] whitespace-nowrap shrink-0 transition-colors"
          >
            Edit in Setup Guide →
          </button>
        </div>
      </section>

      <section className={`${arcaneTheme.classes.card} p-4 sm:p-5`}>
        <div
          role="tablist"
          aria-label="Level bracket guides"
          className="flex flex-wrap items-center gap-1.5"
        >
          {completionistBrackets.map((bracket) => {
            const selected = bracket.id === currentBracket.id;
            const bracketSealed =
              bracket.isSpoiler && !revealedSpoilers.includes(bracket.id);

            return (
              <button
                key={bracket.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectBracket(bracket.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] tabular-nums ${
                  selected
                    ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#F8FAFC]'
                    : 'border-slate-400/20 bg-[#09132A] text-[#94A3B8] hover:border-[#8B5CF6]/50 hover:text-[#CBD5E1]'
                }`}
              >
                {bracketSealed && (
                  <Lock className="h-3 w-3 text-[#8B5CF6]" aria-hidden="true" />
                )}
                <span>{bracket.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label={`${currentBracket.label} walkthrough`}>
        <SpoilerBracket
          bracketId={currentBracket.id}
          bracketLabel={currentBracket.label}
          zoneFocus={currentBracket.zoneFocus}
          spoilerTeaser={currentBracket.spoilerTeaser}
          isSealed={isSealed}
          onUnlock={onUnlockSpoiler}
          onReSeal={currentBracket.isSpoiler ? onReSealSpoiler : undefined}
        >
          <div className="space-y-6">
            <div className={`${arcaneTheme.classes.arcaneCard} p-5 sm:p-6`}>
              <div className="flex flex-col gap-4 border-b border-slate-400/15 pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-mono text-[#38BDF8]">
                    Priority 1: Lore-Immersive Completionist Route (Lowest-Level Quests First)
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
                    {currentBracket.label} — {currentBracket.zoneFocus}
                  </h2>
                </div>

                {currentBracket.steps.length > 0 && (
                  <div className="text-right font-mono text-xs text-[#CBD5E1] tabular-nums">
                    <span className="text-[#38BDF8] font-semibold">
                      {currentCompletedCount} / {currentBracket.steps.length}
                    </span>{' '}
                    steps completed
                  </div>
                )}
              </div>

              {currentBracket.professionTargets.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-xs font-semibold text-[#FDE68A]">
                    Bracket Profession &amp; Future Prep Targets
                  </h3>
                  <ul className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-3">
                    {currentBracket.professionTargets.map((target, idx) => (
                      <li
                        key={idx}
                        className="rounded-lg border border-slate-400/15 bg-[#040814]/70 px-3 py-2 text-xs leading-relaxed text-[#CBD5E1]"
                      >
                        • {target}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {currentBracket.steps.length > 0 ? (
              <div className="space-y-4">
                {currentBracket.steps.map((step) => {
                  const checked = completedStepIds.includes(step.id);
                  const setupAdaptations = deriveStepSetupAdaptations(step.id, setupConfig);

                  return (
                    <article
                      key={step.id}
                      className={`rounded-xl border p-5 transition-colors ${
                        checked
                          ? 'border-[#34D399]/40 bg-[#09132A]/75'
                          : 'border-slate-400/20 bg-[#0F1D3D]/85'
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-3.5">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            aria-label={`Mark "${step.title}" as ${checked ? 'incomplete' : 'complete'}`}
                            onClick={() => onToggleStep(step.id)}
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                              checked
                                ? 'border-[#34D399] bg-[#34D399] text-[#02040A]'
                                : 'border-slate-400/40 bg-[#02040A] text-transparent hover:border-[#38BDF8]'
                            }`}
                          >
                            <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                          </button>

                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                              <span className="font-mono font-semibold text-[#38BDF8] tabular-nums">
                                Step {String(step.order + 1).padStart(2, '0')}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-[#CBD5E1]">
                                {CATEGORY_LABELS[step.category]}
                              </span>
                              {step.questLevel && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono tabular-nums">Lv. {step.questLevel}</span>
                                </>
                              )}
                              {step.isNewInForever && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1 font-medium text-[#7DD3FC]">
                                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                                    <span>New in Forever</span>
                                  </span>
                                </>
                              )}
                            </div>

                            <h3
                              className={`mt-1 font-display text-lg font-bold ${
                                checked ? 'text-[#CBD5E1]' : 'text-[#F8FAFC]'
                              }`}
                            >
                              {step.title}
                            </h3>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#94A3B8] sm:text-right">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                            <span>{step.zone}</span>
                          </span>
                          {step.coordinates && (
                            <span className="font-mono text-[#CBD5E1] tabular-nums">
                              ({step.coordinates})
                            </span>
                          )}
                        </div>
                      </div>

                      {step.npc && (
                        <p className="mt-2 pl-9 text-xs text-[#94A3B8]">
                          NPC: <span className="text-[#CBD5E1]">{step.npc}</span>
                        </p>
                      )}

                      <p className="mt-3 pl-9 text-sm italic leading-relaxed text-[#CBD5E1]/90">
                        {step.loreNotes}
                      </p>

                      <div className="mt-3.5 pl-9">
                        <ul className="space-y-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                          {step.instructions.map((line, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="font-mono text-xs text-[#38BDF8] mt-1">›</span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {setupAdaptations.length > 0 && (
                        <div className="mt-3.5 space-y-2 pl-9">
                          {setupAdaptations.map((adapt, aIdx) => (
                            <div
                              key={aIdx}
                              className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${ADAPTATION_STYLES[adapt.tone]}`}
                            >
                              <span className="font-mono font-bold mr-1.5">
                                [{adapt.badge}]
                              </span>
                              <span className="text-[#F8FAFC]/95">{adapt.message}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {(step.rewards || step.warnings || step.tipsAndTricks) && (
                        <div className="mt-4 space-y-2.5 pl-9">
                          {step.rewards && step.rewards.length > 0 && (
                            <div className="rounded-lg border border-[#34D399]/25 bg-[#040814]/65 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
                              <span className="inline-flex items-center gap-1.5 font-semibold text-[#34D399] mr-2">
                                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Rewards:</span>
                              </span>
                              <span>{step.rewards.join(' · ')}</span>
                            </div>
                          )}

                          {step.warnings &&
                            step.warnings.map((warning, wIdx) => (
                              <div
                                key={wIdx}
                                className="rounded-lg border border-[#F43F5E]/35 bg-[#F43F5E]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#FECDD3]"
                              >
                                <span className="inline-flex items-center gap-1.5 font-semibold text-[#FB7185] mr-1.5">
                                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Warning:</span>
                                </span>
                                <span>{warning}</span>
                              </div>
                            ))}

                          {step.tipsAndTricks &&
                            step.tipsAndTricks.map((tip, tIdx) => (
                              <div
                                key={tIdx}
                                className="rounded-lg border border-[#8B5CF6]/30 bg-[#09132A] px-3.5 py-2.5 text-xs leading-relaxed text-[#CBD5E1]"
                              >
                                <span className="inline-flex items-center gap-1.5 font-semibold text-[#C4B5FD] mr-1.5">
                                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Tactical Tip:</span>
                                </span>
                                <span>{tip}</span>
                              </div>
                            ))}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className={`${arcaneTheme.classes.card} p-6`}>
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-[#FDE68A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                      {currentBracket.label} Unlocked — Zone Frontier Summary
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                      {currentBracket.spoilerTeaser}
                    </p>
                    <p className="mt-2 text-xs text-[#94A3B8]">
                      Detailed step-by-step quest cards unlock as Kinqxelyoz advances past Northshire Valley into {currentBracket.zoneFocus}.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <section className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
              <div className="flex flex-col gap-2 border-b border-slate-400/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <Swords className="h-5 w-5 text-[#FDE68A]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                    Priority 2: Retribution Paladin PvP Advisory ({currentBracket.pvpAdvisory.levelRange})
                  </h3>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-[#CBD5E1]">
                    Tier: <strong className="text-[#38BDF8]">{currentBracket.pvpAdvisory.retPowerTier}</strong>
                  </span>
                  <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                  <span
                    className={
                      currentBracket.pvpAdvisory.shouldQueueNow
                        ? 'text-[#34D399]'
                        : 'text-[#FDE68A]'
                    }
                  >
                    {currentBracket.pvpAdvisory.shouldQueueNow ? 'Queue Ready' : 'Hold PvP Queue'}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <p className="text-xs font-mono text-[#94A3B8]">
                  Unlocked Battlegrounds:{' '}
                  <span className="text-[#CBD5E1]">
                    {currentBracket.pvpAdvisory.unlockedBGs.join(' · ')}
                  </span>
                </p>

                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  {currentBracket.pvpAdvisory.summary}
                </p>

                <div className="rounded-lg border border-[#38BDF8]/30 bg-[#040814]/70 p-4">
                  <h4 className="font-display text-xs font-semibold text-[#38BDF8]">
                    Active Setup PvP Readiness (Synced from Page 2)
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                    {pvpSetupReadiness.map((note, idx) => (
                      <li key={idx}>• {note}</li>
                    ))}
                  </ul>
                </div>

                {currentBracket.pvpAdvisory.futurePowerSpikes.length > 0 && (
                  <div className="rounded-lg border border-slate-400/15 bg-[#09132A] p-4">
                    <h4 className="font-display text-xs font-semibold text-[#FDE68A]">
                      Upcoming Retribution Power Spikes
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                      {currentBracket.pvpAdvisory.futurePowerSpikes.map((spike, sIdx) => (
                        <li key={sIdx}>• {spike}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          </div>
        </SpoilerBracket>
      </section>
    </div>
  );
}
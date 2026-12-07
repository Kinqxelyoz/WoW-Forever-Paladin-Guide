import { ArrowRight, CheckCircle2, Compass, Gamepad2, Layers, Shield, Sparkles, Wifi } from 'lucide-react';
import { useState } from 'react';
import { BracketSummaryItem, ProgressionGraph } from '../components/ProgressionGraph';
import { characterProfile } from '../data/characterData';
import { arcaneTheme } from '../theme/arcaneTheme';
import { BracketId, PageId } from '../types/chronicle';

interface OverviewPageProps {
  bracketSummaries: BracketSummaryItem[];
  overallUnlockedStats: {
    total: number;
    completed: number;
    percent: number;
  };
  activeBracket: BracketId;
  onJumpToBracket: (bracketId: BracketId) => void;
  onNavigatePage: (page: PageId) => void;
}

const PORTRAIT_SRC = '/src/assets/images/paladin_portrait_1796644550507.jpg';
const BANNER_SRC = '/src/assets/images/northshire_abbey_banner_1796644549553.jpg';

export function OverviewPage({
  bracketSummaries,
  overallUnlockedStats,
  activeBracket,
  onJumpToBracket,
  onNavigatePage,
}: OverviewPageProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [bannerError, setBannerError] = useState(false);

  return (
    <div className="space-y-8">
      {/* Character Dossier Hero */}
      <section className="relative overflow-hidden rounded-xl border border-slate-400/20 bg-[#09132A] shadow-[0_12px_40px_rgba(2,4,10,0.75)]">
        {/* Atmospheric Northshire Backdrop */}
        <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#040814]">
          {!bannerError ? (
            <img
              src={BANNER_SRC}
              alt="Northshire Abbey in Elwynn Forest at twilight"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="h-full w-full object-cover object-center opacity-75"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#09132A] via-[#0F1D3D] to-[#040814]" />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#09132A] via-[#09132A]/60 to-[#040814]/45"
          />
          <div className="absolute left-5 top-4 sm:left-8 sm:top-5">
            <p className="text-xs font-mono text-[#7DD3FC]">
              {characterProfile.gameTitle} · Launched {characterProfile.gameLaunchDate}
            </p>
          </div>
        </div>

        {/* Main Dossier Split */}
        <div className="relative -mt-16 px-5 pb-6 sm:px-8 sm:pb-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
              {/* Portrait */}
              <div className="h-32 w-32 sm:h-36 sm:w-36 shrink-0 overflow-hidden rounded-xl border-2 border-[#38BDF8]/50 bg-[#040814] shadow-[0_8px_28px_rgba(2,4,10,0.85)]">
                {!portraitError ? (
                  <img
                    src={PORTRAIT_SRC}
                    alt="Portrait of Kinqxelyoz Kinqxelyoz, Human Paladin"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#0F1D3D] text-[#38BDF8]">
                    <Shield className="h-10 w-10" aria-hidden="true" />
                    <span className="mt-1 font-display text-xs text-[#F8FAFC]">Kinqxelyoz</span>
                  </div>
                )}
              </div>

              {/* Character Identity */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#CBD5E1]">
                  <span className="text-[#38BDF8]">{characterProfile.faction}</span>
                  <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                  <span>{characterProfile.race} {characterProfile.className}</span>
                  <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                  <span>{characterProfile.ruleset}</span>
                  <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                  <span>{characterProfile.birthplace}</span>
                </div>

                <h1 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl lg:text-4xl [text-wrap:balance]">
                  {characterProfile.characterName}
                </h1>

                <p className="max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
                  {characterProfile.targetSpec} · {characterProfile.playstyle}
                </p>
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onJumpToBracket(activeBracket)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/60 bg-[#38BDF8]/15 px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:bg-[#38BDF8]/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <span>Open Completionist Route</span>
                <ArrowRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('lore')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-400/25 bg-[#0F1D3D] px-4 py-2.5 text-sm font-medium text-[#CBD5E1] hover:border-[#8B5CF6]/60 hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <Compass className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <span>Read Character Lore</span>
              </button>
            </div>
          </div>

          {/* Human Racials in WoW: Forever */}
          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-400/15 pt-5 sm:grid-cols-2 xl:grid-cols-4">
            {characterProfile.racials.map((racial) => (
              <div
                key={racial.name}
                className="rounded-lg border border-slate-400/15 bg-[#040814]/70 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-sm font-semibold text-[#F8FAFC]">
                    {racial.name}
                  </h2>
                  <span className="text-[11px] font-mono text-[#38BDF8]">
                    {racial.type}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                  {racial.effect}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Setup & Constraints Summary */}
      <section className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
        <div className="flex flex-col gap-3 border-b border-slate-400/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
              Hardware, Latency & Addon Constraints
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Core runtime parameters baked into every macro, CVar, and walkthrough step.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('setup')}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-[#8B5CF6]/45 bg-[#09132A] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <span>Configure Setup & Macros</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-400/15 bg-[#09132A]/80 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <Gamepad2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>Controller & Native Gamepad UI</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
              {characterProfile.hardwareConstraints.controller}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#FDE68A]/90">
              {characterProfile.hardwareConstraints.controllerLimitation}
            </p>
          </div>

          <div className="rounded-lg border border-slate-400/15 bg-[#09132A]/80 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <Sparkles className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span>Crossbar Architecture</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
              {characterProfile.hardwareConstraints.uiMode}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
              L4 mirrors D-Pad Left (Light Strike); R4 mirrors A (Jump) or D-Pad Right; zero external keyboard bindings.
            </p>
          </div>

          <div className="rounded-lg border border-slate-400/15 bg-[#09132A]/80 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <Wifi className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>Network Compensation</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
              {characterProfile.hardwareConstraints.networkLatency}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
              Calibrated with SpellQueueWindow 250ms, /startattack melee locks, and restored classic loot sparkles.
            </p>
          </div>

          <div className="rounded-lg border border-slate-400/15 bg-[#09132A]/80 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <Layers className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
              <span>Strict Addon Authority Hierarchy</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
              {characterProfile.hardwareConstraints.addonPriorityRule}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#34D399]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Narcissus_GamePad & QuestieTrace remain disabled to prevent taint.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Synced Progression Graph & Overall Checklist Summary */}
      <ProgressionGraph
        bracketSummaries={bracketSummaries}
        overallUnlockedStats={overallUnlockedStats}
        activeBracketId={activeBracket}
        onSelectBracket={onJumpToBracket}
      />
    </div>
  );
}

import { BookOpen, Compass, Shield, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { LoreTextRenderer } from '../components/LoreTerm';
import { kinqxelyozLoreProfile, warcraftForeverTimeline } from '../data/warcraftLoreData';
import { arcaneTheme } from '../theme/arcaneTheme';

type LoreTab = 'timeline' | 'character';

const PORTRAIT_SRC = new URL(
  '../assets/images/paladin_portrait_1796644550507.jpg',
  import.meta.url
).href;

export function WarcraftLorePage() {
  const [activeTab, setActiveTab] = useState<LoreTab>('timeline');
  const [portraitError, setPortraitError] = useState(false);

  return (
    <div className="space-y-8">
      {/* Header & 2 Clickable Tabs */}
      <section className={`${arcaneTheme.classes.arcaneCard} p-5 sm:p-6`}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-mono text-[#38BDF8]">
              World of Warcraft: Forever Continuity · Year 25 ADP Time Bubble
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              Warcraft Lore &amp; Kinqxelyoz Dossier
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1]">
              Hover or tap any dotted Arcane term below to inspect its cosmic, historical, or Paladin order context without leaving the chronicle.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Warcraft Lore sections"
            className="inline-flex rounded-lg border border-slate-400/20 bg-[#02040A] p-1 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'timeline'}
              onClick={() => setActiveTab('timeline')}
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                activeTab === 'timeline'
                  ? 'bg-[#0F1D3D] text-[#F8FAFC] border border-[#8B5CF6]/50'
                  : 'text-[#94A3B8] hover:text-[#CBD5E1]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Warcraft Timeline</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'character'}
              onClick={() => setActiveTab('character')}
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                activeTab === 'character'
                  ? 'bg-[#0F1D3D] text-[#F8FAFC] border border-[#8B5CF6]/50'
                  : 'text-[#94A3B8] hover:text-[#CBD5E1]'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5 text-[#FDE68A]" aria-hidden="true" />
              <span>Kinqxelyoz Kinqxelyoz</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tab 1: Warcraft Timeline */}
      {activeTab === 'timeline' && (
        <div role="tabpanel" aria-label="Warcraft Timeline" className="space-y-6">
          {warcraftForeverTimeline.map((era) => (
            <article
              key={era.id}
              className={`${arcaneTheme.classes.card} p-5 sm:p-7`}
            >
              <div className="flex flex-col gap-1 border-b border-slate-400/15 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-[#8B5CF6]">
                    {era.eraNumber}
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                    {era.title}
                  </h2>
                </div>
                <span className="text-xs font-mono text-[#94A3B8]">{era.timeframe}</span>
              </div>

              <div className="mt-4 max-w-3xl space-y-3.5 text-[15px] leading-relaxed text-[#CBD5E1]">
                {era.summaryParagraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>
                    <LoreTextRenderer text={paragraph} />
                  </p>
                ))}
              </div>

              {era.humanPaladinConnection && (
                <div className="mt-5 rounded-lg border border-[#38BDF8]/30 bg-[#09132A] p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FDE68A]">
                    <Shield className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>Human &amp; Paladin Lineage in This Era</span>
                  </div>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1]">
                    <LoreTextRenderer text={era.humanPaladinConnection} />
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Tab 2: Kinqxelyoz Kinqxelyoz */}
      {activeTab === 'character' && (
        <div role="tabpanel" aria-label="Kinqxelyoz Kinqxelyoz" className="space-y-6">
          {/* Biography Header */}
          <section className={`${arcaneTheme.classes.card} p-5 sm:p-7`}>
            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              <div className="h-44 w-44 shrink-0 overflow-hidden rounded-xl border border-[#38BDF8]/45 bg-[#040814]">
                {!portraitError ? (
                  <img
                    src={PORTRAIT_SRC}
                    alt="Kinqxelyoz Kinqxelyoz at Northshire Abbey"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#09132A] text-[#38BDF8]">
                    <Shield className="h-12 w-12" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                    {kinqxelyozLoreProfile.title}
                  </h2>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-[#38BDF8]">
                    {kinqxelyozLoreProfile.archetypeTraits.join(' · ')}
                  </p>
                </div>

                <div className="max-w-3xl space-y-3 text-[15px] leading-relaxed text-[#CBD5E1]">
                  {kinqxelyozLoreProfile.originStoryParagraphs.map((para, idx) => (
                    <p key={idx}>
                      <LoreTextRenderer text={para} />
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Human / Stormwind Lore & Paladin Calling */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
              <h3 className="font-display text-lg font-bold text-[#F8FAFC] border-b border-slate-400/15 pb-3">
                Humanity, Stormwind &amp; Northshire Lore
              </h3>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#CBD5E1]">
                {kinqxelyozLoreProfile.humanAndCityLoreParagraphs.map((para, idx) => (
                  <p key={idx}>
                    <LoreTextRenderer text={para} />
                  </p>
                ))}
              </div>
            </section>

            <section className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
              <h3 className="font-display text-lg font-bold text-[#F8FAFC] border-b border-slate-400/15 pb-3">
                The Oath of Paladinhood
              </h3>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#CBD5E1]">
                {kinqxelyozLoreProfile.paladinCallingParagraphs.map((para, idx) => (
                  <p key={idx}>
                    <LoreTextRenderer text={para} />
                  </p>
                ))}
              </div>
            </section>
          </div>

          {/* Core Life Goals */}
          <section className={`${arcaneTheme.classes.arcaneCard} p-5 sm:p-6`}>
            <div className="flex items-center gap-2 border-b border-slate-400/15 pb-3">
              <Compass className="h-5 w-5 text-[#FDE68A]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                The Three Pillars of Kinqxelyoz’s Purpose
              </h3>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {kinqxelyozLoreProfile.coreGoals.map((goal) => (
                <div
                  key={goal.id}
                  className="rounded-lg border border-slate-400/15 bg-[#040814]/75 p-4"
                >
                  <h4 className="font-display text-base font-semibold text-[#FDE68A]">
                    {goal.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {goal.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
import { AlertTriangle, CheckCircle2, Gamepad2, Layers, Search, Terminal, Wand2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CopyButton } from '../components/CopyButton';
import {
  consoleCommands,
  gamepadHardwarePlan,
  gamepadMappingRows,
  installedAddonConfigs,
  progressiveMacroTiers,
  recommendedExtraAddons,
} from '../data/setupGuideData';
import { arcaneTheme } from '../theme/arcaneTheme';
import { MacroTier } from '../types/chronicle';
import { filterAddonConfigs } from '../utils/chronicleLogic';

export function SetupGuidePage() {
  const [selectedTier, setSelectedTier] = useState<MacroTier['levelRange'] | 'ALL'>('1-10');
  const [addonCategory, setAddonCategory] = useState<string>('ALL');
  const [addonSearch, setAddonSearch] = useState<string>('');

  const visibleMacroTiers = useMemo(() => {
    if (selectedTier === 'ALL') return progressiveMacroTiers;
    return progressiveMacroTiers.filter((t) => t.levelRange === selectedTier);
  }, [selectedTier]);

  const filteredAddons = useMemo(
    () => filterAddonConfigs(installedAddonConfigs, addonCategory, addonSearch),
    [addonCategory, addonSearch]
  );

  const addonCategories = [
    'ALL',
    'Navigation & Quests',
    'Combat & UI',
    'Lore & Immersion',
    'Economy & Loot',
  ];

  return (
    <div className="space-y-8">
      {/* Page Header & Quick Anchor Nav */}
      <section className={`${arcaneTheme.classes.arcaneCard} p-5 sm:p-6`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-mono text-[#38BDF8]">
              Client 1.60.1 · GameSir Nova 2 Lite · ~150ms Ping Profile
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              Setup Guide: Controller, Console CVars, Macros & Addons
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1]">
              Every binding, slash command, progressive Paladin macro, and addon setting calibrated for zero-taint Native Gamepad play and clean overseas latency queueing.
            </p>
          </div>

          <nav aria-label="Setup guide sections" className="flex flex-wrap gap-2">
            <a
              href="#gamepad-mapping"
              className="rounded-lg border border-slate-400/20 bg-[#0F1D3D] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              (a) Gamepad Mapping
            </a>
            <a
              href="#console-cvars"
              className="rounded-lg border border-slate-400/20 bg-[#0F1D3D] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              (b) Latency & Sparkles
            </a>
            <a
              href="#paladin-macros"
              className="rounded-lg border border-slate-400/20 bg-[#0F1D3D] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              (c) Paladin Macros
            </a>
            <a
              href="#addon-matrix"
              className="rounded-lg border border-slate-400/20 bg-[#0F1D3D] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              (d) Addon Matrix
            </a>
          </nav>
        </div>
      </section>

      {/* (a) GameSir Nova 2 Lite + Native Gamepad UI Mapping & CVars */}
      <section id="gamepad-mapping" className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
        <div className="flex items-center gap-2.5 border-b border-slate-400/15 pb-4">
          <Gamepad2 className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
            (a) {gamepadHardwarePlan.controllerModel} + Native Gamepad UI Mapping
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-lg border border-slate-400/15 bg-[#09132A] p-4">
              <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                Connection & Trigger Locks
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                {gamepadHardwarePlan.connectionRecommendation}
              </p>
            </div>

            <div className="rounded-lg border border-[#8B5CF6]/35 bg-[#09132A] p-4 space-y-3">
              <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                L4 / R4 Back Paddle Non-Keyboard Mirrors
              </h3>
              {gamepadHardwarePlan.backPaddleMapping.map((item) => (
                <div key={item.paddle} className="border-t border-slate-400/15 pt-2.5 first:border-t-0 first:pt-0">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#38BDF8]">{item.paddle}</span>
                    <span className="font-mono text-[#FDE68A]">{item.mapToGamepadButton}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {item.reason}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-slate-400/15 bg-[#09132A] p-4">
              <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                In-Game Options Checklist
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#CBD5E1]">
                {gamepadHardwarePlan.inGameOptionsMenu.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-[#38BDF8] tabular-nums">{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-400/20 text-[#94A3B8]">
                  <th className="py-2.5 pr-3 font-semibold">Physical Input</th>
                  <th className="py-2.5 pr-3 font-semibold">Layer</th>
                  <th className="py-2.5 pr-3 font-semibold">Assigned Binding</th>
                  <th className="py-2.5 font-semibold">Constraint / Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-400/10">
                {gamepadMappingRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#09132A]/70 transition-colors">
                    <td className="py-3 pr-3 font-mono font-semibold text-[#F8FAFC] whitespace-nowrap">
                      {row.physicalInput}
                    </td>
                    <td className="py-3 pr-3 text-[#38BDF8] whitespace-nowrap">{row.layer}</td>
                    <td className="py-3 pr-3 font-medium text-[#CBD5E1]">{row.binding}</td>
                    <td className="py-3 text-[#94A3B8] leading-relaxed">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* (b) 150ms Latency & Loot Sparkles Console Commands */}
      <section id="console-cvars" className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
        <div className="flex items-center gap-2.5 border-b border-slate-400/15 pb-4">
          <Terminal className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
            (b) 150ms Latency & Loot Sparkles Console Commands
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {consoleCommands.map((cmd) => (
            <div
              key={cmd.id}
              className="flex flex-col justify-between rounded-lg border border-slate-400/15 bg-[#09132A] p-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                    {cmd.title}
                  </h3>
                  <CopyButton text={cmd.commandBlock} label={cmd.title} />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{cmd.purpose}</p>
              </div>

              <pre
                className={`${arcaneTheme.classes.obsidianBox} mt-3 overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-[#7DD3FC]`}
              >
                <code>{cmd.commandBlock}</code>
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* (c) Progressive Paladin Macros by 10-Level Tiers */}
      <section id="paladin-macros" className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
        <div className="flex flex-col gap-4 border-b border-slate-400/15 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2.5">
            <Wand2 className="h-5 w-5 text-[#FDE68A]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
              (c) Progressive Paladin Macros by 10-Level Tiers
            </h2>
          </div>

          <div role="tablist" aria-label="Paladin macro level tiers" className="flex flex-wrap gap-1.5">
            {progressiveMacroTiers.map((tier) => {
              const active = selectedTier === tier.levelRange;
              return (
                <button
                  key={tier.levelRange}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTier(tier.levelRange)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-mono font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] tabular-nums ${
                    active
                      ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#F8FAFC]'
                      : 'border-slate-400/20 bg-[#09132A] text-[#94A3B8] hover:text-[#CBD5E1]'
                  }`}
                >
                  Lv. {tier.levelRange}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={selectedTier === 'ALL'}
              onClick={() => setSelectedTier('ALL')}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                selectedTier === 'ALL'
                  ? 'border-[#8B5CF6] bg-[#8B5CF6]/25 text-[#F8FAFC]'
                  : 'border-slate-400/20 bg-[#09132A] text-[#94A3B8] hover:text-[#CBD5E1]'
              }`}
            >
              All Tiers
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-6">
          {visibleMacroTiers.map((tier) => (
            <div key={tier.levelRange} className="space-y-4">
              <div className="rounded-lg border border-[#8B5CF6]/30 bg-[#09132A] p-4">
                <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                  Level {tier.levelRange} Unlocks & Rotation Summary
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                  {tier.unlockSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {tier.macros.map((macro) => (
                  <div
                    key={macro.id}
                    className="flex flex-col justify-between rounded-lg border border-slate-400/15 bg-[#09132A]/90 p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                            {macro.name}
                          </h4>
                          <p className="mt-1 text-xs font-mono text-[#38BDF8] tabular-nums">
                            Slot: {macro.gamepadSlot} · Unlocks Lv. {macro.unlockedAtLevel}
                          </p>
                        </div>
                        <CopyButton text={macro.code} label={macro.name} />
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1]">
                        {macro.explanation}
                      </p>

                      {macro.futureNote && (
                        <p className="mt-2 text-xs leading-relaxed text-[#FDE68A]/90">
                          Note: {macro.futureNote}
                        </p>
                      )}
                    </div>

                    <pre
                      className={`${arcaneTheme.classes.obsidianBox} mt-3 overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-[#C4B5FD]`}
                    >
                      <code>{macro.code}</code>
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* (d) Recommended Addons & Anti-Overlap Configuration Matrix */}
      <section id="addon-matrix" className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
        <div className="flex flex-col gap-4 border-b border-slate-400/15 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-[#34D399]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                (d) Recommended Addons & Anti-Overlap Matrix
              </h2>
            </div>
            <p className="mt-1.5 text-sm text-[#CBD5E1]">
              Strict Hierarchy: <strong className="text-[#38BDF8]">1. Questie</strong> &gt;{' '}
              <strong className="text-[#8B5CF6]">2. OneForAll</strong> &gt;{' '}
              <strong className="text-[#FDE68A]">3. RareScanner</strong>
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label className="relative block">
              <span className="sr-only">Filter addons by keyword</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={addonSearch}
                onChange={(e) => setAddonSearch(e.target.value)}
                placeholder="Search addon or rule..."
                className="w-full sm:w-56 rounded-lg border border-slate-400/25 bg-[#02040A] py-1.5 pl-8 pr-3 text-xs text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#38BDF8] focus:outline-none"
              />
            </label>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {addonCategories.map((cat) => {
            const active = addonCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setAddonCategory(cat)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#F8FAFC]'
                    : 'border-slate-400/20 bg-[#09132A] text-[#94A3B8] hover:text-[#CBD5E1]'
                }`}
              >
                {cat === 'ALL' ? 'All Categories' : cat}
              </button>
            );
          })}
        </div>

        {/* Recommended Extra Addons */}
        <div className="mt-5">
          <h3 className="font-display text-sm font-semibold text-[#F8FAFC] mb-3">
            Recommended Forever Additions
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {recommendedExtraAddons.map((addon) => (
              <div
                key={addon.addonName}
                className="rounded-lg border border-[#34D399]/30 bg-[#09132A] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                    {addon.addonName}
                  </h4>
                  <span className="text-[11px] font-mono text-[#34D399] shrink-0">Add</span>
                </div>
                <p className="mt-1.5 text-xs text-[#94A3B8]">
                  Overlaps: {addon.overlapsWith.join(', ')}
                </p>
                <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[#CBD5E1]">
                  {addon.settingsInstructions.map((inst, i) => (
                    <li key={i}>• {inst}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Complete Installed Addons Anti-Overlap Matrix */}
        <div className="mt-6 space-y-3">
          <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
            Installed Addon Anti-Overlap Configuration ({filteredAddons.length})
          </h3>

          {filteredAddons.length === 0 ? (
            <div className="rounded-lg border border-slate-400/20 bg-[#09132A] p-6 text-center text-sm text-[#94A3B8]">
              No addon configuration rules matched "{addonSearch}".
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAddons.map((addon) => (
                <div
                  key={addon.addonName}
                  className="rounded-lg border border-slate-400/20 bg-[#09132A] p-4"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      {addon.priorityRank && (
                        <span className="font-mono text-xs font-bold text-[#38BDF8] tabular-nums">
                          Priority #{addon.priorityRank}
                        </span>
                      )}
                      <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                        {addon.addonName}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-[#94A3B8]">{addon.category}</span>
                      <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                      {addon.status === 'enabled' ? (
                        <span className="inline-flex items-center gap-1 font-medium text-[#34D399]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Enabled</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-medium text-[#F43F5E]">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Disabled</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-1.5 text-xs text-[#94A3B8]">
                    Overlaps with: <span className="text-[#CBD5E1]">{addon.overlapsWith.join(' · ')}</span>
                  </p>

                  <ul className="mt-3 space-y-1.5 border-t border-slate-400/15 pt-3 text-xs leading-relaxed text-[#CBD5E1]">
                    {addon.settingsInstructions.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-[#8B5CF6]">-</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

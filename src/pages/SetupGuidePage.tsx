import {
  AlertTriangle,
  ArrowRight,
  Ban,
  Check,
  CheckCircle2,
  Gamepad2,
  Keyboard,
  Layers,
  Lightbulb,
  RotateCcw,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Terminal,
  Wand2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CopyButton } from '../components/CopyButton';
import {
  consoleCommands,
  doNotInstallBlacklist,
  gamepadHardwarePlan,
  gamepadMappingRows,
  installedAddonConfigs,
  progressiveMacroTiers,
  recommendedExtraAddons,
} from '../data/setupGuideData';
import { arcaneTheme } from '../theme/arcaneTheme';
import {
  AddonTooltipGuide,
  MacroTier,
  PageId,
  SealTrackerChoice,
  SetupProfileConfig,
} from '../types/chronicle';
import { computeSpellQueueWindow, filterAddonConfigs } from '../utils/chronicleLogic';

interface SetupGuidePageProps {
  setupConfig: SetupProfileConfig;
  onUpdateSetupConfig: (patch: Partial<SetupProfileConfig>) => void;
  onResetSetupConfig: () => void;
  onNavigatePage: (page: PageId) => void;
}

function SetupTooltipPill({ guide }: { guide: AddonTooltipGuide }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const styleMap = {
    settings: {
      Icon: Sliders,
      pill: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#7DD3FC] hover:border-[#38BDF8] hover:bg-[#38BDF8]/20',
      accent: 'text-[#38BDF8]',
      border: 'border-[#38BDF8]/55',
    },
    tips: {
      Icon: Lightbulb,
      pill: 'border-[#FDE68A]/40 bg-[#FDE68A]/10 text-[#FDE68A] hover:border-[#FDE68A] hover:bg-[#FDE68A]/20',
      accent: 'text-[#FDE68A]',
      border: 'border-[#FDE68A]/55',
    },
    'anti-overlap': {
      Icon: ShieldCheck,
      pill: 'border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-[#C4B5FD] hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/25',
      accent: 'text-[#C4B5FD]',
      border: 'border-[#8B5CF6]/60',
    },
  }[guide.kind];

  const Icon = styleMap.Icon;

  return (
    <span
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-full border border-dashed px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${styleMap.pill}`}
      >
        <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{guide.pillLabel}</span>
      </button>

      {open && (
        <span
          role="tooltip"
          className={`absolute left-0 top-full z-40 mt-2 block w-72 sm:w-80 rounded-xl border ${styleMap.border} bg-[#02040A]/98 p-3.5 text-left shadow-[0_14px_40px_rgba(2,4,10,0.92)] backdrop-blur-md`}
        >
          <span className="flex items-start justify-between gap-2 border-b border-slate-700/70 pb-2">
            <span className={`font-display text-xs font-bold ${styleMap.accent}`}>
              {guide.title}
            </span>
            <button
              type="button"
              aria-label="Close tooltip"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
              }}
              className="rounded p-0.5 text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </span>

          {guide.slashCommands && guide.slashCommands.length > 0 && (
            <span className="mt-2 flex flex-wrap gap-1.5">
              {guide.slashCommands.map((cmd) => (
                <code
                  key={cmd}
                  className="rounded border border-slate-700 bg-[#09132A] px-1.5 py-0.5 font-mono text-[10px] text-[#38BDF8]"
                >
                  {cmd}
                </code>
              ))}
            </span>
          )}

          <ul className="mt-2.5 space-y-1.5 text-[11px] leading-relaxed text-[#CBD5E1]">
            {guide.bullets.map((line, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className={`font-mono ${styleMap.accent}`}>•</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </span>
      )}
    </span>
  );
}

export function SetupGuidePage({
  setupConfig,
  onUpdateSetupConfig,
  onResetSetupConfig,
  onNavigatePage,
}: SetupGuidePageProps) {
  const [selectedTier, setSelectedTier] = useState<MacroTier['levelRange'] | 'ALL'>('1-10');
  const [addonCategory, setAddonCategory] = useState<string>('ALL');
  const [addonSearch, setAddonSearch] = useState<string>('');

  const dynamicSqw = computeSpellQueueWindow(setupConfig.pingMs);

  const dynamicConsoleCommands = useMemo(() => {
    return consoleCommands.map((cmd) => {
      if (cmd.id !== 'latency-150ms') return cmd;
      return {
        ...cmd,
        title: `${setupConfig.pingMs}ms Ping Spell Queue & QoL Tweaks (Live)`,
        commandBlock: `/console SpellQueueWindow ${dynamicSqw}\n/console autoLootDefault 1\n/console Sound_EnableErrorSpeech 0\n/console InstantQuestText 1`,
        purpose: `Calculated dynamically from your Setup Profile: ${setupConfig.pingMs}ms ping + 100ms = ${dynamicSqw}ms SpellQueueWindow (verify in-game via /dump GetCVar("SpellQueueWindow")).`,
      };
    });
  }, [setupConfig.pingMs, dynamicSqw]);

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

  const essentialAddonToggles: {
    key: keyof Pick<
      SetupProfileConfig,
      | 'useForeverQuestFilter'
      | 'useSpokenStorylines'
      | 'useForeverLootSparkles'
      | 'useManners'
    >;
    label: string;
    effect: string;
  }[] = [
    {
      key: 'useForeverQuestFilter',
      label: 'ForeverQuestFilter',
      effect: 'Adds Accept-Ready pre-exit sweep to Page 4',
    },
    {
      key: 'useSpokenStorylines',
      label: 'Spoken Storylines',
      effect: 'Adds /sps focus storyline cues to Page 4',
    },
    {
      key: 'useForeverLootSparkles',
      label: 'Forever Loot Sparkles',
      effect: 'Removes manual CVar warnings on crate steps',
    },
    {
      key: 'useManners',
      label: 'Manners',
      effect: 'Enables 1-tap party Blessing cues in Page 4 & PvP',
    },
  ];

  return (
    <div className="space-y-8">
      <section className={`${arcaneTheme.classes.arcaneCard} p-5 sm:p-6`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-mono text-[#38BDF8]">
              Client 1.60.1 · Synced Live to Page 4 Walkthrough &amp; Page 1 Overview
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              Setup Guide: Controller, Console CVars, Macros &amp; Addons
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1]">
              Toggle your active hardware, latency, and installed addons below — Page 4 automatically adapts step-by-step instructions and PvP advisories to match your exact setup.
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
              (b) Latency &amp; Sparkles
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
              (d) Addons &amp; Tooltips
            </a>
          </nav>
        </div>

        <div className="mt-6 rounded-xl border border-[#38BDF8]/35 bg-[#02040A]/85 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h2 className="font-display text-sm font-bold text-[#F8FAFC]">
                Active Setup Profile (Directly Shapes Page 4 Walkthrough &amp; Overview)
              </h2>
              <p className="text-[11px] text-[#94A3B8]">
                Saved automatically in browser storage. Changes apply immediately when viewing Completionist Guide.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onResetSetupConfig}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#09132A] px-2.5 py-1.5 text-[11px] font-medium text-[#CBD5E1] hover:border-[#8B5CF6] hover:text-white transition-colors"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('guide')}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#38BDF8]/60 bg-[#38BDF8]/15 px-3 py-1.5 text-[11px] font-semibold text-[#F8FAFC] hover:bg-[#38BDF8]/25 transition-colors"
              >
                <span>See Adapted Page 4</span>
                <ArrowRight className="h-3 w-3 text-[#38BDF8]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <div>
                <p className="text-[11px] font-semibold text-[#94A3B8] mb-1.5">
                  Control Mode
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSetupConfig({ controllerMode: 'gamepad' })}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      setupConfig.controllerMode === 'gamepad'
                        ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#F8FAFC]'
                        : 'border-slate-700 bg-[#09132A] text-[#94A3B8] hover:text-[#CBD5E1]'
                    }`}
                  >
                    <Gamepad2 className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>GameSir Nova 2 Lite</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSetupConfig({ controllerMode: 'keyboard' })}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      setupConfig.controllerMode === 'keyboard'
                        ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#F8FAFC]'
                        : 'border-slate-700 bg-[#09132A] text-[#94A3B8] hover:text-[#CBD5E1]'
                    }`}
                  >
                    <Keyboard className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    <span>Keyboard &amp; Mouse</span>
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="font-semibold text-[#94A3B8]">
                    Realm Ping ({setupConfig.pingMs}ms)
                  </span>
                  <span className="font-mono text-[#38BDF8]">
                    SpellQueueWindow = {dynamicSqw}ms
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[50, 100, 150, 200, 250].map((ms) => (
                    <button
                      key={ms}
                      type="button"
                      onClick={() => onUpdateSetupConfig({ pingMs: ms })}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] tabular-nums transition-colors ${
                        setupConfig.pingMs === ms
                          ? 'border-[#8B5CF6] bg-[#8B5CF6]/25 text-[#F8FAFC]'
                          : 'border-slate-700 bg-[#09132A] text-[#94A3B8] hover:text-[#CBD5E1]'
                      }`}
                    >
                      {ms}ms
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              <p className="text-[11px] font-semibold text-[#94A3B8]">
                Active Essential Additions (Drives Page 4 Tips &amp; Warnings)
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {essentialAddonToggles.map((item) => {
                  const active = setupConfig[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="checkbox"
                      aria-checked={active}
                      onClick={() => onUpdateSetupConfig({ [item.key]: !active })}
                      className={`flex items-start gap-2.5 rounded-lg border p-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#34D399]/50 bg-[#09132A]'
                          : 'border-slate-800 bg-[#040814] opacity-75'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          active
                            ? 'border-[#34D399] bg-[#34D399] text-[#02040A]'
                            : 'border-slate-600 bg-[#02040A] text-transparent'
                        }`}
                      >
                        <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold text-[#F8FAFC]">
                          {item.label}
                        </span>
                        <span className="block text-[10px] leading-snug text-[#94A3B8]">
                          {item.effect}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="text-[11px] font-semibold text-[#94A3B8]">Seal Tracker:</span>
                {(
                  [
                    { id: 'seal-cooldowns', label: 'Forever Pally Seal Cooldowns' },
                    { id: 'unsealed-wrath', label: 'Unsealed Wrath Tracker (Lv.40)' },
                    { id: 'built-in-only', label: 'Built-in Only' },
                  ] as { id: SealTrackerChoice; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateSetupConfig({ sealTracker: opt.id })}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      setupConfig.sealTracker === opt.id
                        ? 'border-[#FDE68A]/70 bg-[#FDE68A]/15 text-[#FDE68A]'
                        : 'border-slate-700 bg-[#09132A] text-[#94A3B8] hover:text-[#CBD5E1]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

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
                Connection &amp; Trigger Locks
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
                <div
                  key={item.paddle}
                  className="border-t border-slate-400/15 pt-2.5 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#38BDF8]">{item.paddle}</span>
                    <span className="font-mono text-[#FDE68A]">{item.mapToGamepadButton}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{item.reason}</p>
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

      <section id="console-cvars" className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
        <div className="flex items-center gap-2.5 border-b border-slate-400/15 pb-4">
          <Terminal className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
            (b) {setupConfig.pingMs}ms Latency &amp; Loot Sparkles Console Commands
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {dynamicConsoleCommands.map((cmd) => (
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
                  Level {tier.levelRange} Unlocks &amp; Rotation Summary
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

      <section id="addon-matrix" className={`${arcaneTheme.classes.card} p-5 sm:p-6`}>
        <div className="flex flex-col gap-4 border-b border-slate-400/15 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-[#34D399]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                (d) Essential Addon Recommendations &amp; Interactive Tooltip Guide
              </h2>
            </div>
            <p className="mt-1.5 text-sm text-[#CBD5E1]">
              Strict Hierarchy: <strong className="text-[#38BDF8]">1. Questie</strong> &gt;{' '}
              <strong className="text-[#8B5CF6]">2. OneForAll</strong> &gt;{' '}
              <strong className="text-[#FDE68A]">3. RareScanner</strong> · Hover or tap any dashed pill for settings, tips &amp; anti-overlap rules.
            </p>
          </div>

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

        <div className="mt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#F8FAFC]">
              <Sparkles className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
              <span>5 Truly Essential Additions Tailored for Kinqxelyoz (Zero Bloat)</span>
            </h3>
            <span className="text-[11px] font-mono text-[#34D399]">
              Hover / tap pills for exact setup &amp; tricks
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
            {recommendedExtraAddons.map((addon) => (
              <div
                key={addon.addonName}
                className="flex flex-col justify-between rounded-xl border border-[#34D399]/35 bg-[#09132A] p-4"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                      {addon.addonName}
                    </h4>
                    <span className="rounded-full border border-[#34D399]/40 bg-[#34D399]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#6EE7B7] shrink-0">
                      {addon.installTiming ?? 'Add'}
                    </span>
                  </div>

                  {addon.whyEssential && (
                    <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                      {addon.whyEssential}
                    </p>
                  )}

                  <p className="mt-1.5 text-[11px] text-[#94A3B8]">
                    Zero-Overlap: <span className="text-[#CBD5E1]">{addon.overlapsWith.join(', ')}</span>
                  </p>
                </div>

                {addon.tooltipGuides && addon.tooltipGuides.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-2 border-t border-slate-400/15 pt-3">
                    {addon.tooltipGuides.map((guide) => (
                      <SetupTooltipPill key={guide.id} guide={guide} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#F43F5E]/30 bg-[#02040A]/85 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#FB7185]">
            <Ban className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Do NOT Install (Already Covered — Prevents Conflicts &amp; Bloat)</span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {doNotInstallBlacklist.map((item) => (
              <div
                key={item.skipName}
                className="rounded-lg border border-slate-800 bg-[#09132A]/70 p-3 text-xs"
              >
                <p className="font-semibold text-[#FECDD3]">{item.skipName}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#38BDF8]">
                  Covered by: {item.alreadyCoveredBy}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#94A3B8]">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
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
                {cat === 'ALL' ? 'All Installed Categories' : cat}
              </button>
            );
          })}
        </div>

        <div className="mt-4 space-y-3">
          <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
            Your Installed Addon Configuration &amp; Tooltip Guides ({filteredAddons.length})
          </h3>

          {filteredAddons.length === 0 ? (
            <div className="rounded-lg border border-slate-400/20 bg-[#09132A] p-6 text-center text-sm text-[#94A3B8]">
              No addon configuration rules matched &quot;{addonSearch}&quot;.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {filteredAddons.map((addon) => (
                <div
                  key={addon.addonName}
                  className="flex flex-col justify-between rounded-lg border border-slate-400/20 bg-[#09132A] p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {addon.priorityRank && (
                          <span className="font-mono text-xs font-bold text-[#38BDF8] tabular-nums">
                            #{addon.priorityRank}
                          </span>
                        )}
                        <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                          {addon.addonName}
                        </h4>
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px]">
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

                    <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                      {addon.settingsInstructions[0]}
                    </p>

                    <p className="mt-1.5 text-[11px] text-[#94A3B8]">
                      Overlaps: <span className="text-[#CBD5E1]">{addon.overlapsWith.join(' · ')}</span>
                    </p>
                  </div>

                  {addon.tooltipGuides && addon.tooltipGuides.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-400/15 pt-3">
                      {addon.tooltipGuides.map((guide) => (
                        <SetupTooltipPill key={guide.id} guide={guide} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
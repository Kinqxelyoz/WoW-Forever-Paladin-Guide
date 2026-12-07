import { Eye, Lock } from 'lucide-react';
import { ReactNode } from 'react';
import { arcaneTheme } from '../theme/arcaneTheme';
import { BracketId } from '../types/chronicle';

interface SpoilerBracketProps {
  bracketId: BracketId;
  bracketLabel: string;
  zoneFocus: string;
  spoilerTeaser: string;
  isSealed: boolean;
  onUnlock: (bracketId: BracketId) => void;
  onReSeal?: (bracketId: BracketId) => void;
  children: ReactNode;
}

export function SpoilerBracket({
  bracketId,
  bracketLabel,
  zoneFocus,
  spoilerTeaser,
  isSealed,
  onUnlock,
  onReSeal,
  children,
}: SpoilerBracketProps) {
  if (isSealed) {
    return (
      <div
        data-testid={`spoiler-gate-${bracketId}`}
        className={`${arcaneTheme.classes.obsidianBox} border-[#8B5CF6]/45 p-6 sm:p-10 text-center shadow-[0_0_32px_rgba(2,4,10,0.85)]`}
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#8B5CF6]/50 bg-[#09132A] text-[#8B5CF6]">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>

        <p className="mt-4 text-xs font-mono text-[#8B5CF6]">
          Obsidian Arcane Spoiler Seal
        </p>

        <h3 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
          {bracketLabel} — Future Chronicle Sealed
        </h3>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#CBD5E1]">
          {spoilerTeaser}
        </p>

        <div className="mt-6 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => onUnlock(bracketId)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#8B5CF6]/70 bg-[#8B5CF6]/20 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:bg-[#8B5CF6]/35 hover:border-[#38BDF8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <Eye className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            <span>Unlock {bracketLabel} Spoiler Bracket</span>
          </button>
          <span className="text-xs text-[#94A3B8]">
            Keep sealed until Kinqxelyoz reaches {bracketLabel}. Unlocked brackets persist in your browser.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div>
      {onReSeal && (
        <div className="mb-4 flex items-center justify-between gap-4 rounded-lg border border-[#8B5CF6]/30 bg-[#02040A] px-4 py-2.5 text-xs">
          <span className="text-[#CBD5E1]">
            Spoiler Seal Unlocked for <strong className="text-[#F8FAFC]">{bracketLabel}</strong> ({zoneFocus})
          </span>
          <button
            type="button"
            onClick={() => onReSeal(bracketId)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#09132A] px-3 py-1.5 font-medium text-[#CBD5E1] hover:border-[#8B5CF6]/60 hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <Lock className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            <span>Re-seal Spoiler</span>
          </button>
        </div>
      )}
      {children}
    </div>
  );
}
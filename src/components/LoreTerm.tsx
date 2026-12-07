import { BookOpen, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { loreDictionary } from '../data/loreDictionary';
import { parseLoreSegments } from '../utils/chronicleLogic';

interface LoreTermProps {
  termKey: string;
}

export function LoreTerm({ termKey }: LoreTermProps) {
  const entry = loreDictionary[termKey];
  const [hoverOpen, setHoverOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();

  const open = hoverOpen || pinnedOpen;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHoverOpen(false);
        setPinnedOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setHoverOpen(false);
        setPinnedOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  if (!entry) {
    return <span className="font-medium text-[#38BDF8]">{termKey}</span>;
  }

  return (
    <span
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={() => setHoverOpen(true)}
      onMouseLeave={() => setHoverOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onClick={() => {
          if (pinnedOpen) {
            setPinnedOpen(false);
            setHoverOpen(false);
          } else {
            setPinnedOpen(true);
          }
        }}
        className="inline items-center font-semibold text-[#38BDF8] underline decoration-[#8B5CF6]/70 decoration-dotted underline-offset-4 hover:text-[#FDE68A] hover:decoration-[#38BDF8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-sm"
      >
        {entry.term}
      </button>

      {open && (
        <span
          id={tooltipId}
          role="dialog"
          aria-label={`${entry.term} lore definition`}
          className="absolute left-0 top-full z-50 mt-2 block w-72 sm:w-80 rounded-xl border border-[#8B5CF6]/65 bg-[#02040A] p-4 text-left shadow-[0_16px_44px_rgba(2,4,10,0.96)]"
        >
          <span className="flex items-start justify-between gap-2 border-b border-slate-700/60 pb-2">
            <span className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 text-[#8B5CF6] shrink-0" aria-hidden="true" />
              <span className="font-display text-sm font-bold text-[#F8FAFC]">
                {entry.term}
              </span>
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setHoverOpen(false);
                setPinnedOpen(false);
              }}
              aria-label={`Close ${entry.term} lore tooltip`}
              className="rounded p-0.5 text-[#94A3B8] hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </span>

          <span className="mt-1.5 block text-[11px] font-mono text-[#38BDF8]">
            {entry.category}
          </span>
          <span className="mt-1.5 block text-xs font-medium leading-relaxed text-[#F8FAFC]">
            {entry.shortDefinition}
          </span>
          <span className="mt-1.5 block text-xs leading-relaxed text-[#CBD5E1]">
            {entry.loreContext}
          </span>
        </span>
      )}
    </span>
  );
}

export function LoreTextRenderer({ text }: { text: string }) {
  const segments = parseLoreSegments(text);
  return (
    <>
      {segments.map((segment, index) =>
        segment.type === 'term' ? (
          <LoreTerm key={`${segment.key}-${index}`} termKey={segment.key} />
        ) : (
          <span key={`txt-${index}`}>{segment.value}</span>
        )
      )}
    </>
  );
}

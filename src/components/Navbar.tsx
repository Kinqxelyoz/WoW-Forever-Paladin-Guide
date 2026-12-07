import { Menu, Shield, X } from 'lucide-react';
import { useState } from 'react';
import { BracketId, PageId } from '../types/chronicle';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  activeBracketLabel: string;
  activeBracketId: BracketId;
  overallPercent: number;
  onJumpToActiveBracket: (bracketId: BracketId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'setup', label: 'Setup Guide' },
  { id: 'lore', label: 'Warcraft Lore' },
  { id: 'guide', label: 'Completionist Guide' },
];

export function Navbar({
  activePage,
  onNavigate,
  activeBracketLabel,
  activeBracketId,
  overallPercent,
  onJumpToActiveBracket,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-400/20 bg-[#040814]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelectPage('overview')}
          className="inline-flex items-center gap-2.5 text-left font-display text-base font-bold tracking-wide text-[#F8FAFC] whitespace-nowrap shrink-0 hover:text-[#38BDF8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-md px-1 py-0.5"
        >
          <Shield className="h-5 w-5 text-[#38BDF8] shrink-0" aria-hidden="true" />
          <span>Kinqxelyoz Chronicle</span>
        </button>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-sm ${
                  isActive
                    ? 'text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#CBD5E1]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-3 h-0.5 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onJumpToActiveBracket(activeBracketId);
              setMobileOpen(false);
            }}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-[#8B5CF6]/50 bg-[#09132A] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 hover:border-[#38BDF8]/70 hover:bg-[#0F1D3D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] tabular-nums"
          >
            <span>{activeBracketLabel}</span>
            <span aria-hidden="true" className="text-[#94A3B8]">·</span>
            <span className="text-[#38BDF8]">{overallPercent}%</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-400/25 bg-[#09132A] p-2 text-[#CBD5E1] hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-400/20 bg-[#09132A] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-left transition-colors ${
                    isActive
                      ? 'bg-[#0F1D3D] text-[#F8FAFC] border border-[#8B5CF6]/40'
                      : 'text-[#CBD5E1] hover:bg-[#0F1D3D]/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'guide' && (
                    <span className="text-xs font-mono text-[#38BDF8] tabular-nums">
                      {overallPercent}%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

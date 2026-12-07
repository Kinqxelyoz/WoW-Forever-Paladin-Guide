import { Navbar } from './components/Navbar';
import { completionistBrackets } from './data/completionistBracketsData';
import { useChronicleProgress } from './hooks/useChronicleProgress';
import { CompletionistGuidePage } from './pages/CompletionistGuidePage';
import { OverviewPage } from './pages/OverviewPage';
import { SetupGuidePage } from './pages/SetupGuidePage';
import { WarcraftLorePage } from './pages/WarcraftLorePage';
import { arcaneTheme } from './theme/arcaneTheme';

export default function App() {
  const {
    activePage,
    setActivePage,
    activeBracket,
    setActiveBracket,
    completedStepIds,
    revealedSpoilers,
    setupConfig,
    toggleStep,
    revealSpoilerBracket,
    reSealSpoilerBracket,
    updateSetupConfig,
    resetSetupConfig,
    jumpToBracketGuide,
    bracketSummaries,
    overallUnlockedStats,
    overviewFeed,
  } = useChronicleProgress();

  const activeBracketObj =
    completionistBrackets.find((b) => b.id === activeBracket) ?? completionistBrackets[0];

  return (
    <div className={arcaneTheme.classes.pageBg}>
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        activeBracketLabel={activeBracketObj.label}
        activeBracketId={activeBracket}
        overallPercent={overallUnlockedStats.percent}
        onJumpToActiveBracket={jumpToBracketGuide}
      />

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        {activePage === 'overview' && (
          <OverviewPage
            bracketSummaries={bracketSummaries}
            overallUnlockedStats={overallUnlockedStats}
            activeBracket={activeBracket}
            setupConfig={setupConfig}
            overviewFeed={overviewFeed}
            onJumpToBracket={jumpToBracketGuide}
            onNavigatePage={setActivePage}
          />
        )}

        {activePage === 'setup' && (
          <SetupGuidePage
            setupConfig={setupConfig}
            onUpdateSetupConfig={updateSetupConfig}
            onResetSetupConfig={resetSetupConfig}
            onNavigatePage={setActivePage}
          />
        )}

        {activePage === 'lore' && <WarcraftLorePage />}

        {activePage === 'guide' && (
          <CompletionistGuidePage
            activeBracket={activeBracket}
            onSelectBracket={setActiveBracket}
            completedStepIds={completedStepIds}
            revealedSpoilers={revealedSpoilers}
            onToggleStep={toggleStep}
            onUnlockSpoiler={revealSpoilerBracket}
            onReSealSpoiler={reSealSpoilerBracket}
            bracketSummaries={bracketSummaries}
            overallUnlockedStats={overallUnlockedStats}
            setupConfig={setupConfig}
            onNavigatePage={setActivePage}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-slate-400/15 bg-[#02040A] py-6 text-center text-xs text-[#94A3B8]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <span>
            Kinqxelyoz, the Human Paladin&apos;s Chronicle · World of Warcraft: Forever (2026)
          </span>
          <span>Alliance · US Normal PvE · Northshire Valley</span>
        </div>
      </footer>
    </div>
  );
}
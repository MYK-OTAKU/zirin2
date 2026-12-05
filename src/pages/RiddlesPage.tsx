import { useEffect, useState } from 'react';
import { BookOpen, RotateCcw, Target } from 'lucide-react';
import { ZirinBrand } from '../components/ui/ZirinBrand';
import { HomeBackdrop } from '../components/ui/HomeBackdrop';
import type { RiddleLevel } from '../domain/riddles';
import { RiddleLibraryView } from '../features/riddles/RiddleLibraryView';
import { RiddlePlayCard } from '../features/riddles/RiddlePlayCard';
import { RiddleResultsView } from '../features/riddles/RiddleResultsView';
import { useRiddleGame } from '../features/riddles/useRiddleGame';

export function RiddlesPage() {
  const [activeView, setActiveView] = useState<'game' | 'library' | 'results'>('game');
  const game = useRiddleGame('facile');
  const { resumeOrStartGame, isFinished, stats } = game;

  useEffect(() => {
    if (isFinished) setActiveView('results');
  }, [isFinished]);

  const handleSelectLevel = (level: RiddleLevel) => {
    resumeOrStartGame(level);
    setActiveView('game');
  };

  return (
    <section className={`riddles-page ${activeView === 'game' ? 'is-game-canvas' : ''}`}>
      {activeView === 'game' && <HomeBackdrop className="riddles-page-backdrop" />}
      <header className="riddles-topbar">
        {activeView === 'game' ? (
          <>
            <ZirinBrand className="riddles-home-brand" />
            <button
              type="button"
              className="riddles-explore-link group inline-flex items-center gap-2.5 rounded-full border border-zirin-brown/15 bg-zirin-ivory/90 py-1.5 pr-4 pl-2 text-sm font-semibold text-zirin-brown shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-zirin-primary/40 hover:bg-zirin-ivory hover:shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zirin-primary"
              onClick={() => setActiveView('library')}
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-zirin-primary/15 text-zirin-primary transition-transform duration-200 group-hover:scale-105"
              >
                <BookOpen className="h-4 w-4" />
              </span>
              <span>Explorer toutes les devinettes</span>
            </button>
          </>
        ) : (
          <>
            <div className="riddles-brand">
              <ZirinBrand className="riddles-brand-link" />
              <span className="riddles-brand-divider" aria-hidden="true" />
              <div className="riddles-title-wrap">
                <span className="riddles-eyebrow">Patrimoine oral d’Afrique</span>
                <h1 className="riddles-page-title">Devinettes</h1>
              </div>
            </div>
            <div className="riddles-topbar-actions">
              <span className="riddles-stat-pill">
                <Target aria-hidden="true" />
                {stats.solvedRiddleIds.length} / 45 trouvées
              </span>
              <button
                type="button"
                className="riddles-library-button"
                onClick={() =>
                  setActiveView(
                    activeView === 'library'
                      ? isFinished
                        ? 'results'
                        : 'game'
                      : 'library',
                  )
                }
              >
                {activeView === 'library' ? (
                  <RotateCcw aria-hidden="true" />
                ) : (
                  <BookOpen aria-hidden="true" />
                )}
                <span>{activeView === 'library' ? 'Retour au jeu' : 'Recueil'}</span>
              </button>
            </div>
          </>
        )}
      </header>

      {activeView === 'library' ? (
        <main className="riddles-secondary-view">
          <RiddleLibraryView />
        </main>
      ) : activeView === 'results' ? (
        <main className="riddles-secondary-view">
          <RiddleResultsView
            game={game}
            onSelectLevel={handleSelectLevel}
            onBackToHub={() => setActiveView('game')}
          />
        </main>
      ) : (
        <main className="riddles-workspace">
          <RiddlePlayCard
            game={game}
          />
        </main>
      )}
    </section>
  );
}

import { useEffect, useState } from 'react';
import { BookOpen, RotateCcw, Target } from 'lucide-react';
import { AppHeader } from '../components/layout/AppHeader';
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
    <section
      className="relative flex min-h-full w-full flex-1 flex-col justify-between overflow-x-hidden px-6 pt-5 pb-28 sm:px-10 sm:pt-7 sm:pb-28 lg:px-16"
    >
      {activeView === 'game' && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 select-none">
          <img
            src={`${import.meta.env.BASE_URL}images/riddles-bg.jpg`}
            alt=""
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(20, 10, 4, 0.55) 0%, rgba(20, 10, 4, 0.35) 55%, rgba(20, 10, 4, 0.6) 100%)',
            }}
          />
        </div>
      )}
      <AppHeader
        className={
          activeView === 'game'
            ? '[&_span:last-child]:text-zirin-ivory [&_span:last-child]:[text-shadow:0_2px_12px_rgba(20,10,4,0.85)]'
            : ''
        }
        rightAction={
          activeView === 'game' ? (
            <button
              type="button"
              className="riddles-explore-link group inline-flex items-center gap-2.5 rounded-full border border-zirin-ivory/35 bg-transparent py-1.5 pr-4 pl-2 text-sm font-semibold text-zirin-ivory shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-zirin-gold/75 hover:bg-zirin-ivory/15 hover:text-zirin-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zirin-primary"
              onClick={() => setActiveView('library')}
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-zirin-ivory/15 text-zirin-ivory transition-transform duration-200 group-hover:scale-105 group-hover:bg-zirin-gold/25 group-hover:text-zirin-gold-light"
              >
                <BookOpen className="h-4 w-4" />
              </span>
              <span>Explorer toutes les devinettes</span>
            </button>
          ) : (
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
          )
        }
      />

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
        <main className="relative z-10 mx-auto my-auto flex w-full max-w-[1160px] flex-1 items-center justify-center py-4">
          <RiddlePlayCard
            game={game}
          />
        </main>
      )}
    </section>
  );
}

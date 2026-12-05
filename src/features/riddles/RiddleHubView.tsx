import { useState } from 'react';
import { ArrowRight, Check, RotateCcw, Sparkles } from 'lucide-react';
import { riddleStorage } from '../../data/repositories/riddleStorage';
import { RIDDLE_LEVELS, type RiddleLevel, type RiddleUserStats } from '../../domain/riddles';

import facileImg from '../../assets/images/devinettes/facile.jpg';
import moyenImg from '../../assets/images/devinettes/moyen.jpg';
import difficileImg from '../../assets/images/devinettes/difficile.jpg';

interface RiddleHubViewProps {
  stats: RiddleUserStats;
  onSelectLevel: (level: RiddleLevel) => void;
  onResetStats: () => void;
}

const CATEGORY_IMAGES: Record<RiddleLevel, string> = {
  facile: facileImg,
  moyen: moyenImg,
  difficile: difficileImg,
};

const LEVEL_STYLES: Record<RiddleLevel, { accent: string; tag: string; detail: string }> = {
  facile: {
    accent: 'easy',
    tag: 'Démarrer en douceur',
    detail: 'Vert profond',
  },
  moyen: {
    accent: 'medium',
    tag: 'Aiguiser son esprit',
    detail: 'Or du Sahel',
  },
  difficile: {
    accent: 'hard',
    tag: 'Défi des grands esprits',
    detail: 'Terre cuite',
  },
};

export function RiddleHubView({
  stats,
  onSelectLevel,
  onResetStats,
}: RiddleHubViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const solvedCount = stats.solvedRiddleIds.length;
  const progressPercent = Math.min(100, Math.round((solvedCount / 45) * 100));

  return (
    <section className="riddle-hub" aria-label="Choisir un niveau de difficulté">
      <div className="riddle-hub-heading">
        <div>
          <span className="riddles-eyebrow">Choisissez votre défi</span>
          <h2 className="riddle-hub-title">Trois niveaux, 45 énigmes</h2>
        </div>
        <div className="riddle-hub-progress">
          <div
            className="riddle-progress-track"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progression générale : ${progressPercent}%`}
          >
            <span style={{ width: `${progressPercent}%` }} />
          </div>
          <span>{solvedCount} résolue{solvedCount === 1 ? '' : 's'}</span>
          {!confirmReset ? (
            <button
              type="button"
              className="riddle-reset-button"
              onClick={() => setConfirmReset(true)}
              aria-label="Réinitialiser les statistiques"
              title="Réinitialiser les statistiques"
            >
              <RotateCcw aria-hidden="true" />
            </button>
          ) : (
            <span className="riddle-reset-confirm">
              <span>Effacer le score ?</span>
              <button
                type="button"
                onClick={() => {
                  onResetStats();
                  setConfirmReset(false);
                }}
              >
                <Check aria-hidden="true" /> Oui
              </button>
              <button type="button" onClick={() => setConfirmReset(false)}>
                Annuler
              </button>
            </span>
          )}
        </div>
      </div>

      <div className="riddle-level-grid">
        {RIDDLE_LEVELS.map((level) => {
          const progress = riddleStorage.getProgress(level.id);
          const bestScore = stats.bestScoreByLevel[level.id] ?? 0;
          const played = stats.gamesPlayedByLevel[level.id] ?? 0;
          const style = LEVEL_STYLES[level.id];

          return (
            <article
              key={level.id}
              className={`riddle-level-card riddle-level-${style.accent}`}
            >
              <img
                className="riddle-level-image"
                src={CATEGORY_IMAGES[level.id]}
                alt=""
              />
              <div className="riddle-level-copy">
                <span className="riddle-level-tag">{style.tag}</span>
                <h3>{level.label}</h3>
                <p>
                  {level.count} énigmes <span aria-hidden="true">·</span>{' '}
                  {level.points} pt{level.points > 1 ? 's' : ''}
                </p>
                <span className="riddle-level-best">
                  Record {bestScore} pts <span aria-hidden="true">·</span>{' '}
                  {played} partie{played === 1 ? '' : 's'}
                </span>
              </div>
              <button
                type="button"
                className="riddle-level-action"
                onClick={() => onSelectLevel(level.id)}
                aria-label={`${progress ? 'Reprendre' : 'Commencer'} le niveau ${level.label}`}
              >
                <span>{progress ? 'Reprendre' : 'Jouer'}</span>
                <ArrowRight aria-hidden="true" />
              </button>
              {progress && (
                <span className="riddle-level-saved">
                  Question {progress.currentIndex + 1}
                </span>
              )}
              <Sparkles className="riddle-level-sparkle" aria-hidden="true" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

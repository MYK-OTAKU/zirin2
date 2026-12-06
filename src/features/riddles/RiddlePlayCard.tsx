import { useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronDown,
  Leaf,
  Eye,
  EyeOff,
  Lightbulb,
  Puzzle,
  RefreshCw,
  SlidersHorizontal,
  BookOpen,
  Star,
  StarOff,
} from 'lucide-react';
import type { RiddleLevel } from '../../domain/riddles';
import { checkRiddleAnswer } from '../../domain/answerMatcher';
import type { UseRiddleGameReturn } from './useRiddleGame';
import { africanAudio } from './africanAudio';

interface RiddlePlayCardProps {
  game: UseRiddleGameReturn;
}

const DECKS = [
  { name: 'Nature & Monde', detail: 'Éléments et vie', icon: Leaf, numeral: 'I' },
  { name: 'Logique & Esprit', detail: 'Paradoxes et déduction', icon: Puzzle, numeral: 'II' },
  { name: 'Objets & Mots', detail: 'Quotidien et langage', icon: BookOpen, numeral: 'III' },
] as const;

const LEVEL_LABELS: Record<RiddleLevel, string> = {
  facile: 'Facile',
  moyen: 'Moyen',
  difficile: 'Difficile',
};

export function RiddlePlayCard({ game }: RiddlePlayCardProps) {
  const {
    level,
    currentIndex,
    totalInLevel,
    currentRiddle,
    currentQuestionState,
    currentInputText,
    setInputText,
    checkAnswer,
    jumpToIndex,
    sessionScore,
    restartGame,
    resumeOrStartGame,
  } = game;

  const [deckIndex, setDeckIndex] = useState(0);
  const [hintVisible, setHintVisible] = useState(false);
  const [choicesVisible, setChoicesVisible] = useState(true);
  const [finished, setFinished] = useState(false);
  const [seriesListExpanded, setSeriesListExpanded] = useState(false);

  if (!currentRiddle) {
    return <section className="riddle-partie-empty">Aucune devinette disponible.</section>;
  }

  const deckStart = deckIndex * 5;
  const deckPosition = Math.max(0, Math.min(4, currentIndex - deckStart));
  const scoreOutOfDeck = sessionScore;

  const selectLevel = (nextLevel: RiddleLevel) => {
    setDeckIndex(0);
    setHintVisible(false);
    setChoicesVisible(true);
    setFinished(false);
    setSeriesListExpanded(false);
    resumeOrStartGame(nextLevel);
  };

  const selectDeck = (nextDeck: number) => {
    setDeckIndex(nextDeck);
    setHintVisible(false);
    setChoicesVisible(true);
    setFinished(false);
    setSeriesListExpanded(false);
    jumpToIndex(nextDeck * 5);
  };

  const toggleSeriesList = () => {
    setSeriesListExpanded((expanded) => !expanded);
  };

  const selectChoice = (option: string) => {
    if (currentQuestionState.isChecked) return;
    setInputText(option);
    checkAnswer(option);
    const isCorrect = checkRiddleAnswer(
      currentRiddle.id,
      option,
      currentRiddle.answer,
    ).isCorrect;
    if (isCorrect) africanAudio.playSuccessSound();
    else africanAudio.playWrongSound();
  };

  const restart = () => {
    setDeckIndex(0);
    setHintVisible(false);
    setChoicesVisible(true);
    setFinished(false);
    restartGame();
  };

  const goNext = () => {
    if (!currentQuestionState.isChecked) return;
    setHintVisible(false);
    setChoicesVisible(true);
    if (deckPosition >= 4) setFinished(true);
    else jumpToIndex(deckStart + deckPosition + 1);
  };

  const answerHint = currentRiddle.answer.replace(/[.!?]+$/, '').trim();
  const hintText = answerHint
    ? `Observe la réponse demandée : elle commence par « ${answerHint.charAt(0)} ».`
    : 'Prends ton temps et relis chaque mot de l’énigme.';

  if (finished) {
    return (
      <article className="riddle-partie-layout riddle-partie-finished" aria-label="Bilan de la série">
        <section className="riddle-console">
          <ConsoleHeader
            seriesListExpanded={seriesListExpanded}
            onToggleSeries={toggleSeriesList}
          />
          <LevelTabs level={level} onSelectLevel={selectLevel} />
          <DeckList
            deckIndex={deckIndex}
            level={level}
            onSelectDeck={selectDeck}
            seriesListExpanded={seriesListExpanded}
            onToggleSeries={toggleSeriesList}
          />
          <ConsoleFooter />
        </section>
        <section className="riddle-partie-card" role="status">
          <Award aria-hidden="true" />
          <h1>Partie Devinette</h1>
          <p>Série terminée ! Vous avez obtenu {scoreOutOfDeck} point(s) sur cette partie.</p>
          <button type="button" onClick={restart}>
            <RefreshCw aria-hidden="true" />
            Recommencer
          </button>
        </section>
      </article>
    );
  }

  return (
    <article className="riddle-partie-layout" aria-label="Partie de devinettes">
      <section className="riddle-console" aria-label="Choix du recueil">
        <ConsoleHeader
          seriesListExpanded={seriesListExpanded}
          onToggleSeries={toggleSeriesList}
        />
        <LevelTabs level={level} onSelectLevel={selectLevel} />
        <DeckList
          deckIndex={deckIndex}
          level={level}
          onSelectDeck={selectDeck}
          seriesListExpanded={seriesListExpanded}
          onToggleSeries={toggleSeriesList}
        />
        <ConsoleFooter />
      </section>

      <section className="riddle-partie-card" aria-labelledby="partie-title">
        <header className="riddle-partie-header">
          <div className="riddle-partie-heading">
            <div className="riddle-casino-icon" aria-hidden="true">
              <SlidersHorizontal />
            </div>
            <div>
              <h1
                id="partie-title"
                className="!text-zirin-ivory [text-shadow:0_2px_10px_rgba(20,10,4,0.85)]"
              >
                Partie Devinette
              </h1>
              <p className="!text-zirin-sand [text-shadow:0_1px_6px_rgba(20,10,4,0.8)]">
                {LEVEL_LABELS[level]} · Série {DECKS[deckIndex]!.numeral} —
                {' '}Devinette {deckPosition + 1} sur 5
              </p>
            </div>
          </div>
          <div className="riddle-partie-badges">
            <span>#{String(currentRiddle.originalId).padStart(2, '0')}</span>
            <span><Award aria-hidden="true" /> {sessionScore} / {totalInLevel}</span>
          </div>
        </header>

        <div className="riddle-partie-question">
          <div className="riddle-partie-question-scene" aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}images/hero-bg-v6.jpg`} alt="" />
          </div>
          <p>« {currentRiddle.question} »</p>

          <div className="riddle-partie-tools">
            <button
              type="button"
              aria-pressed={hintVisible}
              onClick={() => setHintVisible((visible) => !visible)}
            >
              <Lightbulb aria-hidden="true" />
              {hintVisible ? 'Masquer l’indice' : 'Afficher l’indice'}
            </button>
            <button
              type="button"
              aria-pressed={!choicesVisible}
              onClick={() => setChoicesVisible((visible) => !visible)}
            >
              {choicesVisible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              {choicesVisible ? 'Mode réflexion' : 'Afficher choix'}
            </button>
          </div>

          {hintVisible && (
            <div className="riddle-partie-hint" role="status">
              <Lightbulb aria-hidden="true" />
              <span>{hintText}</span>
            </div>
          )}

          {currentQuestionState.isChecked && (
            <div
              className={`riddle-partie-feedback ${
                currentQuestionState.isCorrect ? 'is-correct' : 'is-wrong'
              }`}
              role="status"
            >
              <span className="riddle-partie-feedback-icon" aria-hidden="true">
                {currentQuestionState.isCorrect
                  ? <Star fill="currentColor" />
                  : <StarOff />}
              </span>
              <div>
                <strong>
                  {currentQuestionState.isCorrect
                    ? 'Bonne réponse !'
                    : `Pas tout à fait — Réponse : ${currentRiddle.answer}`}
                </strong>
                {currentQuestionState.isCorrect && (
                  <span>+{currentRiddle.points} point{currentRiddle.points > 1 ? 's' : ''}</span>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="riddle-partie-answers">
          {!choicesVisible ? (
            <div className="riddle-partie-hidden-choices">
              <span>Réfléchissez d’abord avant de révéler les quatre propositions.</span>
              <button type="button" onClick={() => setChoicesVisible(true)}>
                Révéler les choix
              </button>
            </div>
          ) : (
            <div className="riddle-partie-options">
              {currentRiddle.options.map((option, index) => {
                const selected = currentInputText === option;
                const correct = option.trim().toLowerCase() === currentRiddle.answer.trim().toLowerCase();
                const checked = currentQuestionState.isChecked;
                const stateClass = checked
                  ? correct
                    ? 'is-correct'
                    : selected
                      ? 'is-wrong'
                      : 'is-muted'
                  : selected
                    ? 'is-selected'
                    : '';

                return (
                  <button
                    key={`${currentRiddle.id}-${option}`}
                    type="button"
                    disabled={checked}
                    aria-pressed={selected}
                    onClick={() => selectChoice(option)}
                    className={stateClass}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>
                    <strong>{option}</strong>
                  </button>
                );
              })}
            </div>
          )}

          <footer>
            <button type="button" className="riddle-restart-button" onClick={restart}>
              <RefreshCw aria-hidden="true" />
              Recommencer
            </button>
            <button
              type="button"
              className="riddle-next-button"
              disabled={!currentQuestionState.isChecked}
              onClick={goNext}
            >
              {deckPosition === 4 ? 'Terminer la série' : 'Devinette suivante'}
              <ArrowRight aria-hidden="true" />
            </button>
          </footer>
        </div>
      </section>
    </article>
  );
}

function ConsoleHeader({
  seriesListExpanded,
  onToggleSeries,
}: {
  seriesListExpanded: boolean;
  onToggleSeries: () => void;
}) {
  return (
    <header className="riddle-console-header">
      <div>
        <SlidersHorizontal aria-hidden="true" />
        <h2>Choix du Recueil</h2>
      </div>
      <span>45 énigmes</span>
      <button
        type="button"
        className="riddle-console-series-toggle"
        aria-expanded={seriesListExpanded}
        onClick={onToggleSeries}
      >
        Séries
        <ChevronDown
          aria-hidden="true"
          className={seriesListExpanded ? 'is-expanded' : ''}
        />
      </button>
    </header>
  );
}

function LevelTabs({
  level,
  onSelectLevel,
}: {
  level: RiddleLevel;
  onSelectLevel: (level: RiddleLevel) => void;
}) {
  return (
    <div className="riddle-console-level">
      <span className="!text-white [text-shadow:0_2px_10px_rgba(10,5,2,0.95)]">Niveau de difficulté</span>
      <div role="tablist" aria-label="Niveaux de difficulté">
        {(['facile', 'moyen', 'difficile'] as const).map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={level === item}
            onClick={() => onSelectLevel(item)}
            className={level === item ? 'is-selected' : ''}
          >
            {LEVEL_LABELS[item]}
          </button>
        ))}
      </div>
    </div>
  );
}

function DeckList({
  deckIndex,
  level,
  onSelectDeck,
  seriesListExpanded,
  onToggleSeries,
}: {
  deckIndex: number;
  level: RiddleLevel;
  onSelectDeck: (index: number) => void;
  seriesListExpanded: boolean;
  onToggleSeries: () => void;
}) {
  const activeDeck = DECKS[deckIndex]!;
  const ActiveDeckIcon = activeDeck.icon;

  return (
    <div className={`riddle-console-decks ${seriesListExpanded ? 'is-mobile-open' : ''}`}>
      <span className="!text-white [text-shadow:0_2px_10px_rgba(10,5,2,0.95)]">Séries disponibles</span>
      <button
        type="button"
        className="riddle-mobile-deck-summary"
        aria-expanded={seriesListExpanded}
        aria-label={`Série ${activeDeck.numeral}, ${activeDeck.name}. Afficher les séries disponibles`}
        onClick={onToggleSeries}
      >
        <span className="riddle-deck-icon"><ActiveDeckIcon aria-hidden="true" /></span>
        <span className="riddle-deck-copy">
          <strong><b>{activeDeck.numeral}</b> {activeDeck.name}</strong>
          <small>5 devinettes · Touchez pour changer</small>
        </span>
        <span className="riddle-deck-status">Active</span>
      </button>
      {DECKS.map((deck, index) => {
        const Icon = deck.icon;
        return (
          <button
            key={deck.numeral}
            type="button"
            className={deckIndex === index ? 'is-active' : ''}
            aria-pressed={deckIndex === index}
            onClick={() => onSelectDeck(index)}
            aria-label={`Niveau ${LEVEL_LABELS[level]}, série ${deck.numeral} : ${deck.name}`}
          >
            <span className="riddle-deck-icon"><Icon aria-hidden="true" /></span>
            <span className="riddle-deck-copy">
              <strong><b>{deck.numeral}</b> {deck.name}</strong>
              <small>5 devinettes · {deck.detail}</small>
            </span>
            <span className="riddle-deck-status">{deckIndex === index ? 'Active' : 'Prête'}</span>
          </button>
        );
      })}
    </div>
  );
}

function ConsoleFooter() {
  return (
    <div className="riddle-console-footer">
      <Lightbulb aria-hidden="true" />
      <span className="!text-white [text-shadow:0_2px_10px_rgba(10,5,2,0.95)]">Sélectionnez un niveau puis une série pour jouer à droite.</span>
    </div>
  );
}

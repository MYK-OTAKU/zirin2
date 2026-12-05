import { useState } from 'react';
import { ArrowLeft, BookOpen, Clock3, Headphones } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getTaleBySlug } from '../data/tales';
import { getTaleAudioTracks } from '../domain/tale';
import { TaleAudioPlayer } from '../components/tales/TaleAudioPlayer';
import { ZirinBrand } from '../components/ui/ZirinBrand';

type ReadingMode = 'read' | 'listen' | 'both';

export function TaleDetailPage() {
  const { slug } = useParams();
  const tale = slug ? getTaleBySlug(slug) : undefined;
  const [readingMode, setReadingMode] = useState<ReadingMode>('read');

  if (!tale) {
    return <Navigate to="/contes" replace />;
  }

  const audioTracks = getTaleAudioTracks(tale);
  const hasAudio = audioTracks.length > 0;
  const showText = !hasAudio || readingMode !== 'listen';
  const showPlayer = hasAudio && readingMode !== 'read';

  return (
    <section className="mx-auto flex min-h-[calc(100dvh-6rem)] w-full max-w-6xl flex-col px-6 pt-6 pb-28 sm:px-10 sm:pt-8 lg:h-full lg:min-h-0 lg:pb-6">
      <header className="flex shrink-0 items-center justify-between">
        <ZirinBrand />
        <Link
          to="/contes"
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-zirin-brown hover:bg-zirin-sand/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour aux contes</span>
        </Link>
        <ZirinBrand />
      </header>

      <div className="mt-6 min-h-0 flex-none overflow-visible pb-4 lg:flex-1 lg:overflow-y-auto">
        <article className="mx-auto w-full max-w-3xl">
          <div className="rounded-3xl border border-zirin-brown/10 bg-white/75 p-5 shadow-sm sm:p-8">
            <p className="text-sm font-semibold text-zirin-primary-text">{tale.category}</p>
            <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-4xl">{tale.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-zirin-ink-muted">{tale.summary}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zirin-brown/10 pt-4 text-sm text-zirin-ink-muted">
              <span>{tale.ageRange}</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                {tale.readingTime} min de lecture
              </span>
              <span className="inline-flex items-center gap-1.5">
                {hasAudio ? <Headphones className="h-4 w-4" aria-hidden="true" /> : <BookOpen className="h-4 w-4" aria-hidden="true" />}
                {hasAudio ? 'Écoute disponible' : 'Lecture écrite'}
              </span>
            </div>

            {hasAudio && (
              <div className="mt-5 flex flex-wrap gap-2" aria-label="Mode de consultation">
                <button
                  type="button"
                  aria-pressed={readingMode === 'read'}
                  onClick={() => setReadingMode('read')}
                  className={`min-h-10 rounded-full px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary ${readingMode === 'read' ? 'bg-zirin-brown text-white' : 'bg-zirin-sand text-zirin-brown hover:bg-zirin-sand-strong'}`}
                >
                  Lire
                </button>
                <button
                  type="button"
                  aria-pressed={readingMode === 'listen'}
                  onClick={() => setReadingMode('listen')}
                  className={`min-h-10 rounded-full px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary ${readingMode === 'listen' ? 'bg-zirin-brown text-white' : 'bg-zirin-sand text-zirin-brown hover:bg-zirin-sand-strong'}`}
                >
                  Écouter
                </button>
                <button
                  type="button"
                  aria-pressed={readingMode === 'both'}
                  onClick={() => setReadingMode('both')}
                  className={`min-h-10 rounded-full px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary ${readingMode === 'both' ? 'bg-zirin-brown text-white' : 'bg-zirin-sand text-zirin-brown hover:bg-zirin-sand-strong'}`}
                >
                  Lire et écouter
                </button>
              </div>
            )}

            {showPlayer && <TaleAudioPlayer tracks={audioTracks} taleTitle={tale.title} />}
          </div>

          {showText && (
            <>
              <div className="mt-4 rounded-2xl border border-zirin-primary/20 bg-zirin-sand/45 p-4 text-sm leading-relaxed text-zirin-brown">
                <p className="font-semibold">À propos de ce récit</p>
                <p className="mt-1">{tale.origin.note}</p>
              </div>

              <div className="mt-6 rounded-3xl border border-zirin-brown/10 bg-zirin-ivory px-5 py-6 sm:px-10 sm:py-9">
                {tale.content.introduction && (
                  <p className="font-[family-name:var(--font-display)] text-lg leading-relaxed text-zirin-brown sm:text-xl">
                    {tale.content.introduction}
                  </p>
                )}

                <div className="mt-7 space-y-7">
                  {tale.content.chapters.map((chapter, index) => (
                    <section key={`${chapter.title}-${index}`}>
                      <h2 className="text-xl font-bold">{chapter.title}</h2>
                      <p className="mt-3 whitespace-pre-line text-base leading-[1.9] text-zirin-ink sm:text-lg">
                        {chapter.text}
                      </p>
                    </section>
                  ))}
                </div>

                {tale.content.conclusion && (
                  <p className="mt-7 border-t border-zirin-brown/10 pt-6 text-base leading-[1.9] text-zirin-ink sm:text-lg">
                    {tale.content.conclusion}
                  </p>
                )}
              </div>

              <aside className="mt-4 rounded-2xl bg-zirin-sand/70 p-5">
                <h2 className="text-lg font-bold">La morale</h2>
                <p className="mt-2 leading-relaxed text-zirin-ink">{tale.moral}</p>
                {tale.tags.filter((tag) => tag !== 'conte' && tag !== 'jeunesse').length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Thèmes et repères associés">
                    {tale.tags
                      .filter((tag) => tag !== 'conte' && tag !== 'jeunesse')
                      .map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-zirin-brown/15 bg-white/80 px-3 py-1 text-xs font-semibold text-zirin-brown"
                        >
                          {tag}
                        </li>
                      ))}
                  </ul>
                )}
              </aside>
            </>
          )}
        </article>
      </div>
    </section>
  );
}

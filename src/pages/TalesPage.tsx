import { ArrowLeft, ArrowRight, BookOpen, Clock3, Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppHeader } from '../components/layout/AppHeader';
import { getTales } from '../data/tales';
import { getTaleCategorySlug, TALE_CATEGORIES } from '../domain/tale';
import storyImage from '../assets/illustrations/hero.jpg';
import childrenImage from '../assets/illustrations/facile.jpg';
import baobabImage from '../assets/illustrations/moyen.jpg';
import maskImage from '../assets/illustrations/difficile.jpg';

const storyCovers = [storyImage, childrenImage, baobabImage, maskImage];

const featuredTaleIds = new Set([
  'conte-001',
  'conte-003',
  'conte-002',
  'conte-005',
  'conte-013',
  'conte-016',
  'conte-024',
  'conte-societe-026',
]);

export function TalesPage() {
  const tales = useMemo(() => getTales(), []);
  const featuredTales = useMemo(
    () => tales.filter((tale) => featuredTaleIds.has(tale.id)),
    [tales],
  );
  const featuredCarousel = useRef<HTMLUListElement>(null);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const mainCategories = useMemo(
    () =>
      TALE_CATEGORIES.map((name) => ({
        name,
        count: tales.filter((tale) => tale.category === name).length,
      })),
    [tales],
  );

  const scrollFeatured = useCallback((direction: -1 | 1) => {
    const carousel = featuredCarousel.current;
    if (!carousel) {
      return;
    }

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    if (maxScroll <= 0) {
      return;
    }

    const nextPosition = carousel.scrollLeft + direction * carousel.clientWidth;
    const left =
      direction > 0 && nextPosition >= maxScroll - 2
        ? 0
        : direction < 0 && nextPosition <= 0
          ? maxScroll
          : Math.max(0, Math.min(nextPosition, maxScroll));

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    carousel.scrollTo({ left, behavior });
  }, []);

  useEffect(() => {
    if (
      carouselPaused ||
      featuredTales.length <= 1 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const intervalId = window.setInterval(() => scrollFeatured(1), 6000);
    return () => window.clearInterval(intervalId);
  }, [carouselPaused, featuredTales.length, scrollFeatured]);

  return (
    <section className="relative mx-auto flex min-h-full w-full max-w-7xl flex-col px-6 pt-5 pb-28 sm:px-10 sm:pt-7 xl:h-[calc(100dvh-6rem)] xl:min-h-0 xl:overflow-hidden xl:pb-2 lg:px-16">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 select-none">
        <img
          src={`${import.meta.env.BASE_URL}images/tales-bg.jpg`}
          alt=""
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-20"
        />
        <div
          className="absolute "
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 249, 240, 0.8) 0%, rgba(255, 249, 240, 0.68) 55%, rgba(255, 249, 240, 0.85) 100%)',
          }}
        />
      </div>
      <AppHeader
        className="border-b border-zirin-brown/10 pb-3"
        rightAction={
          <Link
            to="/contes/tous"
            className="inline-flex min-h-10 min-w-0 items-center gap-2 rounded-full border border-zirin-brown/15 bg-white px-3 py-2 text-xs leading-tight font-bold text-zirin-brown transition hover:border-zirin-terracotta/40 hover:text-zirin-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary sm:px-4 sm:text-sm"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span className="text-center">Explorer tous les contes</span>
          </Link>
        }
      />

      <div className="mt-4 flex w-full flex-1 flex-col gap-5 xl:min-h-0 xl:justify-between xl:gap-3">
        <section aria-labelledby="featured-tales-title" className="w-full shrink-0">
          <div className="mb-3 grid grid-cols-[2.25rem_minmax(0,1fr)_2.25rem] items-center gap-2">
            <button
              type="button"
              onClick={() => scrollFeatured(-1)}
              aria-label="Afficher les histoires précédentes"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zirin-brown/15 bg-white text-zirin-brown shadow-sm transition hover:border-zirin-terracotta/50 hover:text-zirin-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <h1
              id="featured-tales-title"
              className="text-center text-lg font-black text-zirin-brown-deep sm:text-2xl xl:text-3xl"
            >
              Les histoires à découvrir
            </h1>
            <button
              type="button"
              onClick={() => scrollFeatured(1)}
              aria-label="Afficher les histoires suivantes"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zirin-brown/15 bg-white text-zirin-brown shadow-sm transition hover:border-zirin-terracotta/50 hover:text-zirin-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mb-2 flex justify-end">
            <button
              type="button"
              onClick={() => setCarouselPaused((paused) => !paused)}
              aria-label={carouselPaused ? 'Reprendre le carrousel' : 'Mettre le carrousel en pause'}
              aria-pressed={carouselPaused}
              className="flex h-8 w-8 items-center justify-center rounded-full text-zirin-brown transition hover:bg-zirin-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
            >
              {carouselPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <ul
            ref={featuredCarousel}
            aria-label="Contes à découvrir"
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="list"
          >
            {featuredTales.map((tale, index) => (
              <li
                key={tale.id}
                className="w-[86%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] xl:w-[calc((100%-3rem)/4)]"
              >
                <Link
                  to={`/contes/${tale.slug}`}
                  className="group relative flex h-[clamp(18rem,42vh,24rem)] min-w-0 flex-col justify-end overflow-hidden rounded-2xl border border-zirin-brown/15 bg-zirin-earth-deep p-4 text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary sm:p-5"
                >
                  <img
                    src={tale.coverImage ?? storyCovers[index % storyCovers.length]}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#17120F]/95 via-[#17120F]/40 to-[#17120F]/10" />

                  <div className="absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between gap-2">
                    <span className="max-w-[72%] truncate rounded-full border border-white/30 bg-white/90 px-2.5 py-1 text-[11px] font-bold text-zirin-brown-deep">
                      {tale.category}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1A1412]/75 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                      <Clock3 className="h-3 w-3" aria-hidden="true" />
                      {tale.readingTime} min
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h2 className="line-clamp-2 text-lg leading-tight font-extrabold text-white sm:text-xl">
                      {tale.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/90">
                      {tale.summary}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-white">
                      Lire le conte
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="categories-title" className="w-full min-w-0">
          <div className="mb-3 text-center">
            <h2
              id="categories-title"
              className="text-xl font-extrabold text-zirin-brown-deep sm:text-2xl"
            >
              Tous les contes par catégorie
            </h2>
          </div>

          <ul className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5" role="list">
            {mainCategories.map((item, index) => (
              <li key={item.name} className="h-full">
                <Link
                  to={`/contes/themes/${getTaleCategorySlug(item.name)}`}
                  className="group relative flex h-full min-h-24 flex-col justify-between overflow-hidden rounded-2xl border border-zirin-brown/15 bg-white p-3.5 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-zirin-terracotta/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-zirin-sand/70 px-2 py-0.5 text-[11px] font-extrabold tracking-wide text-zirin-brown/80">
                      #{String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-full bg-zirin-primary/10 px-2 py-0.5 text-[11px] font-bold text-zirin-primary">
                      {item.count} {item.count > 1 ? 'contes' : 'conte'}
                    </span>
                  </div>
                  <span className="mt-2 line-clamp-2 text-sm leading-snug font-bold text-zirin-brown transition-colors group-hover:text-zirin-terracotta">
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="hidden text-center text-[10px] leading-relaxed text-zirin-ink-muted xl:block">
          Les récits indiquent leur source et leur statut éditorial; aucune provenance traditionnelle
          n’est présentée comme authentifiée sans source vérifiable.
        </p>
      </div>
    </section>
  );
}

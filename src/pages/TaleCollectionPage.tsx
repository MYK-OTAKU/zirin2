import { ArrowLeft, ArrowRight, Clock3, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ZirinBrand } from '../components/ui/ZirinBrand';
import { getTaleAgeRanges, getTaleCategories, getTales } from '../data/tales';
import { getTaleCategorySlug } from '../domain/tale';
import storyImage from '../assets/illustrations/hero.jpg';
import childrenImage from '../assets/illustrations/facile.jpg';
import baobabImage from '../assets/illustrations/moyen.jpg';
import maskImage from '../assets/illustrations/difficile.jpg';

const storyCovers = [storyImage, childrenImage, baobabImage, maskImage];

export function TaleCollectionPage() {
  const { categorySlug } = useParams();
  const navigate = useNavigate();
  const allTales = useMemo(() => getTales(), []);
  const categories = useMemo(() => getTaleCategories(), []);
  const ageRanges = useMemo(() => getTaleAgeRanges(), []);
  const category = categories.find((item) => getTaleCategorySlug(item) === categorySlug);
  const collectionTales = useMemo(
    () => allTales.filter((tale) => !category || tale.category === category),
    [allTales, category],
  );
  const [query, setQuery] = useState('');
  const [ageRange, setAgeRange] = useState('');

  const filteredTales = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('fr');

    return collectionTales.filter((tale) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [tale.title, tale.summary, tale.category, ...tale.tags]
          .join(' ')
          .toLocaleLowerCase('fr')
          .includes(normalizedQuery);

      return matchesQuery && (!ageRange || tale.ageRange === ageRange);
    });
  }, [ageRange, collectionTales, query]);

  if (categorySlug && !category) {
    return <Navigate to="/contes" replace />;
  }

  return (
    <section className="mx-auto flex min-h-full w-full max-w-7xl flex-col px-4 pt-4 pb-28 sm:px-8 sm:pt-6">
      <header className="flex w-full shrink-0 items-center justify-between gap-1 border-b border-zirin-brown/10 pb-4 sm:gap-3">
        <ZirinBrand />
        <Link
          to="/contes"
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-zirin-brown transition hover:bg-zirin-sand/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour aux catégories</span>
        </Link>
        <ZirinBrand />
      </header>

      <div className="mt-6 flex w-full min-w-0 flex-1 flex-col gap-6">
        <section aria-labelledby="collection-title" className="w-full">
          <h1 id="collection-title" className="text-center text-2xl font-black text-zirin-brown-deep sm:text-3xl">
            {category ?? 'Tous les contes'}
          </h1>
          <p className="mt-2 text-center text-sm text-zirin-ink-muted">
            {category
              ? `Découvre les récits du thème « ${category} ».`
              : 'Explore toutes les histoires de la bibliothèque Zirin.'}
          </p>
        </section>

        <section
          aria-label="Rechercher et filtrer les récits"
          className="grid gap-3 rounded-3xl border border-zirin-brown/15 bg-white/80 p-4 shadow-sm sm:grid-cols-[minmax(0,1.3fr)_minmax(10rem,0.7fr)_auto] sm:items-end sm:p-5"
        >
          <label className="block min-w-0">
            <span className="mb-1.5 block pl-1 text-xs font-bold tracking-wider text-zirin-ink-muted uppercase">
              Rechercher
            </span>
            <span className="relative block">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zirin-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Titre, lieu ou personnage…"
                className="min-h-11 w-full rounded-2xl border border-zirin-brown/20 bg-white py-2.5 pr-4 pl-11 text-sm font-semibold text-zirin-brown-deep placeholder:text-zirin-ink-muted/60 focus:border-zirin-terracotta focus:outline-none focus:ring-2 focus:ring-zirin-gold-warm/30"
              />
            </span>
          </label>

          <label className="block min-w-0">
            <span className="mb-1.5 block pl-1 text-xs font-bold tracking-wider text-zirin-ink-muted uppercase">
              Âge
            </span>
            <select
              value={ageRange}
              onChange={(event) => setAgeRange(event.target.value)}
              className="min-h-11 w-full rounded-2xl border border-zirin-brown/20 bg-white px-3 text-sm font-semibold text-zirin-brown-deep focus:border-zirin-terracotta focus:outline-none focus:ring-2 focus:ring-zirin-gold-warm/30"
            >
              <option value="">Tous les âges</option>
              {ageRanges.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <p aria-live="polite" className="text-xs font-semibold text-zirin-ink-muted sm:pb-3">
            {filteredTales.length} {filteredTales.length === 1 ? 'conte trouvé' : 'contes trouvés'}
          </p>
        </section>

        {filteredTales.length > 0 ? (
          <ul className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
            {filteredTales.map((tale, index) => (
              <li key={tale.id}>
                <Link
                  to={`/contes/${tale.slug}`}
                  className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-zirin-brown/15 bg-white shadow-sm transition hover:-translate-y-1 hover:border-zirin-terracotta/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zirin-sand">
                    <img
                      src={tale.coverImage ?? storyCovers[index % storyCovers.length]}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-zirin-ink-muted">
                      {!category && (
                        <span className="rounded-full bg-zirin-sand/80 px-2.5 py-1 text-zirin-brown">
                          {tale.category}
                        </span>
                      )}
                      <span>{tale.ageRange}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="h-3.5 w-3.5 text-zirin-terracotta" aria-hidden="true" />
                        {tale.readingTime} min de lecture
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg leading-snug font-extrabold text-zirin-brown-deep transition-colors group-hover:text-zirin-terracotta">
                      {tale.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zirin-ink-muted">
                      {tale.summary}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-extrabold text-zirin-terracotta">
                      Lire le conte
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex min-h-56 w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zirin-brown/25 bg-white px-6 py-10 text-center shadow-sm">
            <h2 className="text-lg font-bold text-zirin-brown">Aucun conte trouvé</h2>
            <p className="mt-1 max-w-md text-sm text-zirin-ink-muted">
              Essaie un autre mot ou retire le filtre d’âge.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setAgeRange('');
              }}
              className="mt-3 min-h-11 rounded-full bg-gradient-to-r from-zirin-terracotta to-zirin-terracotta-warm px-5 py-2 text-sm font-bold text-white shadow-md transition hover:shadow-lg"
            >
              Effacer les filtres
            </button>
          </div>
        )}

        <label className="flex items-center gap-3 text-sm font-semibold text-zirin-ink-muted sm:justify-end">
          Changer de thème
          <select
            value={category ?? ''}
            onChange={(event) => {
              const nextCategory = event.target.value;
              navigate(
                nextCategory
                  ? `/contes/themes/${getTaleCategorySlug(nextCategory)}`
                  : '/contes/tous',
              );
            }}
            className="min-h-11 min-w-0 max-w-full rounded-xl border border-zirin-brown/20 bg-white px-3 text-sm font-semibold text-zirin-brown-deep focus:border-zirin-terracotta focus:outline-none focus:ring-2 focus:ring-zirin-gold-warm/30"
          >
            <option value="">Tous les contes</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}

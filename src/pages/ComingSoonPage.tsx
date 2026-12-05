import { ZirinBrand } from '../components/ui/ZirinBrand';

interface ComingSoonPageProps {
  title: string;
  description: string;
}

/**
 * Contact & suggestions page with full-bleed evening kora & djembe backdrop
 * and high-contrast ivory typography.
 */
export function ComingSoonPage({ title, description }: ComingSoonPageProps) {
  return (
    <section className="relative flex min-h-full w-full flex-1 flex-col justify-between overflow-hidden px-6 pt-5 pb-24 sm:px-10 sm:pt-7 sm:pb-28 lg:px-16">
      {/* Full-bleed background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/contact-bg.jpg`}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        {/* Warm dark readability gradient so all texts stand out clearly */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20, 10, 4, 0.72) 0%, rgba(20, 10, 4, 0.48) 52%, rgba(20, 10, 4, 0.25) 100%)',
          }}
        />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between">
        <ZirinBrand />
        <ZirinBrand />
      </header>

      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-start py-10">
        <h1 className="max-w-xl text-3xl font-bold text-zirin-ivory [text-shadow:0_2px_18px_rgba(15,7,2,0.95),0_1px_4px_rgba(15,7,2,0.9)] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed font-medium text-zirin-sand [text-shadow:0_2px_14px_rgba(15,7,2,0.95),0_1px_3px_rgba(15,7,2,0.9)] sm:text-lg">
          {description}
        </p>
      </div>

      <div className="relative z-10 mx-auto hidden w-full max-w-5xl lg:block" aria-hidden="true" />
    </section>
  );
}

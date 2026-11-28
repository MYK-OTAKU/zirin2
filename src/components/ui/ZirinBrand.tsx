import { Link, useLocation } from 'react-router-dom';

interface ZirinBrandProps {
  className?: string;
}

/**
 * Brand mark for Zirin.
 * Adapts text color on the Home hero backdrop for crisp contrast.
 */
export function ZirinBrand({ className = '' }: ZirinBrandProps) {
  const { pathname } = useLocation();
  const isDarkBackdrop = pathname === '/' || pathname === '/contact';

  return (
    <Link
      to="/"
      aria-label="Zirin — Retour à l'accueil"
      className={`group inline-flex items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zirin-primary ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-zirin-ivory/40 bg-white p-0.5 shadow-md transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/zirin-logo.png`}
          alt=""
          className="h-full w-full object-contain"
        />
      </span>
      <span
        className={`font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl ${
          isDarkBackdrop
            ? 'text-zirin-ivory [text-shadow:0_2px_12px_rgba(20,10,4,0.85),0_1px_3px_rgba(20,10,4,0.9)]'
            : 'text-zirin-brown'
        }`}
      >
        Zirin
      </span>
    </Link>
  );
}

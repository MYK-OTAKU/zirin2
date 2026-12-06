import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AppDock } from '../navigation/AppDock';
import { PageTransition } from '../navigation/PageTransition';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { pathname } = useLocation();
  const isFullBleed = pathname === '/' || pathname === '/contact';
  const isRiddlesPage = pathname === '/devinettes';

  const isDarkCanvas = isFullBleed || isRiddlesPage;

  return (
    <div
      className={`relative flex h-dvh flex-col overflow-hidden transition-colors duration-200 ${
        isDarkCanvas ? 'bg-zirin-brown-deep text-zirin-ivory' : 'bg-zirin-ivory text-zirin-ink'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-zirin-brown focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zirin-ivory"
      >
        Aller au contenu principal
      </a>

      <main
        id="main-content"
        className={`zirin-main-scroll relative flex min-h-0 flex-1 flex-col ${
          isRiddlesPage
            ? 'riddles-main-scroll overflow-x-hidden overflow-y-auto pb-[72px] max-[640px]:pb-2'
            : `overflow-x-hidden overflow-y-auto ${isFullBleed ? 'pb-0 lg:overflow-hidden' : 'pb-24'}`
        }`}
      >
        <PageTransition>{children}</PageTransition>
      </main>

      <AppDock />
    </div>
  );
}

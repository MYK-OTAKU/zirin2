import { BookOpen, Home, MessageSquarePlus, Target, type LucideIcon } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  getActiveDestination,
  NAV_DESTINATIONS,
  type NavDestinationId,
} from '../../domain/navigation';
import { DockCharacter } from './DockCharacter';

const DESTINATION_ICONS: Record<NavDestinationId, LucideIcon> = {
  home: Home,
  riddles: Target,
  tales: BookOpen,
  contact: MessageSquarePlus,
};

export function AppDock() {
  const { pathname } = useLocation();
  const activeDestination = getActiveDestination(pathname);
  const isRiddlesPage = pathname === '/devinettes';

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 sm:bottom-4 ${
        isRiddlesPage ? 'riddles-mobile-static-dock' : ''
      }`}
    >
      <nav
        aria-label="Navigation principale"
        className="pointer-events-auto flex max-w-full items-center gap-1.5 rounded-[var(--radius-dock)] border border-zirin-brown/15 bg-zirin-ivory/95 p-1.5 shadow-[var(--shadow-dock)] backdrop-blur-md max-[420px]:gap-1 max-[420px]:p-1 sm:gap-2 sm:p-2"
      >
        <div className="hidden sm:block">
          <DockCharacter
            scene={isRiddlesPage ? 'seated' : activeDestination.scene}
            label={
              isRiddlesPage
                ? 'Personnage assis à une table'
                : activeDestination.sceneDescription
            }
          />
        </div>

        <ul className="flex items-center gap-1 sm:gap-1.5 max-[420px]:gap-0" role="list">
          {NAV_DESTINATIONS.map((item) => {
            const Icon = DESTINATION_ICONS[item.id];
            const isActive = activeDestination.id === item.id;

            return (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className={`group flex min-h-11 items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary sm:px-4 ${
                    isActive
                      ? 'bg-zirin-primary text-white shadow-sm'
                      : 'text-zirin-ink hover:bg-zirin-sand hover:text-zirin-brown'
                  } ${
                    isRiddlesPage
                      ? 'max-[420px]:gap-1 max-[420px]:px-1.5 max-[420px]:py-1 max-[420px]:text-[10px]'
                      : ''
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                    aria-hidden="true"
                  />
                  <span className={isActive ? 'inline' : 'hidden'}>
                    {item.label}
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

import type { ReactNode } from 'react';
import { ZirinBrand } from '../ui/ZirinBrand';

interface AppHeaderProps {
  rightAction?: ReactNode;
  className?: string;
}

/**
 * Uniform top header shared across all pages.
 * Keeps logo left-aligned and optional action right-aligned with consistent max-width.
 */
export function AppHeader({ rightAction, className = '' }: AppHeaderProps) {
  return (
    <header
      className={`relative z-10 mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between gap-3 ${className}`}
    >
      <ZirinBrand />
      {rightAction ? <div className="flex items-center gap-2">{rightAction}</div> : null}
    </header>
  );
}

interface HomeBackdropProps {
  className?: string;
}

/**
 * Illustrative hero backdrop inspired by West African storytelling evenings
 * (warm Sahel horizon, baobab & acacia silhouettes, griot storytelling scene).
 * Decorative only (aria-hidden), positioned so the griot sits cleanly between
 * the hero CTA buttons and the bottom navigation dock without any blurry veil.
 */
export function HomeBackdrop({ className = '' }: HomeBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <img
        src={`${import.meta.env.BASE_URL}images/hero-bg-baobab-wide.jpg`}
        alt=""
        decoding="async"
        fetchPriority="high"
        className="h-full w-full object-cover object-center"
      />

      {/* Subtle warm dark vignette so ivory hero text and the campfire glow both pop clearly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 42%, rgba(28, 14, 6, 0.38) 0%, rgba(28, 14, 6, 0.18) 65%, rgba(28, 14, 6, 0.32) 100%)',
        }}
      />
    </div>
  );
}

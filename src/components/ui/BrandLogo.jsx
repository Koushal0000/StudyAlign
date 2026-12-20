/**
 * Minimal original StudyAlign brand mark & wordmark.
 * Architectural "A" keystone with an aligned horizontal horizon bar in Soft Gold.
 */
export function BrandLogo({ theme = 'light', showWordmark = true, className = '' }) {
  const isDark = theme === 'dark';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="3"
          fill={isDark ? '#F8F7F2' : '#142D28'}
        />
        <path
          d="M9 22L16 8L23 22"
          stroke={isDark ? '#142D28' : '#F8F7F2'}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <path
          d="M12.5 17.5H19.5"
          stroke={isDark ? '#237A62' : '#D9B879'}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <circle
          cx="16"
          cy="23.75"
          r="1.25"
          fill={isDark ? '#237A62' : '#D9B879'}
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display text-[1.28rem] leading-none font-medium tracking-[-0.015em] ${
            isDark ? 'text-ivory' : 'text-forest'
          }`}
        >
          Study<span className={isDark ? 'text-gold' : 'text-emerald'}>Align</span>
        </span>
      )}
    </span>
  );
}

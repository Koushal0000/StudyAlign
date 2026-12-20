/**
 * Minimal original StudyAlign brand mark & wordmark.
 * Architectural "A" keystone with an aligned horizontal horizon bar in Champagne Gold.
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
          fill={isDark ? '#F8F5F0' : '#35294D'}
        />
        <path
          d="M9 22L16 8L23 22"
          stroke={isDark ? '#35294D' : '#F8F5F0'}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <path
          d="M12.5 17.5H19.5"
          stroke={isDark ? '#5142A6' : '#D9B879'}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <circle
          cx="16"
          cy="23.75"
          r="1.25"
          fill={isDark ? '#5142A6' : '#D9B879'}
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display text-[1.22rem] leading-none font-bold tracking-[-0.03em] ${
            isDark ? 'text-ivory' : 'text-aubergine'
          }`}
        >
          Study<span className={isDark ? 'text-gold' : 'text-indigo'}>Align</span>
        </span>
      )}
    </span>
  );
}

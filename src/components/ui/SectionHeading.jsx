/**
 * Editorial section header with gold/emerald eyebrow rule, Playfair headline,
 * and optional concise lead paragraph.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClass =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-3 mb-4">
          <span
            className={`inline-block h-px w-6 ${isDark ? 'bg-gold' : 'bg-emerald'}`}
            aria-hidden="true"
          />
          <span
            className={`eyebrow-label ${isDark ? 'text-gold' : 'text-emerald'}`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        id={id}
        className={`font-display text-[clamp(2rem,3.6vw,2.95rem)] leading-[1.12] font-normal tracking-[-0.02em] ${
          isDark ? 'text-ivory' : 'text-forest'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-[0.98rem] leading-[1.7] max-w-[58ch] ${
            isDark ? 'text-ivory/78' : 'text-ink-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

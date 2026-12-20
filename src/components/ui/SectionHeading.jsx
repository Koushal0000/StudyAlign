/**
 * Editorial section header with gold/indigo eyebrow rule, Plus Jakarta Sans headline,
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
            className={`inline-block h-px w-6 ${isDark ? 'bg-gold' : 'bg-indigo'}`}
            aria-hidden="true"
          />
          <span
            className={`eyebrow-label ${isDark ? 'text-gold' : 'text-indigo'}`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        id={id}
        className={`font-display text-[clamp(1.8rem,3.1vw,2.5rem)] leading-[1.16] font-semibold tracking-[-0.028em] ${
          isDark ? 'text-ivory' : 'text-aubergine'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-[0.98rem] leading-[1.7] max-w-[58ch] ${
            isDark ? 'text-ivory/80' : 'text-ink-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

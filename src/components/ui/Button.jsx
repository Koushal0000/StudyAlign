import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-indigo text-ivory hover:bg-indigo-dark border border-indigo hover:border-indigo-dark',
  aubergine:
    'bg-aubergine text-ivory hover:bg-aubergine-soft border border-aubergine hover:border-aubergine-soft',
  gold:
    'bg-gold text-plum hover:bg-[#e3c68c] border border-gold hover:border-[#e3c68c]',
  outline:
    'bg-transparent text-aubergine border border-aubergine/28 hover:border-indigo hover:text-indigo hover:bg-indigo/[0.04]',
  'outline-light':
    'bg-transparent text-ivory border border-ivory/35 hover:border-ivory hover:bg-ivory/10',
  ghost:
    'bg-transparent text-aubergine border border-transparent hover:text-indigo px-0',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-4 text-[0.8125rem] gap-1.5',
  md: 'h-11 px-5 text-[0.875rem] gap-2',
  lg: 'h-12 px-7 text-[0.9rem] gap-2.5',
};

/**
 * Reusable Button supporting router links, native buttons, and anchor tags.
 */
export function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const base =
    'group inline-flex items-center justify-center rounded-[2px] font-sans font-semibold tracking-[0.005em] transition-colors duration-200 whitespace-nowrap cursor-pointer active:translate-y-[0.5px]';
  const classes = `${base} ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary} ${
    variant === 'ghost' ? 'h-auto py-1 text-[0.875rem] gap-1.5' : SIZE_CLASSES[size] ?? SIZE_CLASSES.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={props.type ?? 'button'} className={classes} {...props}>
      {children}
    </button>
  );
}

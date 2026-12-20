import { motion, useReducedMotion } from 'framer-motion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Restrained motion wrapper that keeps content immediately readable
 * (never starts hidden at opacity: 0) and respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  delay = 0,
  y = 10,
  className = '',
  immediate = false,
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const safeOffset = Math.min(Math.max(y, 0), 10);
  const safeDelay = Math.min(delay, 0.08);

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 1, y: safeOffset }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: safeDelay, ease: EASE_EDITORIAL }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: safeOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.28, delay: safeDelay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

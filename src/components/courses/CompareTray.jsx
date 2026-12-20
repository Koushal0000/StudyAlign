import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { Button } from '../ui/Button';

export function CompareTray() {
  const {
    selectedCourses,
    maxSelection,
    isFull,
    removeCourse,
    clearComparison,
    statusMessage,
  } = useCompare();
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Polite live region for screen reader selection updates */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </div>

      <AnimatePresence>
        {selectedCourses.length > 0 && (
          <motion.div
            key="compare-tray"
            role="region"
            aria-label="Selected courses for comparison"
            data-surface="dark"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-midnight text-ivory on-dark shadow-[0_-14px_34px_-18px_rgba(13,33,29,0.55)]"
          >
            <div className="container-editorial py-3.5 sm:py-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4 min-w-0">
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="inline-flex items-center rounded-[2px] bg-gold px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-forest tabular-nums">
                    {selectedCourses.length} / {maxSelection}
                  </span>
                  <span className="text-[0.8rem] text-ivory/80">
                    {isFull ? 'Comparison selection full' : 'Select 1 more to compare'}
                  </span>
                </div>

                <ul className="flex flex-wrap items-center gap-2 min-w-0">
                  {selectedCourses.map((course) => (
                    <li
                      key={course.id}
                      className="inline-flex max-w-full items-center gap-2 rounded-[2px] border border-ivory/22 bg-forest px-2.5 py-1.5 text-[0.78rem] text-ivory"
                    >
                      <span className="truncate max-w-[200px] sm:max-w-[230px]">
                        {course.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeCourse(course.id)}
                        aria-label={`Remove ${course.title} from comparison`}
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-ivory/75 hover:bg-ivory/15 hover:text-ivory cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3 shrink-0 justify-end">
                <button
                  type="button"
                  onClick={clearComparison}
                  className="text-[0.8rem] font-medium text-ivory/75 hover:text-ivory transition-colors cursor-pointer"
                >
                  Clear
                </button>
                <Button to="/compare" variant="gold" size="sm">
                  <span>Compare Courses</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

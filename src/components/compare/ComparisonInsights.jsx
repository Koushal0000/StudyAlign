import { Clock, DollarSign, HelpCircle } from 'lucide-react';

export function ComparisonInsights({ insights }) {
  if (!insights) return null;

  const { tuition, duration } = insights;

  return (
    <section
      aria-labelledby="comparison-insights-heading"
      className="rounded-[2px] border border-rule-lavender bg-ivory p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-rule">
        <div>
          <span className="eyebrow-label text-indigo">Key Differences</span>
          <h2
            id="comparison-insights-heading"
            className="mt-1 font-display text-[1.24rem] font-semibold tracking-[-0.02em] text-aubergine"
          >
            Factual comparison snapshot
          </h2>
        </div>
        <span className="text-[0.76rem] text-ink-muted">
          Based on normalized full-course figures; neither course is ranked &ldquo;best&rdquo;.
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Tuition insight */}
        <div className="rounded-[2px] border border-rule-sand bg-sand/75 p-4 flex items-start gap-3.5">
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] bg-ivory border border-gold-muted/35 text-aubergine"
            aria-hidden="true"
          >
            {tuition.available ? (
              <DollarSign className="h-4 w-4 text-gold-muted" />
            ) : (
              <HelpCircle className="h-4 w-4 text-gold-muted" />
            )}
          </span>
          <div className="min-w-0">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Full-Course Tuition Difference
            </p>
            <p className="mt-1 font-display text-[1.28rem] font-bold tracking-[-0.02em] text-aubergine tabular-nums leading-snug">
              {tuition.label}
            </p>
            <p className="mt-1 text-[0.8rem] text-charcoal/82 leading-[1.45]">
              {!tuition.available
                ? 'One or both courses have unlisted tuition; difference cannot be calculated.'
                : tuition.equal
                  ? 'Both courses share the same normalized full-course tuition in USD.'
                  : `Lower normalized tuition: Course ${tuition.lowerCourse} (${tuition.lowerCourseTitle}).`}
            </p>
          </div>
        </div>

        {/* Duration insight */}
        <div className="rounded-[2px] border border-rule-lavender bg-lavender/65 p-4 flex items-start gap-3.5">
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] bg-ivory border border-rule-lavender text-indigo"
            aria-hidden="true"
          >
            <Clock className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Duration Difference
            </p>
            <p className="mt-1 font-display text-[1.28rem] font-bold tracking-[-0.02em] text-aubergine tabular-nums leading-snug">
              {duration.label}
            </p>
            <p className="mt-1 text-[0.8rem] text-charcoal/82 leading-[1.45]">
              {duration.equal
                ? 'Both programs run for the same number of months.'
                : `Shorter duration: Course ${duration.shorterCourse} (${duration.shorterCourseTitle}).`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

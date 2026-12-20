import { ArrowUpRight, Plus, X } from 'lucide-react';
import {
  formatDurationMonths,
  formatTuitionBasis,
  formatUSD,
  getEstimatedTotalTuition,
} from '../../utils/format';
import { CourseIcon } from '../courses/CourseIcon';
import { Button } from '../ui/Button';

export function CourseSummaryPanel({ slotLabel, course, variant = 'A', onRemove }) {
  const isA = variant === 'A';
  const surfaceClass = isA
    ? 'bg-lavender border-rule-lavender'
    : 'bg-sand border-rule-sand';
  const badgeClass = isA
    ? 'bg-indigo text-ivory'
    : 'bg-aubergine text-gold';
  const iconBoxClass = isA
    ? 'bg-ivory border-rule-lavender text-indigo'
    : 'bg-ivory border-rule-sand text-aubergine';

  if (!course) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-[2px] border border-dashed px-6 py-10 text-center min-h-[260px] ${
          isA
            ? 'border-indigo/30 bg-lavender/45'
            : 'border-gold-muted/45 bg-sand/55'
        }`}
      >
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-[2px] mb-3 ${badgeClass}`}
          aria-hidden="true"
        >
          <Plus className="h-4 w-4" />
        </span>
        <p className="font-display text-[1.12rem] font-semibold text-aubergine">
          Choose {slotLabel}
        </p>
        <p className="mt-1.5 text-[0.84rem] text-ink-muted max-w-[30ch]">
          Use the {slotLabel} selector above to pick any fictional course from the catalogue.
        </p>
      </div>
    );
  }

  const totalInfo = getEstimatedTotalTuition(course);
  const isMissingTuition = course.tuitionUSD === null || course.tuitionUSD === undefined;
  const isFullCourse = course.tuitionBasis === 'full course';

  return (
    <article
      className={`flex flex-col h-full rounded-[2px] border p-5 sm:p-6 ${surfaceClass}`}
      aria-label={`${slotLabel}: ${course.title}`}
    >
      {/* Top slot bar */}
      <div className="flex items-start justify-between gap-3 pb-4 border-b border-aubergine/12">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border ${iconBoxClass}`}
          >
            <CourseIcon iconKey={course.iconKey} className="h-[17px] w-[17px]" strokeWidth={1.65} />
          </span>
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2">
              <span
                className={`inline-flex items-center rounded-[2px] px-1.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.08em] ${badgeClass}`}
              >
                {slotLabel}
              </span>
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-muted tabular-nums">
                {course.code} &middot; {course.level}
              </span>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${course.title} from ${slotLabel}`}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-aubergine/15 bg-ivory/75 text-ink-muted hover:text-[#8B2626] hover:border-[#8B2626]/35 transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Title & institution */}
      <div className="pt-4">
        <h2 className="font-display text-[1.24rem] sm:text-[1.32rem] leading-[1.28] font-semibold tracking-[-0.015em] text-aubergine">
          {course.title}
        </h2>
        <p className="mt-1.5 text-[0.88rem] font-medium text-charcoal/90">
          {course.institution}
        </p>
        <p className="mt-0.5 text-[0.82rem] text-ink-muted">
          {course.city}, {course.country}
        </p>
      </div>

      {/* Tuition block */}
      <div className="mt-5 rounded-[2px] border border-aubergine/12 bg-ivory px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Quoted Tuition (USD)
          </span>
          <span
            className={`inline-flex items-center rounded-[2px] px-2 py-0.5 text-[0.63rem] font-semibold uppercase tracking-[0.07em] ${
              isMissingTuition
                ? 'bg-ivory-warm text-ink-muted border border-aubergine/15'
                : isFullCourse
                  ? 'bg-aubergine text-ivory'
                  : 'bg-sand text-aubergine border border-gold-muted/45'
            }`}
          >
            {isMissingTuition ? 'Not listed' : formatTuitionBasis(course.tuitionBasis)}
          </span>
        </div>

        {isMissingTuition ? (
          <div className="mt-1.5 flex items-baseline justify-between gap-2 flex-wrap">
            <p className="font-display text-[1.24rem] font-semibold text-charcoal/80 leading-none">
              Not listed
            </p>
            <span className="text-[0.72rem] text-ink-muted">Fee schedule pending</span>
          </div>
        ) : (
          <div className="mt-1.5 flex items-baseline justify-between gap-2 flex-wrap">
            <p className="font-display text-[1.42rem] font-bold tracking-[-0.025em] text-aubergine tabular-nums leading-none">
              {formatUSD(course.tuitionUSD)}
              {!isFullCourse && (
                <span className="ml-1 font-sans text-[0.75rem] font-medium text-ink-muted">
                  / yr
                </span>
              )}
            </p>
            {totalInfo?.isEstimate ? (
              <span className="text-[0.76rem] font-medium text-charcoal/85 tabular-nums">
                Est. total:{' '}
                <strong className="font-semibold text-aubergine">
                  {formatUSD(totalInfo.amount)}
                </strong>
              </span>
            ) : (
              <span className="text-[0.74rem] font-medium text-indigo">Total quoted fee</span>
            )}
          </div>
        )}
      </div>

      {/* Key metadata strip */}
      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-aubergine/12 pt-3.5 text-[0.82rem]">
        <div>
          <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-ink-muted">
            Duration
          </dt>
          <dd className="mt-0.5 font-semibold text-aubergine tabular-nums">
            {formatDurationMonths(course.durationMonths)}
          </dd>
        </div>
        <div>
          <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-ink-muted">
            Next Intake
          </dt>
          <dd className="mt-0.5 font-semibold text-aubergine tabular-nums">
            {course.intake}
          </dd>
        </div>
      </dl>

      {/* Counselling navigation action */}
      <div className="mt-auto pt-5">
        <Button
          to={`/counselling?course=${encodeURIComponent(course.id)}`}
          variant={isA ? 'primary' : 'aubergine'}
          size="md"
          className="w-full"
        >
          <span>Request Counselling</span>
          <ArrowUpRight
            className="h-4 w-4 text-gold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Button>
      </div>
    </article>
  );
}

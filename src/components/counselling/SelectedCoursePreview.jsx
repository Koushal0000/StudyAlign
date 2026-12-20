import { BookOpen } from 'lucide-react';
import {
  formatDurationMonths,
  formatTuitionBasis,
  formatUSD,
  getEstimatedTotalTuition,
} from '../../utils/format';
import { CourseIcon } from '../courses/CourseIcon';

export function SelectedCoursePreview({ course }) {
  if (!course) {
    return (
      <aside
        aria-label="Selected course summary"
        className="rounded-[2px] border border-rule-sand bg-sand p-6 lg:sticky lg:top-[92px]"
      >
        <div className="inline-flex items-center gap-2.5 mb-2">
          <span className="inline-block h-px w-5 bg-aubergine/50" aria-hidden="true" />
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-aubergine">
            Selected Course
          </span>
        </div>
        <div className="mt-5 flex flex-col items-start rounded-[2px] border border-dashed border-aubergine/25 bg-ivory/75 p-5">
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-lavender text-indigo mb-3"
            aria-hidden="true"
          >
            <BookOpen className="h-4 w-4" />
          </span>
          <h2 className="font-display text-[1.12rem] font-semibold text-aubergine">
            No course selected yet
          </h2>
          <p className="mt-1.5 text-[0.84rem] leading-[1.6] text-ink-muted">
            Pick a fictional course from the dropdown to review its duration, intake, and
            normalized USD tuition alongside your mock enquiry.
          </p>
        </div>
      </aside>
    );
  }

  const totalInfo = getEstimatedTotalTuition(course);
  const isMissingTuition = course.tuitionUSD === null || course.tuitionUSD === undefined;
  const isFullCourse = course.tuitionBasis === 'full course';

  return (
    <aside
      aria-label={`Selected course summary: ${course.title}`}
      className="rounded-[2px] border border-rule-sand bg-sand p-6 lg:sticky lg:top-[92px]"
    >
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-aubergine/15">
        <span className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-aubergine">
          <span className="inline-block h-px w-5 bg-indigo" aria-hidden="true" />
          Selected Course
        </span>
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-indigo tabular-nums">
          {course.code} &middot; {course.level}
        </span>
      </div>

      <div className="pt-5 flex items-start gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-rule-sand bg-ivory text-aubergine">
          <CourseIcon iconKey={course.iconKey} className="h-[18px] w-[18px]" strokeWidth={1.65} />
        </span>
        <div className="min-w-0">
          <h2 className="font-display text-[1.2rem] leading-[1.28] font-semibold tracking-[-0.015em] text-aubergine">
            {course.title}
          </h2>
          <p className="mt-1 text-[0.86rem] font-medium text-charcoal/90">
            {course.institution}
          </p>
          <p className="text-[0.8rem] text-ink-muted">
            {course.city}, {course.country}
          </p>
        </div>
      </div>

      {/* Tuition block */}
      <div className="mt-5 rounded-[2px] border border-aubergine/15 bg-ivory px-4 py-3.5">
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
            <p className="font-display text-[1.38rem] font-bold tracking-[-0.025em] text-aubergine tabular-nums leading-none">
              {formatUSD(course.tuitionUSD)}
              {!isFullCourse && (
                <span className="ml-1 font-sans text-[0.74rem] font-medium text-ink-muted">
                  / yr
                </span>
              )}
            </p>

            {totalInfo?.isEstimate ? (
              <span className="text-[0.74rem] font-medium text-charcoal/85 tabular-nums">
                Est. total:{' '}
                <strong className="font-semibold text-aubergine">
                  {formatUSD(totalInfo.amount)}
                </strong>
              </span>
            ) : (
              <span className="text-[0.73rem] font-medium text-indigo">Total quoted fee</span>
            )}
          </div>
        )}
      </div>

      {/* Key metadata */}
      <dl className="mt-4 divide-y divide-aubergine/12 border-t border-aubergine/12 text-[0.84rem]">
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="text-ink-muted">Study level</dt>
          <dd className="font-semibold text-aubergine">{course.level}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="text-ink-muted">Duration</dt>
          <dd className="font-semibold text-aubergine tabular-nums">
            {formatDurationMonths(course.durationMonths)}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="text-ink-muted">Next intake</dt>
          <dd className="font-semibold text-aubergine tabular-nums">{course.intake}</dd>
        </div>
      </dl>

      <p className="mt-4 pt-3.5 border-t border-aubergine/12 text-[0.74rem] leading-[1.55] text-ink-muted">
        Fictional institution and fee details for demonstration purposes. Estimated totals
        assume unchanged annual tuition and exclude living expenses.
      </p>
    </aside>
  );
}

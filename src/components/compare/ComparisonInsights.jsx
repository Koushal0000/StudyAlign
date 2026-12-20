import { Clock, DollarSign, HelpCircle } from 'lucide-react';
import { formatDurationMonths, formatUSD } from '../../utils/format';

function MetricBar({ label, courseTitle, valueLabel, percent, barClass, trackClass }) {
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between gap-2 text-[0.76rem]">
        <span className="font-medium text-charcoal truncate" title={`${label}: ${courseTitle}`}>
          <strong className="font-semibold text-aubergine">{label}</strong>
          <span className="hidden sm:inline text-ink-muted"> &middot; {courseTitle}</span>
        </span>
        <span className="font-semibold text-aubergine tabular-nums shrink-0">{valueLabel}</span>
      </div>
      <div
        className={`h-2.5 w-full rounded-[2px] overflow-hidden ${trackClass}`}
        aria-hidden="true"
      >
        <div
          className={`h-full rounded-[2px] transition-[width] duration-300 ease-out ${barClass}`}
          style={{ width: `${Math.max(percent, 2)}%` }}
        />
      </div>
    </div>
  );
}

export function ComparisonInsights({ insights, courseA, courseB }) {
  if (!insights) return null;

  const { tuition, duration } = insights;
  const titleA = courseA?.title ?? 'Course A';
  const titleB = courseB?.title ?? 'Course B';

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
          Zero-based normalized scales; neither course is ranked &ldquo;best&rdquo;.
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Tuition insight & zero-based bar comparison */}
        <div className="rounded-[2px] border border-rule-sand bg-sand/75 p-4 flex flex-col gap-4">
          <div className="flex items-start gap-3.5">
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
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Full-Course Tuition Difference
              </p>
              <p className="mt-1 font-display text-[1.28rem] font-bold tracking-[-0.02em] text-aubergine tabular-nums leading-snug">
                {tuition.label}
              </p>
              <p className="mt-1 text-[0.8rem] text-charcoal/85 leading-[1.45]">
                {!tuition.available
                  ? 'One or both courses have unlisted tuition; difference cannot be calculated.'
                  : tuition.equal
                    ? 'Both courses share the same normalized full-course tuition in USD.'
                    : `Lower normalized tuition: Course ${tuition.lowerCourse} (${tuition.lowerCourseTitle}).`}
              </p>
            </div>
          </div>

          {tuition.available ? (
            <div className="pt-3 border-t border-aubergine/12 space-y-2.5">
              <MetricBar
                label="Course A"
                courseTitle={titleA}
                valueLabel={`${formatUSD(tuition.amountA)}${tuition.isEstimateA ? ' est.' : ''}`}
                percent={tuition.percentA}
                barClass="bg-indigo"
                trackClass="bg-ivory border border-aubergine/10"
              />
              <MetricBar
                label="Course B"
                courseTitle={titleB}
                valueLabel={`${formatUSD(tuition.amountB)}${tuition.isEstimateB ? ' est.' : ''}`}
                percent={tuition.percentB}
                barClass="bg-gold-muted"
                trackClass="bg-ivory border border-aubergine/10"
              />
              <p className="text-[0.72rem] text-ink-muted tabular-nums">
                Scale: $0 to {formatUSD(tuition.maxAmount)} normalized total
              </p>
            </div>
          ) : (
            <div className="pt-3 border-t border-aubergine/12 space-y-1.5 text-[0.78rem] text-ink-muted">
              <div className="flex items-baseline justify-between gap-2">
                <span>
                  <strong className="font-semibold text-aubergine">Course A</strong> tuition
                </span>
                <span className="font-semibold text-charcoal tabular-nums">
                  {tuition.amountA !== null ? formatUSD(tuition.amountA) : 'Not listed'}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span>
                  <strong className="font-semibold text-aubergine">Course B</strong> tuition
                </span>
                <span className="font-semibold text-charcoal tabular-nums">
                  {tuition.amountB !== null ? formatUSD(tuition.amountB) : 'Not listed'}
                </span>
              </div>
              <p className="pt-1 text-[0.74rem] text-ink-muted">
                Visual comparison bar hidden because unlisted tuition is never treated as $0.
              </p>
            </div>
          )}
        </div>

        {/* Duration insight & zero-based bar comparison */}
        <div className="rounded-[2px] border border-rule-lavender bg-lavender/65 p-4 flex flex-col gap-4">
          <div className="flex items-start gap-3.5">
            <span
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] bg-ivory border border-rule-lavender text-indigo"
              aria-hidden="true"
            >
              <Clock className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Duration Difference
              </p>
              <p className="mt-1 font-display text-[1.28rem] font-bold tracking-[-0.02em] text-aubergine tabular-nums leading-snug">
                {duration.label}
              </p>
              <p className="mt-1 text-[0.8rem] text-charcoal/85 leading-[1.45]">
                {duration.equal
                  ? 'Both programs run for the same number of months.'
                  : `Shorter duration: Course ${duration.shorterCourse} (${duration.shorterCourseTitle}).`}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-aubergine/12 space-y-2.5">
            <MetricBar
              label="Course A"
              courseTitle={titleA}
              valueLabel={formatDurationMonths(duration.monthsA)}
              percent={duration.percentA}
              barClass="bg-indigo"
              trackClass="bg-ivory border border-aubergine/10"
            />
            <MetricBar
              label="Course B"
              courseTitle={titleB}
              valueLabel={formatDurationMonths(duration.monthsB)}
              percent={duration.percentB}
              barClass="bg-gold-muted"
              trackClass="bg-ivory border border-aubergine/10"
            />
            <p className="text-[0.72rem] text-ink-muted tabular-nums">
              Scale: 0 to {duration.maxMonths} months
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MinusCircle,
  Plus,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  formatDurationMonths,
  formatTuitionBasis,
  formatUSD,
  getEstimatedTotalTuition,
} from '../../utils/format';
import { FIT_CATEGORIES } from '../../utils/matching';
import { CourseIcon } from './CourseIcon';

const FIT_BADGE_STYLES = {
  [FIT_CATEGORIES.STRONG]: {
    wrapper: 'bg-indigo text-ivory border border-indigo',
    icon: CheckCircle2,
    accentBorder: 'border-l-[3px] border-l-indigo',
  },
  [FIT_CATEGORIES.POTENTIAL]: {
    wrapper: 'bg-sand text-aubergine border border-gold-muted/55',
    icon: AlertTriangle,
    accentBorder: 'border-l-[3px] border-l-gold-muted',
  },
  [FIT_CATEGORIES.LIMITED]: {
    wrapper: 'bg-ivory-warm text-charcoal border border-aubergine/20',
    icon: MinusCircle,
    accentBorder: 'border-l-[3px] border-l-ink-muted/55',
  },
};

function CheckStatusIcon({ status }) {
  if (status === 'met') {
    return <CheckCircle2 className="h-3.5 w-3.5 text-indigo shrink-0 mt-0.5" aria-hidden="true" />;
  }
  if (status === 'unknown') {
    return <HelpCircle className="h-3.5 w-3.5 text-gold-muted shrink-0 mt-0.5" aria-hidden="true" />;
  }
  return <XCircle className="h-3.5 w-3.5 text-[#8B2626] shrink-0 mt-0.5" aria-hidden="true" />;
}

/**
 * Signature StudyAlign tuition presentation block.
 * - Full course: Soft Lavender tint, quoted total fee (no duplicate figure)
 * - Annual: subtle Warm Sand panel highlighting estimated full-course total
 * - Missing: neutral Warm Ivory surface clearly labelled "Not listed"
 */
function TuitionPanel({ course, compact = false }) {
  const totalInfo = getEstimatedTotalTuition(course);
  const isMissingTuition = course.tuitionUSD === null || course.tuitionUSD === undefined;
  const isFullCourse = course.tuitionBasis === 'full course';

  const surfaceClass = isMissingTuition
    ? 'border-rule bg-ivory-warm/70'
    : isFullCourse
      ? 'border-rule-lavender bg-lavender/65'
      : 'border-gold-muted/40 bg-sand';

  return (
    <div className={`rounded-[2px] border px-3.5 ${compact ? 'py-2.5' : 'py-3'} ${surfaceClass}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Tuition (USD)
        </span>
        <span
          className={`inline-flex items-center rounded-[2px] px-2 py-0.5 text-[0.63rem] font-semibold uppercase tracking-[0.07em] ${
            isMissingTuition
              ? 'bg-white text-ink-muted border border-aubergine/15'
              : isFullCourse
                ? 'bg-aubergine text-ivory'
                : 'bg-ivory text-aubergine border border-gold-muted/45'
          }`}
        >
          {isMissingTuition ? 'Not listed' : formatTuitionBasis(course.tuitionBasis)}
        </span>
      </div>

      {isMissingTuition ? (
        <div className="mt-1.5 flex items-baseline justify-between gap-2 flex-wrap">
          <p className="font-display text-[1.18rem] leading-none font-semibold tracking-[-0.015em] text-charcoal/80">
            Not listed
          </p>
          <span className="text-[0.72rem] text-ink-muted">Fee schedule pending</span>
        </div>
      ) : (
        <div className="mt-1.5 flex items-baseline justify-between gap-2 flex-wrap">
          <p className="font-display text-[1.32rem] leading-none font-bold tracking-[-0.025em] text-aubergine tabular-nums">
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
            <span className="text-[0.73rem] font-medium text-indigo">
              Total quoted fee
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function CourseCard({
  course,
  layout = 'list',
  evaluation = null,
  isSelected = false,
  isCompareFull = false,
  isHighlighted = false,
  onToggleCompare,
}) {
  const [expanded, setExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const isGrid = layout === 'grid';
  const compareDisabled = !isSelected && isCompareFull;

  const badge = evaluation ? FIT_BADGE_STYLES[evaluation.category] : null;
  const BadgeIcon = badge?.icon;

  return (
    <article
      id={`course-${course.id}`}
      className={`group scroll-mt-[96px] flex flex-col h-full rounded-[2px] border bg-ivory transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_12px_26px_-22px_rgba(33,28,53,0.34)] ${
        isHighlighted
          ? 'border-indigo ring-1 ring-indigo/40'
          : 'border-rule-lavender hover:border-indigo/50'
      } ${badge ? badge.accentBorder : ''}`}
    >
      <div className="flex flex-col flex-1 p-5">
        {/* Top meta row with Soft Lavender subject icon container */}
        <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-rule/85">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-rule-lavender bg-lavender text-indigo transition-colors group-hover:border-indigo/35">
              <CourseIcon iconKey={course.iconKey} className="h-[17px] w-[17px]" strokeWidth={1.65} />
            </span>

            <div className="min-w-0">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-indigo tabular-nums leading-snug">
                {course.code}
                <span className="mx-1.5 text-rule font-normal" aria-hidden="true">
                  /
                </span>
                <span className="text-aubergine/90">{course.subjectCategory}</span>
              </p>
              <p className="text-[0.72rem] font-medium text-ink-muted leading-snug">
                {course.level} &middot; {course.country}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
            {isHighlighted && (
              <span className="inline-flex items-center rounded-[2px] border border-indigo/35 bg-lavender px-2 py-0.5 text-[0.64rem] font-semibold uppercase tracking-[0.07em] text-indigo">
                Featured selection
              </span>
            )}

            {badge && BadgeIcon && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 text-[0.7rem] font-semibold tracking-[0.02em] ${badge.wrapper}`}
              >
                <BadgeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{evaluation.category}</span>
              </span>
            )}
          </div>
        </div>

        {/* Body layout: compact vertical for Browse 2-col grid, balanced split for Evaluate list */}
        {isGrid ? (
          <div className="mt-4 flex flex-col flex-1">
            <h3 className="font-display text-[1.14rem] sm:text-[1.18rem] leading-[1.3] font-semibold tracking-[-0.015em] text-aubergine group-hover:text-indigo transition-colors">
              {course.title}
            </h3>

            <p className="mt-1.5 text-[0.84rem] font-medium text-charcoal/90">
              {course.institution}
              <span className="mx-1.5 text-rule font-normal" aria-hidden="true">
                &middot;
              </span>
              <span className="font-normal text-ink-muted">{course.city}</span>
            </p>

            <p className="mt-2.5 text-[0.84rem] leading-[1.58] text-ink-muted">
              {course.summary}
            </p>

            <dl className="mt-4 mb-4 grid grid-cols-3 gap-2 border-y border-rule/80 py-2.5 text-[0.76rem]">
              <div>
                <dt className="text-[0.64rem] uppercase tracking-[0.08em] text-ink-muted">
                  Duration
                </dt>
                <dd className="mt-0.5 font-semibold text-aubergine tabular-nums leading-snug">
                  {formatDurationMonths(course.durationMonths)}
                </dd>
              </div>
              <div>
                <dt className="text-[0.64rem] uppercase tracking-[0.08em] text-ink-muted">
                  Intake
                </dt>
                <dd className="mt-0.5 font-semibold text-aubergine tabular-nums leading-snug">
                  {course.intake}
                </dd>
              </div>
              <div>
                <dt className="text-[0.64rem] uppercase tracking-[0.08em] text-ink-muted">
                  Sample min
                </dt>
                <dd className="mt-0.5 font-semibold text-aubergine tabular-nums leading-snug">
                  {course.minScore}% &middot; {course.minQualification === 'High School' ? 'HS' : 'Deg.'}
                </dd>
              </div>
            </dl>

            <div className="mt-auto">
              <TuitionPanel course={course} compact />
            </div>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12 xl:items-start">
            <div className="xl:col-span-7">
              <h3 className="font-display text-[1.18rem] sm:text-[1.24rem] leading-[1.28] font-semibold tracking-[-0.015em] text-aubergine group-hover:text-indigo transition-colors">
                {course.title}
              </h3>

              <p className="mt-1 text-[0.86rem] font-medium text-charcoal/90">
                {course.institution}
                <span className="mx-1.5 text-rule font-normal" aria-hidden="true">
                  &middot;
                </span>
                <span className="font-normal text-ink-muted">
                  {course.city}, {course.country}
                </span>
              </p>

              <p className="mt-2 text-[0.85rem] leading-[1.58] text-ink-muted max-w-[58ch]">
                {course.summary}
              </p>

              <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.8rem]">
                <div className="flex items-baseline gap-1.5">
                  <dt className="text-ink-muted">Duration:</dt>
                  <dd className="font-semibold text-aubergine tabular-nums">
                    {formatDurationMonths(course.durationMonths)}
                  </dd>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <dt className="text-ink-muted">Intake:</dt>
                  <dd className="font-semibold text-aubergine tabular-nums">{course.intake}</dd>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <dt className="text-ink-muted">Sample min:</dt>
                  <dd className="font-semibold text-aubergine tabular-nums">
                    {course.minScore}% ({course.minQualification})
                  </dd>
                </div>
              </dl>
            </div>

            <div className="xl:col-span-5">
              <TuitionPanel course={course} />
            </div>
          </div>
        )}

        {/* Compact evaluation summary line when active */}
        {evaluation && (
          <p className="mt-3.5 rounded-[2px] border border-rule-lavender bg-lavender/65 px-3 py-2 text-[0.8rem] text-aubergine">
            {evaluation.summary}
          </p>
        )}

        {/* Footer action row — aligned cleanly across cards */}
        <div
          className={`${
            isGrid ? 'mt-3.5' : 'mt-4'
          } pt-3.5 border-t border-rule/85 flex flex-wrap items-center justify-between gap-2.5`}
        >
          {evaluation ? (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-controls={`explain-${course.id}`}
              className="inline-flex items-center gap-1.5 h-9 text-[0.81rem] font-semibold text-indigo hover:text-aubergine transition-colors cursor-pointer"
            >
              <span>{expanded ? 'Hide match details' : 'View match details'}</span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          ) : (
            <span className="text-[0.76rem] text-ink-muted">
              {course.minQualification} entry &middot; {course.delivery}
            </span>
          )}

          <div className="flex items-center gap-2 ml-auto">
            {compareDisabled && !isGrid && (
              <span className="hidden sm:inline text-[0.73rem] text-ink-muted">
                Compare tray full (2/2)
              </span>
            )}
            <button
              type="button"
              onClick={() => onToggleCompare(course.id)}
              disabled={compareDisabled}
              aria-pressed={isSelected}
              title={
                compareDisabled
                  ? 'Maximum of 2 courses selected. Remove one to add this course.'
                  : isSelected
                    ? 'Remove from comparison'
                    : 'Add to comparison'
              }
              className={`inline-flex h-9 items-center gap-1.5 rounded-[2px] border px-3 text-[0.8rem] font-semibold transition-colors whitespace-nowrap ${
                isSelected
                  ? 'border-indigo bg-indigo text-ivory hover:bg-indigo-dark cursor-pointer'
                  : compareDisabled
                    ? 'border-aubergine/12 bg-ivory-warm text-ink-muted/70 cursor-not-allowed'
                    : 'border-aubergine/24 bg-white text-aubergine hover:border-indigo hover:text-indigo cursor-pointer'
              }`}
            >
              {isSelected ? (
                <>
                  <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{compareDisabled && isGrid ? 'Tray full' : 'Add to Compare'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable transparent rule-based explanation panel */}
      <AnimatePresence initial={false}>
        {evaluation && expanded && (
          <motion.div
            id={`explain-${course.id}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-rule bg-white/85"
          >
            <div className="p-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <h4 className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-aubergine pb-2 border-b border-aubergine/15">
                  Mandatory Sample Requirements
                </h4>
                <ul className="mt-3 space-y-2">
                  {evaluation.mandatoryChecks.map((check) => (
                    <li
                      key={check.id}
                      className="flex items-start gap-2 text-[0.81rem] leading-[1.5] text-charcoal"
                    >
                      <CheckStatusIcon status={check.status} />
                      <span>
                        <strong className="font-semibold text-aubergine">{check.label}:</strong>{' '}
                        {check.message}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-aubergine pb-2 border-b border-aubergine/15">
                  Preferences &amp; Budget Check
                </h4>
                <ul className="mt-3 space-y-2">
                  {evaluation.preferenceChecks.map((check) => (
                    <li
                      key={check.id}
                      className="flex items-start gap-2 text-[0.81rem] leading-[1.5] text-charcoal"
                    >
                      <CheckStatusIcon status={check.status} />
                      <span>
                        <strong className="font-semibold text-aubergine">{check.label}:</strong>{' '}
                        {check.message}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="px-5 pb-4 text-[0.73rem] text-ink-muted">
              Rule-based demonstration only — not an official university admission assessment.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

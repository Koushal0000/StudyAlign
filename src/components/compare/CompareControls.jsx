import { ArrowLeftRight, RotateCcw, X } from 'lucide-react';
import { SAMPLE_COURSES } from '../../data/courses';
import { Button } from '../ui/Button';

export function CompareControls({
  slotIds,
  onSelectSlot,
  onClearSlot,
  onSwap,
  onReset,
}) {
  const [idA, idB] = slotIds;
  const hasAny = Boolean(idA || idB);
  const canSwap = Boolean(idA || idB) && idA !== idB;

  return (
    <div className="rounded-[2px] border border-rule-lavender bg-ivory p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
        {/* Course A selector */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor="select-course-a"
              className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-aubergine"
            >
              <span
                className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] bg-indigo text-[0.68rem] font-bold text-ivory"
                aria-hidden="true"
              >
                A
              </span>
              <span>Course A</span>
            </label>
            {idA && (
              <button
                type="button"
                onClick={() => onClearSlot(0)}
                aria-label="Remove Course A"
                className="inline-flex items-center gap-1 text-[0.74rem] font-semibold text-ink-muted hover:text-[#8B2626] transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            )}
          </div>
          <select
            id="select-course-a"
            value={idA ?? ''}
            onChange={(e) => onSelectSlot(0, e.target.value)}
            className="h-11 w-full rounded-[2px] border border-rule-lavender bg-white px-3.5 text-[0.88rem] text-charcoal transition-colors hover:border-indigo/55 focus:border-indigo"
          >
            <option value="">Select Course A...</option>
            {SAMPLE_COURSES.map((course) => {
              const disabledByOther = idB === course.id;
              return (
                <option key={course.id} value={course.id} disabled={disabledByOther}>
                  {course.code} — {course.title} ({course.country})
                  {disabledByOther ? ' (selected in Course B)' : ''}
                </option>
              );
            })}
          </select>
        </div>

        {/* Swap button */}
        <div className="flex items-center justify-center lg:pb-[2px]">
          <button
            type="button"
            onClick={onSwap}
            disabled={!canSwap}
            aria-label="Swap Course A and Course B"
            title={canSwap ? 'Swap Course A and Course B' : 'Select at least one course to swap'}
            className={`inline-flex h-10 w-full lg:w-10 items-center justify-center gap-2 rounded-[2px] border text-[0.8rem] font-semibold transition-colors ${
              canSwap
                ? 'border-aubergine/22 bg-white text-aubergine hover:border-indigo hover:text-indigo cursor-pointer'
                : 'border-rule bg-ivory-warm text-ink-muted/60 cursor-not-allowed'
            }`}
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            <span className="lg:hidden">Swap Courses</span>
          </button>
        </div>

        {/* Course B selector */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor="select-course-b"
              className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-aubergine"
            >
              <span
                className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] bg-aubergine text-[0.68rem] font-bold text-gold"
                aria-hidden="true"
              >
                B
              </span>
              <span>Course B</span>
            </label>
            {idB && (
              <button
                type="button"
                onClick={() => onClearSlot(1)}
                aria-label="Remove Course B"
                className="inline-flex items-center gap-1 text-[0.74rem] font-semibold text-ink-muted hover:text-[#8B2626] transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            )}
          </div>
          <select
            id="select-course-b"
            value={idB ?? ''}
            onChange={(e) => onSelectSlot(1, e.target.value)}
            className="h-11 w-full rounded-[2px] border border-rule-sand bg-white px-3.5 text-[0.88rem] text-charcoal transition-colors hover:border-indigo/55 focus:border-indigo"
          >
            <option value="">Select Course B...</option>
            {SAMPLE_COURSES.map((course) => {
              const disabledByOther = idA === course.id;
              return (
                <option key={course.id} value={course.id} disabled={disabledByOther}>
                  {course.code} — {course.title} ({course.country})
                  {disabledByOther ? ' (selected in Course A)' : ''}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {hasAny && (
        <div className="mt-4 pt-3.5 border-t border-rule flex flex-wrap items-center justify-between gap-3">
          <p className="text-[0.8rem] text-ink-muted">
            {idA && idB
              ? 'Both slots filled. Swap positions or replace either course at any time.'
              : 'Select one more course to unlock insights and the full comparison table.'}
          </p>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onReset}
            className="shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset comparison</span>
          </Button>
        </div>
      )}
    </div>
  );
}

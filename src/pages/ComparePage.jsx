import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Scale, Sparkles } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { buildComparisonRows, getComparisonInsights } from '../utils/compare';
import { CompareHero } from '../components/compare/CompareHero';
import { CompareControls } from '../components/compare/CompareControls';
import { CourseSummaryPanel } from '../components/compare/CourseSummaryPanel';
import { ComparisonInsights } from '../components/compare/ComparisonInsights';
import { ComparisonTable } from '../components/compare/ComparisonTable';
import { Button } from '../components/ui/Button';

export function ComparePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sampleParam = searchParams.get('sample');

  const {
    slots,
    slotCourses,
    setSlot,
    clearSlot,
    swapSlots,
    clearComparison,
    loadSampleComparison,
    statusMessage,
  } = useCompare();

  const [differencesOnly, setDifferencesOnly] = useState(false);

  // Only populate sample courses when explicitly arriving via ?sample=true.
  // Normal navigation to /compare preserves existing selections.
  useEffect(() => {
    if (sampleParam !== 'true') return;
    loadSampleComparison();
    setDifferencesOnly(false);
    const next = new URLSearchParams(searchParams);
    next.delete('sample');
    setSearchParams(next, { replace: true });
  }, [sampleParam, loadSampleComparison, searchParams, setSearchParams]);

  const [courseA, courseB] = slotCourses;
  const bothSelected = Boolean(courseA && courseB);
  const noneSelected = !courseA && !courseB;

  const insights = useMemo(
    () => (bothSelected ? getComparisonInsights(courseA, courseB) : null),
    [bothSelected, courseA, courseB]
  );

  const comparisonRows = useMemo(
    () => (bothSelected ? buildComparisonRows(courseA, courseB) : []),
    [bothSelected, courseA, courseB]
  );

  const handleReset = () => {
    clearComparison();
    setDifferencesOnly(false);
  };

  return (
    <div className="bg-ivory min-h-[calc(100vh-72px)]">
      {/* Live status region for screen-reader announcements */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </div>

      <CompareHero />

      <section className="bg-lavender/55 border-b border-rule-lavender py-8 sm:py-10 lg:py-12">
        <div className="container-editorial space-y-6">
          {/* Course A / Course B selection controls */}
          <CompareControls
            slotIds={slots}
            onSelectSlot={setSlot}
            onClearSlot={clearSlot}
            onSwap={swapSlots}
            onReset={handleReset}
          />

          {/* Empty state when neither course is selected */}
          {noneSelected ? (
            <div className="rounded-[2px] border border-rule-lavender bg-ivory px-6 py-12 text-center">
              <span
                className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-[2px] bg-lavender border border-rule-lavender text-indigo"
                aria-hidden="true"
              >
                <Scale className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <h2 className="mt-4 font-display text-[1.4rem] font-semibold tracking-[-0.02em] text-aubergine">
                Select two courses to begin comparing.
              </h2>
              <p className="mx-auto mt-2 max-w-[46ch] text-[0.9rem] leading-[1.6] text-ink-muted">
                Choose Course A and Course B using the selectors above, or shortlist programs
                directly from the course catalogue.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => {
                    loadSampleComparison();
                    setDifferencesOnly(false);
                  }}
                >
                  <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Load Sample Comparison</span>
                </Button>
                <Button to="/courses" variant="outline" size="md">
                  <span>Explore Courses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/courses?mode=evaluate" variant="outline" size="md">
                  <span>Evaluate My Profile</span>
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Balanced side-by-side summary panels */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 items-stretch">
                <CourseSummaryPanel
                  slotLabel="Course A"
                  course={courseA}
                  variant="A"
                  onRemove={() => clearSlot(0)}
                />
                <CourseSummaryPanel
                  slotLabel="Course B"
                  course={courseB}
                  variant="B"
                  onRemove={() => clearSlot(1)}
                />
              </div>

              {/* Partial state helper */}
              {!bothSelected && (
                <div className="rounded-[2px] border border-gold-muted/40 bg-sand px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[0.84rem] text-aubergine">
                  <span>
                    <strong className="font-semibold">One course selected:</strong> pick a
                    second course above to view tuition differences, duration insights, and the
                    attribute matrix.
                  </span>
                  <Button to="/courses" variant="outline" size="sm" className="w-fit bg-ivory">
                    Browse catalogue
                  </Button>
                </div>
              )}

              {/* Full comparison experience when both courses selected */}
              {bothSelected && (
                <>
                  <ComparisonInsights
                    insights={insights}
                    courseA={courseA}
                    courseB={courseB}
                  />
                  <ComparisonTable
                    courseA={courseA}
                    courseB={courseB}
                    rows={comparisonRows}
                    differencesOnly={differencesOnly}
                    onToggleDifferencesOnly={() => setDifferencesOnly((prev) => !prev)}
                  />
                </>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

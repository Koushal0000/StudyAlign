import { useCompare } from '../context/CompareContext';
import { PlaceholderPage } from '../components/ui/PlaceholderPage';
import { formatDurationMonths, formatUSD } from '../utils/format';

export function ComparePage() {
  const { selectedCourses, maxSelection, removeCourse } = useCompare();

  return (
    <>
      <PlaceholderPage
        eyebrow="Course Comparison"
        title="Weigh your shortlisted options side by side."
        description="The full side-by-side comparison workspace will be implemented in Milestone 3. Any courses selected in Explore Courses are already preserved here across navigation."
        routeLabel="/compare"
        plannedItems={[
          'Clean column-by-column comparison for up to two selected courses',
          'Explicit annual vs. full-course USD tuition basis alignment',
          'Quick summary ready to bring into a mock counselling session',
        ]}
        primaryAction={{ label: 'Explore Courses', to: '/courses' }}
        secondaryAction={{ label: 'Return Home', to: '/' }}
      />

      {selectedCourses.length > 0 && (
        <section
          aria-labelledby="selected-preview-heading"
          className="bg-sage border-b border-rule-sage py-12"
        >
          <div className="container-editorial">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-forest/15">
              <h2
                id="selected-preview-heading"
                className="font-display text-[1.5rem] font-normal text-forest"
              >
                Preserved comparison selection ({selectedCourses.length} / {maxSelection})
              </h2>
              <span className="text-[0.8rem] text-ink-muted">
                Ready for Milestone 3 comparison view
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {selectedCourses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-[2px] border border-forest/14 bg-white p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-emerald tabular-nums">
                      {course.code} &middot; {course.country}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.28rem] text-forest">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-[0.84rem] text-ink-muted">
                      {course.institution} &middot; {formatDurationMonths(course.durationMonths)}{' '}
                      &middot; {formatUSD(course.tuitionUSD)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCourse(course.id)}
                    className="text-[0.78rem] font-semibold text-ink-muted hover:text-[#8B2626] transition-colors cursor-pointer shrink-0"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

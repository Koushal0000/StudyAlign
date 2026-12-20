import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HelpCircle, SearchX } from 'lucide-react';
import {
  EMPTY_PROFILE,
  SAMPLE_COURSES,
  SAMPLE_PROFILE,
} from '../data/courses';
import { DESTINATIONS } from '../data/destinations';
import { useCompare } from '../context/CompareContext';
import { getCountryBySlug, getSlugByCountry } from '../utils/destinations';
import { filterCourses, sortCourses } from '../utils/filters';
import {
  evaluateAndSortCourses,
  profilesAreEqual,
  summarizeEvaluations,
  validateProfile,
} from '../utils/matching';
import { CoursesHero } from '../components/courses/CoursesHero';
import { ProfileFormPanel } from '../components/courses/ProfileFormPanel';
import { CatalogueToolbar } from '../components/courses/CatalogueToolbar';
import { CourseCard } from '../components/courses/CourseCard';
import { CompareTray } from '../components/courses/CompareTray';
import { Button } from '../components/ui/Button';

const INITIAL_FILTERS = {
  search: '',
  country: '',
  level: '',
  subject: '',
  maxBudget: '',
};

export function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const modeParam = searchParams.get('mode');
  const countryParam = searchParams.get('country');
  const highlightedCourseId = searchParams.get('course') ?? '';

  const mode = modeParam === 'evaluate' ? 'evaluate' : 'browse';
  const urlCountryName = useMemo(
    () => getCountryBySlug(DESTINATIONS, countryParam),
    [countryParam]
  );

  // Profile evaluation state — held strictly in memory, never persisted
  const [draftProfile, setDraftProfile] = useState(EMPTY_PROFILE);
  const [evaluatedProfile, setEvaluatedProfile] = useState(null);
  const [profileErrors, setProfileErrors] = useState({});

  // Catalogue filter & sort state (kept separate from profile evaluation state)
  const [filters, setFilters] = useState(() => ({
    ...INITIAL_FILTERS,
    country: urlCountryName ?? '',
  }));
  const [sortBy, setSortBy] = useState('relevance');

  // Synchronize URL ?country=<slug> into catalogue filter state (ignoring unknown slugs safely)
  useEffect(() => {
    setFilters((prev) => {
      const nextCountry = urlCountryName ?? '';
      if (prev.country === nextCountry) return prev;
      return { ...prev, country: nextCountry };
    });
  }, [urlCountryName]);

  const { isSelected, isFull, toggleCourse, selectedCourses } = useCompare();

  // Safely switch discovery mode while keeping URL/history predictable
  const handleModeChange = (nextMode) => {
    const next = new URLSearchParams(searchParams);
    next.delete('course');
    if (nextMode === 'evaluate') {
      next.set('mode', 'evaluate');
    } else {
      next.delete('mode');
    }
    setSearchParams(next);
  };

  // Scroll cleanly to a course referenced from the Home page Featured Courses links
  useEffect(() => {
    if (!highlightedCourseId) return;
    const exists = SAMPLE_COURSES.some((c) => c.id === highlightedCourseId);
    if (!exists) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(`course-${highlightedCourseId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 200);
    return () => window.clearTimeout(timer);
  }, [highlightedCourseId]);

  const handleFieldChange = (field, value) => {
    setDraftProfile((prev) => ({ ...prev, [field]: value }));
    if (profileErrors[field]) {
      setProfileErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleLoadSample = () => {
    setDraftProfile(SAMPLE_PROFILE);
    setProfileErrors({});
  };

  const handleEvaluate = () => {
    const errors = validateProfile(draftProfile);
    setProfileErrors(errors);
    if (Object.keys(errors).length > 0) {
      return false;
    }
    setEvaluatedProfile({ ...draftProfile });
    setSortBy('relevance');
    if (mode !== 'evaluate') {
      const next = new URLSearchParams(searchParams);
      next.set('mode', 'evaluate');
      setSearchParams(next);
    }
    return true;
  };

  const handleResetProfile = () => {
    setDraftProfile(EMPTY_PROFILE);
    setEvaluatedProfile(null);
    setProfileErrors({});
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));

    if (field === 'country') {
      const next = new URLSearchParams(searchParams);
      const slug = getSlugByCountry(DESTINATIONS, value);
      if (slug) {
        next.set('country', slug);
      } else {
        next.delete('country');
      }
      setSearchParams(next, { replace: true });
    }
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
    setSortBy('relevance');
    if (searchParams.has('country')) {
      const next = new URLSearchParams(searchParams);
      next.delete('country');
      setSearchParams(next, { replace: true });
    }
  };

  // Detect when inputs have been edited after a previous evaluation
  const isProfileDirty = useMemo(
    () => Boolean(evaluatedProfile) && !profilesAreEqual(draftProfile, evaluatedProfile),
    [draftProfile, evaluatedProfile]
  );

  // Run deterministic matching when an evaluated profile is active
  const evaluatedEntries = useMemo(() => {
    if (!evaluatedProfile || isProfileDirty) return null;
    return evaluateAndSortCourses(SAMPLE_COURSES, evaluatedProfile);
  }, [evaluatedProfile, isProfileDirty]);

  const evaluationMap = useMemo(() => {
    if (!evaluatedEntries) return new Map();
    return new Map(evaluatedEntries.map((entry) => [entry.course.id, entry.evaluation]));
  }, [evaluatedEntries]);

  const rankOrder = useMemo(() => {
    if (!evaluatedEntries) return null;
    return new Map(evaluatedEntries.map((entry, idx) => [entry.course.id, idx]));
  }, [evaluatedEntries]);

  const evaluationSummary = useMemo(() => {
    if (!evaluatedEntries) return null;
    return summarizeEvaluations(evaluatedEntries.map((e) => e.evaluation));
  }, [evaluatedEntries]);

  // Apply catalogue filters + sorting independently from profile evaluation
  const { visibleCourses, unknownBudgetCourses } = useMemo(() => {
    const { matched, unknownBudget } = filterCourses(SAMPLE_COURSES, filters);
    return {
      visibleCourses: sortCourses(matched, sortBy, rankOrder),
      unknownBudgetCourses: sortCourses(unknownBudget, sortBy, rankOrder),
    };
  }, [filters, sortBy, rankOrder]);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;
  const showProfilePanel = mode === 'evaluate';
  const cardLayout = showProfilePanel ? 'list' : 'grid';
  const hasFreshEvaluation = Boolean(evaluatedProfile) && !isProfileDirty;
  const resultsContainerClass = showProfilePanel
    ? 'space-y-4'
    : 'grid grid-cols-1 gap-4 lg:grid-cols-2 items-stretch';

  return (
    <div
      className={`bg-lavender min-h-[calc(100vh-72px)] ${
        selectedCourses.length > 0 ? 'pb-28 sm:pb-24' : ''
      }`}
    >
      <CoursesHero mode={mode} onModeChange={handleModeChange} />

      <section
        id="courses-workspace"
        role="tabpanel"
        aria-labelledby={mode === 'evaluate' ? 'mode-tab-evaluate' : 'mode-tab-browse'}
        className="container-editorial py-10 sm:py-12 lg:py-14"
      >
        {/* Two-column editorial workspace when evaluating, focused discovery workspace when browsing */}
        <div
          className={`grid grid-cols-1 gap-8 ${
            showProfilePanel ? 'lg:grid-cols-12 lg:items-start' : ''
          }`}
        >
          {showProfilePanel && (
            <div className="lg:col-span-4">
              <ProfileFormPanel
                draftProfile={draftProfile}
                errors={profileErrors}
                hasEvaluated={Boolean(evaluatedProfile)}
                isDirty={isProfileDirty}
                evaluationSummary={evaluationSummary}
                onFieldChange={handleFieldChange}
                onEvaluate={handleEvaluate}
                onLoadSample={handleLoadSample}
                onReset={handleResetProfile}
                defaultMobileExpanded
              />
            </div>
          )}

          <div className={showProfilePanel ? 'lg:col-span-8 space-y-5' : 'space-y-6'}>
            {/* Helpful prompt when browsing without an active evaluation */}
            {!showProfilePanel && !evaluatedProfile && (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-[2px] border border-rule-sand bg-sand px-5 py-4">
                <div>
                  <p className="text-[0.88rem] font-semibold text-aubergine">
                    Want ranked recommendations tailored to your background?
                  </p>
                  <p className="text-[0.82rem] text-charcoal/85">
                    Browsing works without a profile. Switch anytime to run the transparent
                    rule-based evaluator.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => handleModeChange('evaluate')}
                  className="w-full sm:w-auto shrink-0"
                >
                  Evaluate my profile
                </Button>
              </div>
            )}

            {/* Tuition normalization notice */}
            <CatalogueToolbar
              filters={filters}
              sortBy={sortBy}
              hasEvaluated={hasFreshEvaluation}
              resultCount={visibleCourses.length}
              totalCount={SAMPLE_COURSES.length}
              unknownBudgetCount={unknownBudgetCourses.length}
              activeFilterCount={activeFilterCount}
              onFilterChange={handleFilterChange}
              onSortChange={setSortBy}
              onClearFilters={handleClearFilters}
            />

            {/* Dirty-profile invalidation banner */}
            {isProfileDirty && (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-[2px] border border-gold-muted/45 bg-sand px-4 py-3 text-[0.83rem] text-aubergine"
              >
                <span>
                  <strong className="font-semibold">Profile inputs updated:</strong> previous
                  recommendations have been cleared. Re-evaluate to refresh course fit.
                </span>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={handleEvaluate}
                  className="shrink-0 w-full sm:w-auto"
                >
                  Re-evaluate Profile
                </Button>
              </div>
            )}

            {/* Active evaluation transparency banner */}
            {hasFreshEvaluation && (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-[2px] border border-indigo/28 bg-ivory px-4 py-3 text-[0.82rem] text-aubergine"
              >
                <span>
                  <strong className="font-semibold">Rule-based evaluation active:</strong>{' '}
                  {evaluationSummary.strong} Strong &middot; {evaluationSummary.potential}{' '}
                  Potential &middot; {evaluationSummary.limited} Limited fit. Fictional rules,
                  not admission probabilities.
                </span>
                {!showProfilePanel && (
                  <button
                    type="button"
                    onClick={() => handleModeChange('evaluate')}
                    className="font-semibold text-indigo hover:text-aubergine transition-colors cursor-pointer shrink-0 w-fit"
                  >
                    Edit profile
                  </button>
                )}
              </div>
            )}

            {/* Course results list/grid */}
            {visibleCourses.length > 0 ? (
              <div className={resultsContainerClass}>
                {visibleCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    layout={cardLayout}
                    evaluation={evaluationMap.get(course.id) ?? null}
                    isSelected={isSelected(course.id)}
                    isCompareFull={isFull}
                    isHighlighted={highlightedCourseId === course.id}
                    onToggleCompare={toggleCourse}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[2px] border border-rule-lavender bg-ivory px-6 py-14 text-center">
                <SearchX
                  className="mx-auto h-9 w-9 text-indigo/75"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h2 className="mt-4 font-display text-[1.32rem] font-semibold tracking-[-0.02em] text-aubergine">
                  No courses match your current filters.
                </h2>
                <p className="mx-auto mt-2 max-w-[44ch] text-[0.9rem] leading-[1.6] text-ink-muted">
                  Try clearing a filter, broadening your search phrase, or raising the maximum
                  total tuition ceiling.
                </p>
                <div className="mt-6 flex justify-center">
                  <Button type="button" variant="outline" size="md" onClick={handleClearFilters}>
                    Clear all filters
                  </Button>
                </div>
              </div>
            )}

            {/* Unknown-tuition courses surfaced separately when a budget filter is active */}
            {unknownBudgetCourses.length > 0 && (
              <section
                aria-labelledby="unknown-budget-heading"
                className="pt-6 mt-6 border-t border-aubergine/15 space-y-4"
              >
                <div className="flex items-start gap-2.5 rounded-[2px] border border-gold-muted/40 bg-sand px-4 py-3 text-[0.83rem] text-aubergine">
                  <HelpCircle
                    className="h-4 w-4 text-gold-muted shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 id="unknown-budget-heading" className="font-sans font-semibold text-aubergine">
                      Unlisted tuition ({unknownBudgetCourses.length})
                    </h2>
                    <p className="mt-0.5 text-charcoal/85">
                      These courses match your other filters, but their tuition is not listed
                      so budget compatibility cannot be confirmed.
                    </p>
                  </div>
                </div>

                <div className={resultsContainerClass}>
                  {unknownBudgetCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      layout={cardLayout}
                      evaluation={evaluationMap.get(course.id) ?? null}
                      isSelected={isSelected(course.id)}
                      isCompareFull={isFull}
                      isHighlighted={highlightedCourseId === course.id}
                      onToggleCompare={toggleCourse}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Persistent tuition estimation disclaimer */}
            <p className="pt-4 border-t border-aubergine/15 text-[0.78rem] leading-[1.65] text-charcoal/80 max-w-[72ch]">
              <strong className="font-semibold text-aubergine">Tuition note:</strong> Estimated
              full-course totals multiply quoted annual tuition by duration in months divided
              by 12, assuming unchanged annual fees. Estimates exclude living expenses, visa
              fees, scholarships, and other costs. All courses are fictional demonstrations.
            </p>
          </div>
        </div>
      </section>

      <CompareTray />
    </div>
  );
}

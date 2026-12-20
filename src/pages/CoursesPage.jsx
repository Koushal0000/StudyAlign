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
  filterByFitCategory,
  FIT_CATEGORIES,
  FIT_FILTER_ALL,
  FIT_FILTER_OPTIONS,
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
  const [fitFilter, setFitFilter] = useState(FIT_FILTER_ALL);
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
    setFitFilter(FIT_FILTER_ALL);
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
    setFitFilter(FIT_FILTER_ALL);
    setProfileErrors({});
  };

  const handleEvaluate = () => {
    const errors = validateProfile(draftProfile);
    setProfileErrors(errors);
    if (Object.keys(errors).length > 0) {
      return false;
    }
    setEvaluatedProfile({ ...draftProfile });
    setFitFilter(FIT_FILTER_ALL);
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
    setFitFilter(FIT_FILTER_ALL);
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
    setFitFilter(FIT_FILTER_ALL);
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

  // Apply catalogue filters + sorting independently from profile evaluation,
  // then apply active recommendation category filter when a fresh evaluation exists.
  const hasFreshEvaluation = Boolean(evaluatedProfile) && !isProfileDirty;
  const effectiveFitFilter = hasFreshEvaluation ? fitFilter : FIT_FILTER_ALL;

  const { visibleCourses, unknownBudgetCourses } = useMemo(() => {
    const { matched, unknownBudget } = filterCourses(SAMPLE_COURSES, filters);
    const filteredMatched = filterByFitCategory(matched, evaluationMap, effectiveFitFilter);
    const filteredUnknown = filterByFitCategory(unknownBudget, evaluationMap, effectiveFitFilter);
    return {
      visibleCourses: sortCourses(filteredMatched, sortBy, rankOrder),
      unknownBudgetCourses: sortCourses(filteredUnknown, sortBy, rankOrder),
    };
  }, [filters, sortBy, rankOrder, evaluationMap, effectiveFitFilter]);

  const activeFilterCount =
    Object.values(filters).filter(Boolean).length +
    (effectiveFitFilter !== FIT_FILTER_ALL ? 1 : 0);
  const showProfilePanel = mode === 'evaluate';
  const cardLayout = showProfilePanel ? 'list' : 'grid';
  const activeFitLabel =
    FIT_FILTER_OPTIONS.find((opt) => opt.value === effectiveFitFilter)?.label ?? 'All courses';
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
        className="container-editorial scroll-mt-[84px] py-10 sm:py-12 lg:py-14"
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
                activeFitFilter={effectiveFitFilter}
                onFitFilterChange={setFitFilter}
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

            {/* Active evaluation transparency banner & accessible recommendation category filters */}
            {hasFreshEvaluation && (
              <div
                className="rounded-[2px] border border-indigo/28 bg-ivory p-4 space-y-3"
                aria-label="Evaluation summary and recommendation filters"
              >
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[0.82rem] text-aubergine"
                >
                  <span>
                    <strong className="font-semibold">Overall evaluation:</strong>{' '}
                    <span className="tabular-nums">
                      {evaluationSummary.strong} Strong &middot; {evaluationSummary.potential}{' '}
                      Potential &middot; {evaluationSummary.limited} Limited fit
                    </span>{' '}
                    <span className="text-ink-muted">
                      (rule-based demo, not admission probabilities).
                    </span>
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

                <div className="pt-3 border-t border-rule flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div
                    role="group"
                    aria-label="Filter by recommendation category"
                    className="flex flex-wrap items-center gap-2"
                  >
                    {[
                      {
                        value: FIT_FILTER_ALL,
                        label: 'All courses',
                        count: SAMPLE_COURSES.length,
                        idle: 'border-aubergine/20 bg-white text-aubergine hover:border-indigo',
                        active: 'border-plum bg-plum text-ivory',
                      },
                      {
                        value: FIT_CATEGORIES.STRONG,
                        label: 'Strong Fit',
                        count: evaluationSummary.strong,
                        idle: 'border-indigo/30 bg-lavender/70 text-indigo hover:border-indigo',
                        active: 'border-indigo bg-indigo text-ivory',
                      },
                      {
                        value: FIT_CATEGORIES.POTENTIAL,
                        label: 'Potential Fit',
                        count: evaluationSummary.potential,
                        idle: 'border-gold-muted/45 bg-sand/75 text-aubergine hover:border-gold-muted',
                        active: 'border-gold-muted bg-gold-muted text-ivory',
                      },
                      {
                        value: FIT_CATEGORIES.LIMITED,
                        label: 'Limited Fit',
                        count: evaluationSummary.limited,
                        idle: 'border-aubergine/18 bg-ivory-warm text-charcoal hover:border-aubergine/45',
                        active: 'border-aubergine bg-aubergine text-ivory',
                      },
                    ].map((pill) => {
                      const active = effectiveFitFilter === pill.value;
                      return (
                        <button
                          key={pill.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setFitFilter(pill.value)}
                          className={`inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors cursor-pointer ${
                            active ? pill.active : pill.idle
                          }`}
                        >
                          <span>{pill.label}</span>
                          <span
                            className={`tabular-nums rounded-[2px] px-1.5 py-0.5 text-[0.7rem] leading-none ${
                              active ? 'bg-white/20 text-ivory' : 'bg-white/85 text-aubergine'
                            }`}
                          >
                            {pill.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {effectiveFitFilter !== FIT_FILTER_ALL && (
                    <span className="text-[0.76rem] text-ink-muted tabular-nums shrink-0">
                      Filtered: {visibleCourses.length} showing in {activeFitLabel}
                    </span>
                  )}
                </div>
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
                  {effectiveFitFilter !== FIT_FILTER_ALL
                    ? `No ${activeFitLabel} courses match your current filters.`
                    : 'No courses match your current filters.'}
                </h2>
                <p className="mx-auto mt-2 max-w-[46ch] text-[0.9rem] leading-[1.6] text-ink-muted">
                  {effectiveFitFilter !== FIT_FILTER_ALL
                    ? 'Switch back to all evaluated categories or clear your search, destination, subject, or budget filters.'
                    : 'Try clearing a filter, broadening your search phrase, or raising the maximum total tuition ceiling.'}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {effectiveFitFilter !== FIT_FILTER_ALL && (
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={() => setFitFilter(FIT_FILTER_ALL)}
                    >
                      Show all categories
                    </Button>
                  )}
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

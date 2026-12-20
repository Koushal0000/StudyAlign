import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  BUDGET_FILTER_OPTIONS,
  DESTINATION_OPTIONS,
  STUDY_LEVEL_OPTIONS,
  SUBJECT_CATEGORIES,
} from '../../data/courses';

const SELECT_CLASS =
  'h-10 w-full rounded-[2px] border border-aubergine/18 bg-white px-3 text-[0.84rem] text-charcoal transition-colors hover:border-indigo/50 focus:border-indigo';

export function CatalogueToolbar({
  filters,
  sortBy,
  hasEvaluated,
  resultCount,
  totalCount,
  unknownBudgetCount,
  activeFilterCount,
  onFilterChange,
  onSortChange,
  onClearFilters,
}) {
  return (
    <div className="rounded-[2px] border border-rule-lavender bg-ivory p-4 sm:p-5">
      {/* Row 1: Search & sort */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="catalogue-search" className="sr-only">
            Search courses by title, institution, city, or subject
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Search courses, institutions, cities, or topics..."
            className="h-11 w-full rounded-[2px] border border-aubergine/18 bg-white pl-10 pr-9 text-[0.88rem] text-charcoal placeholder:text-ink-muted/80 transition-colors hover:border-indigo/45 focus:border-indigo"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onFilterChange('search', '')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-full text-ink-muted hover:bg-lavender hover:text-aubergine cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="sm:w-[215px] shrink-0">
          <label htmlFor="catalogue-sort" className="sr-only">
            Sort courses
          </label>
          <select
            id="catalogue-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="h-11 w-full rounded-[2px] border border-aubergine/18 bg-white px-3 text-[0.84rem] font-medium text-aubergine transition-colors hover:border-indigo/50 focus:border-indigo"
          >
            <option value="relevance">
              {hasEvaluated ? 'Sort: Profile relevance' : 'Sort: Default order'}
            </option>
            <option value="tuition-asc">Tuition: Low to high</option>
            <option value="tuition-desc">Tuition: High to low</option>
            <option value="duration-asc">Duration: Shortest first</option>
            <option value="duration-desc">Duration: Longest first</option>
          </select>
        </div>
      </div>

      {/* Row 2: Faceted filters */}
      <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        <div>
          <label htmlFor="filter-country" className="sr-only">
            Filter by country
          </label>
          <select
            id="filter-country"
            value={filters.country}
            onChange={(e) => onFilterChange('country', e.target.value)}
            className={SELECT_CLASS}
          >
            <option value="">All countries</option>
            {DESTINATION_OPTIONS.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-level" className="sr-only">
            Filter by study level
          </label>
          <select
            id="filter-level"
            value={filters.level}
            onChange={(e) => onFilterChange('level', e.target.value)}
            className={SELECT_CLASS}
          >
            <option value="">All study levels</option>
            {STUDY_LEVEL_OPTIONS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-subject" className="sr-only">
            Filter by subject
          </label>
          <select
            id="filter-subject"
            value={filters.subject}
            onChange={(e) => onFilterChange('subject', e.target.value)}
            className={SELECT_CLASS}
          >
            <option value="">All subjects</option>
            {SUBJECT_CATEGORIES.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-budget" className="sr-only">
            Filter by maximum total tuition
          </label>
          <select
            id="filter-budget"
            value={filters.maxBudget}
            onChange={(e) => onFilterChange('maxBudget', e.target.value)}
            className={`${SELECT_CLASS} tabular-nums`}
          >
            {BUDGET_FILTER_OPTIONS.map((opt) => (
              <option key={opt.label} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 3: Live result count & clear filters */}
      <div className="mt-4 pt-3.5 border-t border-rule flex flex-wrap items-center justify-between gap-3 text-[0.82rem]">
        <div
          className="inline-flex items-center gap-2 text-charcoal/85"
          role="status"
          aria-live="polite"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-indigo shrink-0" aria-hidden="true" />
          <span>
            Showing <strong className="font-semibold text-aubergine tabular-nums">{resultCount}</strong>{' '}
            of <span className="tabular-nums">{totalCount}</span> illustrative courses
            {unknownBudgetCount > 0 && (
              <span className="text-ink-muted">
                {' '}
                (&thinsp;{unknownBudgetCount} unlisted tuition shown separately)
              </span>
            )}
          </span>
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1.5 font-semibold text-indigo hover:text-aubergine transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear filters ({activeFilterCount})</span>
          </button>
        )}
      </div>
    </div>
  );
}

import { getNormalizedTuitionAmount } from './format.js';

/**
 * Filter courses across search, country, study level, subject, and total tuition budget.
 * When a budget ceiling is active, courses with missing tuition are returned separately
 * in `unknownBudget` so they are never silently treated as affordable.
 */
export function filterCourses(courses, filters) {
  const query = (filters.search ?? '').trim().toLowerCase();
  const maxBudget =
    filters.maxBudget === '' || filters.maxBudget == null
      ? null
      : Number(filters.maxBudget);

  const matched = [];
  const unknownBudget = [];

  for (const course of courses) {
    if (filters.country && course.country !== filters.country) continue;
    if (filters.level && course.level !== filters.level) continue;
    if (filters.subject && course.subjectCategory !== filters.subject) continue;

    if (query) {
      const haystack = [
        course.code,
        course.title,
        course.institution,
        course.city,
        course.country,
        course.subjectCategory,
        course.level,
        ...(course.tags ?? []),
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(query)) continue;
    }

    if (maxBudget !== null && !Number.isNaN(maxBudget)) {
      const total = getNormalizedTuitionAmount(course);
      if (total === null) {
        unknownBudget.push(course);
        continue;
      }
      if (total > maxBudget) continue;
    }

    matched.push(course);
  }

  return { matched, unknownBudget };
}

/**
 * Sort courses according to the selected sort option.
 * Unknown tuition values are always placed last for tuition sorts.
 * When `sortBy === 'relevance'` and `rankOrder` is provided, preserves deterministic evaluation order.
 */
export function sortCourses(courses, sortBy = 'relevance', rankOrder = null) {
  const list = [...courses];

  list.sort((a, b) => {
    if (sortBy === 'tuition-asc' || sortBy === 'tuition-desc') {
      const tA = getNormalizedTuitionAmount(a);
      const tB = getNormalizedTuitionAmount(b);

      if (tA === null && tB === null) return a.code.localeCompare(b.code);
      if (tA === null) return 1;
      if (tB === null) return -1;

      const diff = sortBy === 'tuition-asc' ? tA - tB : tB - tA;
      return diff !== 0 ? diff : a.code.localeCompare(b.code);
    }

    if (sortBy === 'duration-asc') {
      const diff = a.durationMonths - b.durationMonths;
      return diff !== 0 ? diff : a.code.localeCompare(b.code);
    }

    if (sortBy === 'duration-desc') {
      const diff = b.durationMonths - a.durationMonths;
      return diff !== 0 ? diff : a.code.localeCompare(b.code);
    }

    // Default: relevance (uses evaluation order when active, else dataset code order)
    if (rankOrder && rankOrder.has(a.id) && rankOrder.has(b.id)) {
      return rankOrder.get(a.id) - rankOrder.get(b.id);
    }
    return a.code.localeCompare(b.code);
  });

  return list;
}

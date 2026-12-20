/**
 * Resolve a destination country name from a URL slug safely.
 * Returns null if the slug does not match any known destination.
 */
export function getCountryBySlug(destinations, slug) {
  if (!slug || typeof slug !== 'string') return null;
  const normalized = slug.trim().toLowerCase();
  const match = destinations.find((d) => d.id.toLowerCase() === normalized);
  return match ? match.name : null;
}

/**
 * Resolve a URL slug from a destination country name.
 */
export function getSlugByCountry(destinations, countryName) {
  if (!countryName || typeof countryName !== 'string') return '';
  const match = destinations.find((d) => d.name === countryName);
  return match ? match.id : '';
}

/**
 * Compute live catalogue counts for a destination directly from the course dataset.
 * Never relies on hardcoded numbers.
 */
export function getDestinationCourseStats(courses, countryName) {
  const matching = courses.filter((course) => course.country === countryName);
  const undergraduate = matching.filter((c) => c.level === 'Undergraduate').length;
  const postgraduate = matching.filter((c) => c.level === 'Postgraduate').length;
  const subjects = [...new Set(matching.map((c) => c.subjectCategory))];

  return {
    total: matching.length,
    undergraduate,
    postgraduate,
    subjects,
  };
}

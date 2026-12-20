/**
 * Format a numeric tuition figure in USD with no trailing decimals.
 * Returns "Not listed" when the tuition amount is null or undefined.
 * @param {number | null | undefined} amount
 * @returns {string}
 */
export function formatUSD(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return 'Not listed';
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Return a concise label describing the tuition billing basis.
 * @param {'annual' | 'full course' | null | undefined} basis
 * @returns {string}
 */
export function formatTuitionBasis(basis) {
  if (basis === 'full course') return 'Full course';
  if (basis === 'annual') return 'Per year';
  return 'Not listed';
}

/**
 * Calculate an indicative full-course tuition in USD for a sample course.
 * - Full course basis: uses the quoted amount directly.
 * - Annual basis: annual tuition * durationMonths / 12.
 * - Missing tuition: returns null (never zero).
 * @param {{ tuitionUSD: number | null | undefined, tuitionBasis?: 'annual' | 'full course', durationMonths?: number }} course
 * @returns {{ amount: number, isEstimate: boolean } | null}
 */
export function getEstimatedTotalTuition(course) {
  if (!course || typeof course.tuitionUSD !== 'number' || Number.isNaN(course.tuitionUSD)) {
    return null;
  }

  if (course.tuitionBasis === 'full course') {
    return { amount: course.tuitionUSD, isEstimate: false };
  }

  if (
    course.tuitionBasis === 'annual' &&
    typeof course.durationMonths === 'number' &&
    course.durationMonths > 0
  ) {
    return {
      amount: Math.round((course.tuitionUSD * course.durationMonths) / 12),
      isEstimate: true,
    };
  }

  return null;
}

/**
 * Return normalized full-course tuition in USD as a number, or null if unavailable.
 * @param {{ tuitionUSD: number | null | undefined, tuitionBasis?: 'annual' | 'full course', durationMonths?: number }} course
 * @returns {number | null}
 */
export function getNormalizedTuitionAmount(course) {
  const result = getEstimatedTotalTuition(course);
  return result ? result.amount : null;
}

/**
 * Format duration consistently in months, adding an optional year equivalence for longer tracks.
 * @param {number | null | undefined} months
 * @returns {string}
 */
export function formatDurationMonths(months) {
  if (typeof months !== 'number' || Number.isNaN(months) || months <= 0) {
    return 'Not listed';
  }
  if (months >= 24 && months % 12 === 0) {
    return `${months} months (${months / 12} yrs)`;
  }
  return `${months} months`;
}

export const MAX_COMPARE_COURSES = 2;

/**
 * Add a course ID to comparison selection without duplicates,
 * enforcing a maximum of MAX_COMPARE_COURSES distinct IDs.
 * @param {string[]} currentIds
 * @param {string} courseId
 * @returns {{ ids: string[], status: 'added' | 'duplicate' | 'full' }}
 */
export function addCompareId(currentIds, courseId) {
  if (currentIds.includes(courseId)) {
    return { ids: currentIds, status: 'duplicate' };
  }
  if (currentIds.length >= MAX_COMPARE_COURSES) {
    return { ids: currentIds, status: 'full' };
  }
  return { ids: [...currentIds, courseId], status: 'added' };
}

/**
 * Remove a course ID from comparison selection.
 * @param {string[]} currentIds
 * @param {string} courseId
 * @returns {string[]}
 */
export function removeCompareId(currentIds, courseId) {
  return currentIds.filter((id) => id !== courseId);
}

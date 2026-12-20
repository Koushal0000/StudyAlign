import {
  formatDurationMonths,
  formatTuitionBasis,
  formatUSD,
  getEstimatedTotalTuition,
} from './format.js';

export const MAX_COMPARE_COURSES = 2;

export const SAMPLE_COMPARE_IDS = [
  'msc-applied-data-science-aldergate', // SA-01 — MSc in Applied Data Science & Public Policy
  'ms-sustainable-architecture-redwood', // SA-02 — MS in Sustainable Architecture & Urban Systems
];

/**
 * Return validated [courseAId, courseBId] for the one-click sample comparison.
 * Returns null if either sample course is missing from the dataset.
 */
export function resolveSampleCompareIds(validIds) {
  const [idA, idB] = SAMPLE_COMPARE_IDS;
  if (!validIds || !validIds.has(idA) || !validIds.has(idB)) {
    return null;
  }
  return [idA, idB];
}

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

/**
 * Validate a course ID against the available course dataset.
 * Returns the matching course object or null when missing/invalid.
 */
export function getValidCourseById(courses, courseId) {
  if (!courseId || typeof courseId !== 'string') return null;
  return courses.find((course) => course.id === courseId) ?? null;
}

/**
 * Assign or clear a specific comparison slot ([slotA, slotB]).
 * Prevents selecting the same course ID in both slots and validates against allowed IDs.
 */
export function setCompareSlot(slots, slotIndex, courseId, validIds = null) {
  if (slotIndex !== 0 && slotIndex !== 1) {
    return { slots, status: 'invalid' };
  }

  const next = [slots[0] ?? null, slots[1] ?? null];

  if (!courseId) {
    next[slotIndex] = null;
    return { slots: next, status: 'cleared' };
  }

  if (validIds && !validIds.has(courseId)) {
    return { slots, status: 'invalid' };
  }

  const otherIndex = slotIndex === 0 ? 1 : 0;
  if (next[otherIndex] === courseId) {
    return { slots, status: 'duplicate' };
  }

  next[slotIndex] = courseId;
  return { slots: next, status: 'updated' };
}

/**
 * Swap Course A and Course B positions while preserving selections.
 */
export function swapCompareSlots(slots) {
  return [slots[1] ?? null, slots[0] ?? null];
}

/**
 * Normalize an array of strings for order-insensitive equality checks.
 */
function normalizeStringArrayKey(items) {
  if (!Array.isArray(items) || items.length === 0) return '';
  return [...new Set(items.map((item) => String(item).trim().toLowerCase()))]
    .sort()
    .join('|');
}

/**
 * Compare two normalized scalar values where:
 * - Two null/missing values are considered equivalent (without implying zero).
 * - One missing and one known value are considered different.
 */
function valuesDiffer(keyA, keyB) {
  if (keyA === null && keyB === null) return false;
  if (keyA === null || keyB === null) return true;
  return keyA !== keyB;
}

/**
 * Compute factual comparison insights between two selected courses.
 * Never labels either course as universally "better".
 */
export function getComparisonInsights(courseA, courseB) {
  if (!courseA || !courseB) return null;

  const totalA = getEstimatedTotalTuition(courseA);
  const totalB = getEstimatedTotalTuition(courseB);

  let tuition;
  if (!totalA || !totalB) {
    tuition = {
      available: false,
      equal: false,
      differenceUSD: null,
      lowerCourse: null,
      lowerCourseTitle: null,
      label: 'Tuition difference unavailable.',
      amountA: totalA ? totalA.amount : null,
      amountB: totalB ? totalB.amount : null,
      isEstimateA: totalA ? totalA.isEstimate : false,
      isEstimateB: totalB ? totalB.isEstimate : false,
      maxAmount: null,
      percentA: null,
      percentB: null,
    };
  } else {
    const maxAmount = Math.max(totalA.amount, totalB.amount, 1);
    const percentA = Math.round((totalA.amount / maxAmount) * 1000) / 10;
    const percentB = Math.round((totalB.amount / maxAmount) * 1000) / 10;

    if (totalA.amount === totalB.amount) {
      tuition = {
        available: true,
        equal: true,
        differenceUSD: 0,
        lowerCourse: null,
        lowerCourseTitle: null,
        label: `Equal normalized total (${formatUSD(totalA.amount)})`,
        amountA: totalA.amount,
        amountB: totalB.amount,
        isEstimateA: totalA.isEstimate,
        isEstimateB: totalB.isEstimate,
        maxAmount,
        percentA,
        percentB,
      };
    } else {
      const lowerIsA = totalA.amount < totalB.amount;
      tuition = {
        available: true,
        equal: false,
        differenceUSD: Math.abs(totalA.amount - totalB.amount),
        lowerCourse: lowerIsA ? 'A' : 'B',
        lowerCourseTitle: lowerIsA ? courseA.title : courseB.title,
        label: formatUSD(Math.abs(totalA.amount - totalB.amount)),
        amountA: totalA.amount,
        amountB: totalB.amount,
        isEstimateA: totalA.isEstimate,
        isEstimateB: totalB.isEstimate,
        maxAmount,
        percentA,
        percentB,
      };
    }
  }

  const maxMonths = Math.max(courseA.durationMonths ?? 0, courseB.durationMonths ?? 0, 1);
  const durationPercentA = Math.round(((courseA.durationMonths ?? 0) / maxMonths) * 1000) / 10;
  const durationPercentB = Math.round(((courseB.durationMonths ?? 0) / maxMonths) * 1000) / 10;

  let duration;
  if (courseA.durationMonths === courseB.durationMonths) {
    duration = {
      equal: true,
      differenceMonths: 0,
      shorterCourse: null,
      shorterCourseTitle: null,
      label: `Equal duration (${formatDurationMonths(courseA.durationMonths)})`,
      monthsA: courseA.durationMonths,
      monthsB: courseB.durationMonths,
      maxMonths,
      percentA: durationPercentA,
      percentB: durationPercentB,
    };
  } else {
    const shorterIsA = courseA.durationMonths < courseB.durationMonths;
    const diff = Math.abs(courseA.durationMonths - courseB.durationMonths);
    duration = {
      equal: false,
      differenceMonths: diff,
      shorterCourse: shorterIsA ? 'A' : 'B',
      shorterCourseTitle: shorterIsA ? courseA.title : courseB.title,
      label: `${diff} ${diff === 1 ? 'month' : 'months'}`,
      monthsA: courseA.durationMonths,
      monthsB: courseB.durationMonths,
      maxMonths,
      percentA: durationPercentA,
      percentB: durationPercentB,
    };
  }

  return { tuition, duration };
}

/**
 * Build structured, accessible comparison rows for Course A and Course B.
 */
export function buildComparisonRows(courseA, courseB) {
  if (!courseA || !courseB) return [];

  const totalA = getEstimatedTotalTuition(courseA);
  const totalB = getEstimatedTotalTuition(courseB);

  const quotedDisplay = (course) =>
    course.tuitionUSD === null || course.tuitionUSD === undefined
      ? 'Not listed'
      : course.tuitionBasis === 'annual'
        ? `${formatUSD(course.tuitionUSD)} / yr`
        : formatUSD(course.tuitionUSD);

  const quotedKey = (course) =>
    course.tuitionUSD === null || course.tuitionUSD === undefined
      ? null
      : `${course.tuitionUSD}:${course.tuitionBasis ?? ''}`;

  const basisDisplay = (course) =>
    course.tuitionUSD === null || course.tuitionUSD === undefined
      ? 'Not listed'
      : formatTuitionBasis(course.tuitionBasis);

  const basisKey = (course) =>
    course.tuitionUSD === null || course.tuitionUSD === undefined
      ? null
      : course.tuitionBasis ?? null;

  const normalizedDisplay = (total) => {
    if (!total) return 'Not listed';
    return total.isEstimate
      ? `${formatUSD(total.amount)}`
      : `${formatUSD(total.amount)}`;
  };

  const normalizedNote = (total) => {
    if (!total) return 'Pending fee schedule';
    return total.isEstimate ? 'Estimated full-course total' : 'Quoted full-course total';
  };

  const formatBackgrounds = (arr) =>
    Array.isArray(arr) && arr.length > 0 ? arr.join(', ') : 'Not listed';

  const definitions = [
    {
      id: 'title',
      label: 'Course title',
      valueA: courseA.title,
      valueB: courseB.title,
      keyA: courseA.title.trim().toLowerCase(),
      keyB: courseB.title.trim().toLowerCase(),
    },
    {
      id: 'institution',
      label: 'Institution (fictional)',
      valueA: courseA.institution,
      valueB: courseB.institution,
      keyA: courseA.institution.trim().toLowerCase(),
      keyB: courseB.institution.trim().toLowerCase(),
    },
    {
      id: 'country',
      label: 'Country',
      valueA: courseA.country,
      valueB: courseB.country,
      keyA: courseA.country,
      keyB: courseB.country,
    },
    {
      id: 'city',
      label: 'City',
      valueA: courseA.city,
      valueB: courseB.city,
      keyA: courseA.city,
      keyB: courseB.city,
    },
    {
      id: 'level',
      label: 'Study level',
      valueA: courseA.level,
      valueB: courseB.level,
      keyA: courseA.level,
      keyB: courseB.level,
    },
    {
      id: 'subject',
      label: 'Subject category',
      valueA: courseA.subjectCategory,
      valueB: courseB.subjectCategory,
      keyA: courseA.subjectCategory,
      keyB: courseB.subjectCategory,
    },
    {
      id: 'duration',
      label: 'Duration',
      valueA: formatDurationMonths(courseA.durationMonths),
      valueB: formatDurationMonths(courseB.durationMonths),
      keyA: courseA.durationMonths ?? null,
      keyB: courseB.durationMonths ?? null,
    },
    {
      id: 'intake',
      label: 'Next intake',
      valueA: courseA.intake,
      valueB: courseB.intake,
      keyA: courseA.intake,
      keyB: courseB.intake,
    },
    {
      id: 'quotedTuition',
      label: 'Quoted tuition (USD)',
      valueA: quotedDisplay(courseA),
      valueB: quotedDisplay(courseB),
      keyA: quotedKey(courseA),
      keyB: quotedKey(courseB),
      noteA: basisDisplay(courseA) !== 'Not listed' ? basisDisplay(courseA) : undefined,
      noteB: basisDisplay(courseB) !== 'Not listed' ? basisDisplay(courseB) : undefined,
    },
    {
      id: 'tuitionBasis',
      label: 'Tuition basis',
      valueA: basisDisplay(courseA),
      valueB: basisDisplay(courseB),
      keyA: basisKey(courseA),
      keyB: basisKey(courseB),
    },
    {
      id: 'normalizedTuition',
      label: 'Normalized full-course tuition (USD)',
      valueA: normalizedDisplay(totalA),
      valueB: normalizedDisplay(totalB),
      keyA: totalA ? totalA.amount : null,
      keyB: totalB ? totalB.amount : null,
      noteA: normalizedNote(totalA),
      noteB: normalizedNote(totalB),
      emphasized: true,
    },
    {
      id: 'minQualification',
      label: 'Minimum qualification (sample)',
      valueA: courseA.minQualification,
      valueB: courseB.minQualification,
      keyA: courseA.minQualification,
      keyB: courseB.minQualification,
    },
    {
      id: 'acceptedBackgrounds',
      label: 'Accepted backgrounds (sample)',
      valueA: formatBackgrounds(courseA.acceptedBackgrounds),
      valueB: formatBackgrounds(courseB.acceptedBackgrounds),
      keyA: normalizeStringArrayKey(courseA.acceptedBackgrounds) || null,
      keyB: normalizeStringArrayKey(courseB.acceptedBackgrounds) || null,
    },
    {
      id: 'minScore',
      label: 'Illustrative minimum score',
      valueA: `${courseA.minScore}%`,
      valueB: `${courseB.minScore}%`,
      keyA: courseA.minScore ?? null,
      keyB: courseB.minScore ?? null,
    },
    {
      id: 'delivery',
      label: 'Delivery format',
      valueA: courseA.delivery ?? 'Not listed',
      valueB: courseB.delivery ?? 'Not listed',
      keyA: courseA.delivery ?? null,
      keyB: courseB.delivery ?? null,
    },
  ];

  return definitions.map((row) => ({
    id: row.id,
    label: row.label,
    valueA: row.valueA,
    valueB: row.valueB,
    noteA: row.noteA,
    noteB: row.noteB,
    emphasized: Boolean(row.emphasized),
    isDifferent: valuesDiffer(row.keyA, row.keyB),
  }));
}

/**
 * Filter comparison rows to show only differing attributes when `differencesOnly` is true.
 */
export function filterComparisonRows(rows, differencesOnly) {
  if (!differencesOnly) return rows;
  return rows.filter((row) => row.isDifferent);
}

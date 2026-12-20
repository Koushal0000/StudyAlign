import { getEstimatedTotalTuition, formatUSD } from './format.js';

export const FIT_CATEGORIES = {
  STRONG: 'Strong fit',
  POTENTIAL: 'Potential fit',
  LIMITED: 'Limited fit',
};

export const FIT_FILTER_ALL = 'all';

export const FIT_FILTER_OPTIONS = [
  { value: FIT_FILTER_ALL, label: 'All courses' },
  { value: FIT_CATEGORIES.STRONG, label: 'Strong Fit' },
  { value: FIT_CATEGORIES.POTENTIAL, label: 'Potential Fit' },
  { value: FIT_CATEGORIES.LIMITED, label: 'Limited Fit' },
];

/**
 * Filter a list of courses by recommendation category using an evaluation map.
 * Returns all courses when category is 'all', empty, or evaluationMap is unavailable.
 */
export function filterByFitCategory(courses, evaluationMap, category = FIT_FILTER_ALL) {
  if (!category || category === FIT_FILTER_ALL || !evaluationMap || evaluationMap.size === 0) {
    return courses;
  }
  return courses.filter((course) => evaluationMap.get(course.id)?.category === category);
}

const FIT_ORDER = {
  [FIT_CATEGORIES.STRONG]: 0,
  [FIT_CATEGORIES.POTENTIAL]: 1,
  [FIT_CATEGORIES.LIMITED]: 2,
};

const QUALIFICATION_RANK = {
  'High School': 1,
  "Bachelor's Degree": 2,
  "Master's Degree": 3,
};

/**
 * Validate a student evaluation profile before running matching.
 * Returns a map of field names to accessible inline error messages.
 * @param {object} profile
 * @returns {Record<string, string>}
 */
export function validateProfile(profile) {
  const errors = {};

  if (!profile?.qualification) {
    errors.qualification = 'Select your current qualification.';
  }

  if (!profile?.background) {
    errors.background = 'Select your academic background or field of study.';
  }

  const rawScore = profile?.score;
  if (rawScore === '' || rawScore === null || rawScore === undefined) {
    errors.score = 'Enter an illustrative score between 0 and 100.';
  } else {
    const parsed = Number(rawScore);
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 100) {
      errors.score = 'Score must be a number from 0 to 100.';
    }
  }

  if (!profile?.studyLevel) {
    errors.studyLevel = 'Choose your preferred study level.';
  }

  if (!profile?.subjectInterest) {
    errors.subjectInterest = 'Select a subject interest.';
  }

  if (
    profile?.maxBudgetUSD !== '' &&
    profile?.maxBudgetUSD !== null &&
    profile?.maxBudgetUSD !== undefined
  ) {
    const budget = Number(profile.maxBudgetUSD);
    if (Number.isNaN(budget) || budget <= 0) {
      errors.maxBudgetUSD = 'Enter a positive USD amount or choose No Preference.';
    }
  }

  return errors;
}

/**
 * Check whether the selected subject interest aligns with a course's subject category or tags.
 */
function matchesSubjectInterest(course, interest) {
  if (!interest) return true;
  const target = interest.trim().toLowerCase();

  if (course.subjectCategory?.toLowerCase() === target) {
    return true;
  }

  if (Array.isArray(course.tags)) {
    return course.tags.some((tag) => {
      const normalized = tag.toLowerCase();
      return normalized === target || normalized.includes(target) || target.includes(normalized);
    });
  }

  return false;
}

/**
 * Evaluate a single fictional course against a normalized student profile
 * using transparent rule-based academic and preference checks.
 *
 * Mandatory checks:
 *  - Study level match
 *  - Current qualification rank
 *  - Accepted academic background
 *  - Illustrative minimum academic score
 *
 * Preference & budget checks:
 *  - Subject interest alignment
 *  - Destination preference (or Any Destination)
 *  - Estimated full-course tuition within maximum budget (missing tuition = unknown)
 */
export function evaluateCourse(course, profile) {
  const numericScore = Number(profile.score);
  const maxBudget =
    profile.maxBudgetUSD === '' ||
    profile.maxBudgetUSD === null ||
    profile.maxBudgetUSD === undefined
      ? null
      : Number(profile.maxBudgetUSD);

  // --- Mandatory academic requirements ---
  const studyLevelMet = profile.studyLevel === course.level;
  const studentRank = QUALIFICATION_RANK[profile.qualification] ?? 0;
  const requiredRank = QUALIFICATION_RANK[course.minQualification] ?? 0;
  const qualificationMet = studentRank >= requiredRank;

  const acceptsAny =
    Array.isArray(course.acceptedBackgrounds) &&
    course.acceptedBackgrounds.includes('Any background');
  const backgroundMet =
    acceptsAny ||
    (Array.isArray(course.acceptedBackgrounds) &&
      course.acceptedBackgrounds.includes(profile.background));

  const scoreMet = numericScore >= course.minScore;

  const mandatoryChecks = [
    {
      id: 'studyLevel',
      label: 'Study level',
      status: studyLevelMet ? 'met' : 'unmet',
      message: studyLevelMet
        ? `Matches your preferred ${course.level.toLowerCase()} level.`
        : `Course is ${course.level}, which differs from your selected ${profile.studyLevel} level.`,
    },
    {
      id: 'qualification',
      label: 'Current qualification',
      status: qualificationMet ? 'met' : 'unmet',
      message: qualificationMet
        ? `Current qualification meets the sample ${course.minQualification} baseline.`
        : `Current qualification does not meet the sample ${course.minQualification} requirement.`,
    },
    {
      id: 'background',
      label: 'Academic background',
      status: backgroundMet ? 'met' : 'unmet',
      message: acceptsAny
        ? 'Accepts applicants from any academic background in this sample.'
        : backgroundMet
          ? `${profile.background} aligns with the sample entry backgrounds.`
          : `${profile.background} is outside the listed sample backgrounds (${course.acceptedBackgrounds.join(', ')}).`,
    },
    {
      id: 'score',
      label: 'Academic score',
      status: scoreMet ? 'met' : 'unmet',
      message: scoreMet
        ? `Academic score (${numericScore}) meets the sample requirement (${course.minScore}).`
        : `Academic score (${numericScore}) is below the illustrative minimum (${course.minScore}).`,
    },
  ];

  // --- Preference & budget checks ---
  const subjectMet = matchesSubjectInterest(course, profile.subjectInterest);
  const destinationMet =
    !profile.destination ||
    profile.destination === 'Any Destination' ||
    profile.destination === course.country;

  const estimatedTotal = getEstimatedTotalTuition(course);
  let budgetStatus = 'met';
  let budgetMessage = 'No maximum budget selected.';

  if (maxBudget !== null) {
    if (estimatedTotal === null) {
      budgetStatus = 'unknown';
      budgetMessage = 'Tuition is not listed; budget compatibility cannot be assessed.';
    } else if (estimatedTotal.amount <= maxBudget) {
      budgetStatus = 'met';
      budgetMessage = estimatedTotal.isEstimate
        ? `Estimated full-course tuition (${formatUSD(estimatedTotal.amount)}) is within your ${formatUSD(maxBudget)} budget.`
        : `Quoted full-course tuition (${formatUSD(estimatedTotal.amount)}) is within your ${formatUSD(maxBudget)} budget.`;
    } else {
      budgetStatus = 'unmet';
      budgetMessage = estimatedTotal.isEstimate
        ? `Estimated full-course tuition (${formatUSD(estimatedTotal.amount)}) exceeds your ${formatUSD(maxBudget)} budget.`
        : `Quoted full-course tuition (${formatUSD(estimatedTotal.amount)}) exceeds your ${formatUSD(maxBudget)} budget.`;
    }
  }

  const preferenceChecks = [
    {
      id: 'subject',
      label: 'Subject interest',
      status: subjectMet ? 'met' : 'unmet',
      message: subjectMet
        ? `Subject aligns with your interest in ${profile.subjectInterest}.`
        : `Course focus (${course.subjectCategory}) differs from your selected interest (${profile.subjectInterest}).`,
    },
    {
      id: 'destination',
      label: 'Destination',
      status: destinationMet ? 'met' : 'unmet',
      message:
        !profile.destination || profile.destination === 'Any Destination'
          ? `Included under Any Destination (${course.country}).`
          : destinationMet
            ? `Matches your preferred destination (${course.country}).`
            : `Destination (${course.country}) differs from your preference (${profile.destination}).`,
    },
    {
      id: 'budget',
      label: 'Tuition budget',
      status: budgetStatus,
      message: budgetMessage,
    },
  ];

  const unmetMandatoryCount = mandatoryChecks.filter((c) => c.status === 'unmet').length;
  const unmetPreferenceCount = preferenceChecks.filter((c) => c.status === 'unmet').length;
  const unknownPreferenceCount = preferenceChecks.filter((c) => c.status === 'unknown').length;
  const metPreferenceCount = preferenceChecks.filter((c) => c.status === 'met').length;

  let category = FIT_CATEGORIES.STRONG;
  let summary = 'Meets all sample academic requirements and preferences.';

  if (unmetMandatoryCount > 0) {
    category = FIT_CATEGORIES.LIMITED;
    summary =
      unmetMandatoryCount === 1
        ? 'One sample mandatory requirement is unmet.'
        : `${unmetMandatoryCount} sample mandatory requirements are unmet.`;
  } else if (unmetPreferenceCount > 0 || unknownPreferenceCount > 0) {
    category = FIT_CATEGORIES.POTENTIAL;
    if (unknownPreferenceCount > 0 && unmetPreferenceCount === 0) {
      summary = 'Meets sample academic requirements; tuition is not listed for budget review.';
    } else if (unknownPreferenceCount > 0 && unmetPreferenceCount > 0) {
      summary = 'Meets sample academic requirements with preference gaps and unlisted tuition.';
    } else if (unmetPreferenceCount === 1) {
      summary = 'Meets sample academic requirements with one preference difference.';
    } else {
      summary = `Meets sample academic requirements with ${unmetPreferenceCount} preference differences.`;
    }
  }

  return {
    courseId: course.id,
    category,
    summary,
    mandatoryChecks,
    preferenceChecks,
    unmetMandatoryCount,
    unmetPreferenceCount,
    unknownPreferenceCount,
    metPreferenceCount,
    estimatedTotalUSD: estimatedTotal ? estimatedTotal.amount : null,
  };
}

/**
 * Evaluate all courses and return them sorted deterministically by:
 *  1. Fit category (Strong -> Potential -> Limited)
 *  2. Fewer unmet mandatory requirements
 *  3. More satisfied preference checks
 *  4. Known budget checks before unknown tuition
 *  5. Lower normalized total tuition (unknown last)
 *  6. Course code ascending
 */
export function evaluateAndSortCourses(courses, profile) {
  const entries = courses.map((course) => ({
    course,
    evaluation: evaluateCourse(course, profile),
  }));

  entries.sort((a, b) => {
    const evA = a.evaluation;
    const evB = b.evaluation;

    const categoryDiff = FIT_ORDER[evA.category] - FIT_ORDER[evB.category];
    if (categoryDiff !== 0) return categoryDiff;

    if (evA.unmetMandatoryCount !== evB.unmetMandatoryCount) {
      return evA.unmetMandatoryCount - evB.unmetMandatoryCount;
    }

    if (evA.metPreferenceCount !== evB.metPreferenceCount) {
      return evB.metPreferenceCount - evA.metPreferenceCount;
    }

    if (evA.unknownPreferenceCount !== evB.unknownPreferenceCount) {
      return evA.unknownPreferenceCount - evB.unknownPreferenceCount;
    }

    const tuitionA = evA.estimatedTotalUSD ?? Number.POSITIVE_INFINITY;
    const tuitionB = evB.estimatedTotalUSD ?? Number.POSITIVE_INFINITY;
    if (tuitionA !== tuitionB) return tuitionA - tuitionB;

    return a.course.code.localeCompare(b.course.code);
  });

  return entries;
}

const PROFILE_KEYS = [
  'qualification',
  'background',
  'score',
  'studyLevel',
  'subjectInterest',
  'destination',
  'maxBudgetUSD',
];

/**
 * Determine whether two profile objects have identical normalized field values.
 * Used to detect when a previously evaluated profile has been modified.
 * @param {object | null} a
 * @param {object | null} b
 * @returns {boolean}
 */
export function profilesAreEqual(a, b) {
  if (!a || !b) return false;
  return PROFILE_KEYS.every((key) => {
    const valA = a[key] === null || a[key] === undefined ? '' : String(a[key]).trim();
    const valB = b[key] === null || b[key] === undefined ? '' : String(b[key]).trim();
    return valA === valB;
  });
}

/**
 * Summarize category counts from a list of evaluation objects.
 */
export function summarizeEvaluations(evaluations) {
  return evaluations.reduce(
    (acc, ev) => {
      if (ev.category === FIT_CATEGORIES.STRONG) acc.strong += 1;
      else if (ev.category === FIT_CATEGORIES.POTENTIAL) acc.potential += 1;
      else acc.limited += 1;
      return acc;
    },
    { strong: 0, potential: 0, limited: 0 }
  );
}

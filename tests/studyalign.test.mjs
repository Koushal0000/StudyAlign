import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { SAMPLE_COURSES, SAMPLE_PROFILE } from '../src/data/courses.js';
import {
  formatDurationMonths,
  formatTuitionBasis,
  formatUSD,
  getEstimatedTotalTuition,
  getNormalizedTuitionAmount,
} from '../src/utils/format.js';
import {
  evaluateAndSortCourses,
  evaluateCourse,
  filterByFitCategory,
  FIT_CATEGORIES,
  FIT_FILTER_ALL,
  profilesAreEqual,
  summarizeEvaluations,
  validateProfile,
} from '../src/utils/matching.js';
import { filterCourses, sortCourses } from '../src/utils/filters.js';
import {
  addCompareId,
  buildComparisonRows,
  filterComparisonRows,
  getComparisonInsights,
  getValidCourseById,
  MAX_COMPARE_COURSES,
  removeCompareId,
  resolveSampleCompareIds,
  SAMPLE_COMPARE_IDS,
  setCompareSlot,
  swapCompareSlots,
} from '../src/utils/compare.js';
import {
  buildSampleEnquiry,
  createInitialEnquiry,
  MAX_QUESTION_LENGTH,
  validateCounsellingForm,
} from '../src/utils/counselling.js';
import {
  getCountryBySlug,
  getDestinationCourseStats,
  getSlugByCountry,
} from '../src/utils/destinations.js';

const getCourse = (id) => {
  const found = SAMPLE_COURSES.find((c) => c.id === id);
  assert.ok(found, `Expected course ${id} to exist`);
  return found;
};

describe('Dataset invariants', () => {
  it('contains 12 fictional courses with unique IDs and preserved Milestone 1 IDs', () => {
    assert.equal(SAMPLE_COURSES.length, 12);
    const ids = new Set(SAMPLE_COURSES.map((c) => c.id));
    assert.equal(ids.size, 12);
    assert.ok(ids.has('msc-applied-data-science-aldergate'));
    assert.ok(ids.has('ms-sustainable-architecture-redwood'));
    assert.ok(ids.has('beng-clean-energy-northbridge'));
  });

  it('includes courses across all four target destinations and both levels', () => {
    const countries = new Set(SAMPLE_COURSES.map((c) => c.country));
    assert.deepEqual(
      countries,
      new Set(['United Kingdom', 'United States', 'Canada', 'Australia'])
    );
    const levels = new Set(SAMPLE_COURSES.map((c) => c.level));
    assert.deepEqual(levels, new Set(['Undergraduate', 'Postgraduate']));
  });

  it('includes at least one course with unavailable tuition', () => {
    const missing = SAMPLE_COURSES.filter((c) => c.tuitionUSD === null);
    assert.ok(missing.length >= 1);
  });
});

describe('Tuition normalization & formatting', () => {
  it('returns quoted amount directly for full-course tuition', () => {
    const uk = getCourse('msc-applied-data-science-aldergate');
    assert.deepEqual(getEstimatedTotalTuition(uk), { amount: 31800, isEstimate: false });
    assert.equal(getNormalizedTuitionAmount(uk), 31800);
  });

  it('calculates annual * durationMonths / 12 for annual tuition', () => {
    const us = getCourse('ms-sustainable-architecture-redwood');
    assert.deepEqual(getEstimatedTotalTuition(us), { amount: 89000, isEstimate: true });

    const ca = getCourse('beng-clean-energy-northbridge');
    assert.deepEqual(getEstimatedTotalTuition(ca), { amount: 115600, isEstimate: true });

    // Non-integer year check (18 months)
    const eighteenMonth = { tuitionUSD: 30000, tuitionBasis: 'annual', durationMonths: 18 };
    assert.deepEqual(getEstimatedTotalTuition(eighteenMonth), { amount: 45000, isEstimate: true });
  });

  it('returns null (never zero) and formats "Not listed" for missing tuition', () => {
    const missing = getCourse('mds-urban-analytics-banksia');
    assert.equal(getEstimatedTotalTuition(missing), null);
    assert.equal(getNormalizedTuitionAmount(missing), null);
    assert.equal(formatUSD(null), 'Not listed');
    assert.equal(formatUSD(undefined), 'Not listed');
    assert.equal(formatTuitionBasis(null), 'Not listed');
    assert.equal(formatDurationMonths(12), '12 months');
    assert.equal(formatDurationMonths(24), '24 months (2 yrs)');
    assert.equal(formatDurationMonths(0), 'Not listed');
  });
});

describe('Profile validation', () => {
  it('flags required missing fields and out-of-range scores', () => {
    const errors = validateProfile({
      qualification: '',
      background: '',
      score: '105',
      studyLevel: '',
      subjectInterest: '',
      maxBudgetUSD: '-500',
    });
    assert.ok(errors.qualification);
    assert.ok(errors.background);
    assert.ok(errors.score);
    assert.ok(errors.studyLevel);
    assert.ok(errors.subjectInterest);
    assert.ok(errors.maxBudgetUSD);
  });

  it('accepts boundary scores 0 and 100 and valid sample profile', () => {
    assert.equal(Object.keys(validateProfile({ ...SAMPLE_PROFILE, score: '0' })).length, 0);
    assert.equal(Object.keys(validateProfile({ ...SAMPLE_PROFILE, score: '100' })).length, 0);
    assert.equal(Object.keys(validateProfile(SAMPLE_PROFILE)).length, 0);
  });
});

describe('Rule-based matching engine', () => {
  it('classifies Strong fit when all mandatory requirements and preferences match', () => {
    const uk = getCourse('msc-applied-data-science-aldergate');
    const ev = evaluateCourse(uk, SAMPLE_PROFILE);
    assert.equal(ev.category, FIT_CATEGORIES.STRONG);
    assert.equal(ev.unmetMandatoryCount, 0);
    assert.equal(ev.unmetPreferenceCount, 0);
    assert.equal(ev.unknownPreferenceCount, 0);
  });

  it('handles exact budget boundary conditions (exact match vs $1 over)', () => {
    const uk = getCourse('msc-applied-data-science-aldergate'); // 31800 full course
    const exact = evaluateCourse(uk, { ...SAMPLE_PROFILE, maxBudgetUSD: '31800' });
    assert.equal(exact.category, FIT_CATEGORIES.STRONG);

    const oneOver = evaluateCourse(uk, { ...SAMPLE_PROFILE, maxBudgetUSD: '31799' });
    assert.equal(oneOver.category, FIT_CATEGORIES.POTENTIAL);
    const budgetCheck = oneOver.preferenceChecks.find((c) => c.id === 'budget');
    assert.equal(budgetCheck.status, 'unmet');
  });

  it('handles missing tuition as unknown (never automatically affordable)', () => {
    const missing = getCourse('mds-urban-analytics-banksia'); // Data Science PG, AU, null tuition
    const ev = evaluateCourse(missing, {
      ...SAMPLE_PROFILE,
      destination: 'Any Destination',
      maxBudgetUSD: '90000',
    });
    assert.equal(ev.category, FIT_CATEGORIES.POTENTIAL);
    const budgetCheck = ev.preferenceChecks.find((c) => c.id === 'budget');
    assert.equal(budgetCheck.status, 'unknown');
    assert.match(budgetCheck.message, /not listed/i);
  });

  it('handles academic score boundary conditions', () => {
    const uk = getCourse('msc-applied-data-science-aldergate'); // minScore: 70
    const atMin = evaluateCourse(uk, { ...SAMPLE_PROFILE, score: '70' });
    assert.equal(atMin.category, FIT_CATEGORIES.STRONG);

    const belowMin = evaluateCourse(uk, { ...SAMPLE_PROFILE, score: '69.9' });
    assert.equal(belowMin.category, FIT_CATEGORIES.LIMITED);
    assert.equal(belowMin.mandatoryChecks.find((c) => c.id === 'score').status, 'unmet');
  });

  it('detects qualification mismatch as Limited fit', () => {
    const uk = getCourse('msc-applied-data-science-aldergate'); // Bachelor's required
    const ev = evaluateCourse(uk, { ...SAMPLE_PROFILE, qualification: 'High School' });
    assert.equal(ev.category, FIT_CATEGORIES.LIMITED);
    assert.equal(ev.mandatoryChecks.find((c) => c.id === 'qualification').status, 'unmet');
  });

  it('detects study level mismatch as Limited fit', () => {
    const ug = getCourse('bsc-computer-science-st-helens');
    const ev = evaluateCourse(ug, SAMPLE_PROFILE); // Postgraduate profile
    assert.equal(ev.category, FIT_CATEGORIES.LIMITED);
    assert.equal(ev.mandatoryChecks.find((c) => c.id === 'studyLevel').status, 'unmet');
  });

  it('detects subject mismatch as Potential fit when mandatory rules pass', () => {
    const mpp = getCourse('mpp-global-governance-marlow'); // Any background, UK, 34900, tag "data policy"
    const ev = evaluateCourse(mpp, {
      ...SAMPLE_PROFILE,
      subjectInterest: 'Architecture',
    });
    assert.equal(ev.category, FIT_CATEGORIES.POTENTIAL);
    assert.equal(ev.mandatoryChecks.every((c) => c.status === 'met'), true);
    assert.equal(ev.preferenceChecks.find((c) => c.id === 'subject').status, 'unmet');
  });

  it('treats Any Destination as satisfied across countries', () => {
    const csUS = getCourse('ms-computer-science-carmichael'); // US, 76400 total
    const ev = evaluateCourse(csUS, {
      ...SAMPLE_PROFILE,
      subjectInterest: 'Computer Science',
      destination: 'Any Destination',
      maxBudgetUSD: '100000',
    });
    assert.equal(ev.category, FIT_CATEGORIES.STRONG);
    assert.equal(ev.preferenceChecks.find((c) => c.id === 'destination').status, 'met');
  });

  it('sorts recommendations deterministically (Strong -> Potential -> Limited)', () => {
    const run1 = evaluateAndSortCourses(SAMPLE_COURSES, SAMPLE_PROFILE);
    const run2 = evaluateAndSortCourses(SAMPLE_COURSES, SAMPLE_PROFILE);

    assert.deepEqual(
      run1.map((e) => e.course.id),
      run2.map((e) => e.course.id)
    );

    const rank = {
      [FIT_CATEGORIES.STRONG]: 0,
      [FIT_CATEGORIES.POTENTIAL]: 1,
      [FIT_CATEGORIES.LIMITED]: 2,
    };
    for (let i = 1; i < run1.length; i++) {
      assert.ok(
        rank[run1[i - 1].evaluation.category] <= rank[run1[i].evaluation.category],
        'Expected non-decreasing fit category rank'
      );
    }

    assert.equal(run1[0].course.id, 'msc-applied-data-science-aldergate');
    assert.equal(run1[0].evaluation.category, FIT_CATEGORIES.STRONG);

    const summary = summarizeEvaluations(run1.map((e) => e.evaluation));
    assert.equal(summary.strong + summary.potential + summary.limited, 12);
    assert.ok(summary.strong >= 1 && summary.potential >= 1 && summary.limited >= 1);
  });
});

describe('Catalogue filtering & sorting', () => {
  it('combines filters accurately and separates unknown tuition when budget filter is active', () => {
    const { matched, unknownBudget } = filterCourses(SAMPLE_COURSES, {
      search: '',
      country: 'Australia',
      level: 'Postgraduate',
      subject: '',
      maxBudget: '70000',
    });
    assert.equal(matched.length, 1);
    assert.equal(matched[0].id, 'msc-environmental-data-southern-cross'); // 58800 est.
    assert.equal(unknownBudget.length, 1);
    assert.equal(unknownBudget[0].id, 'mds-urban-analytics-banksia'); // null tuition
  });

  it('places unknown tuition last when sorting tuition ascending or descending', () => {
    const asc = sortCourses(SAMPLE_COURSES, 'tuition-asc');
    assert.equal(asc.at(-1).tuitionUSD, null);
    assert.equal(asc.at(-2).tuitionUSD, null);
    assert.equal(asc[0].id, 'msc-applied-data-science-aldergate'); // 31800 lowest

    const desc = sortCourses(SAMPLE_COURSES, 'tuition-desc');
    assert.equal(desc.at(-1).tuitionUSD, null);
    assert.equal(desc.at(-2).tuitionUSD, null);
    assert.equal(desc[0].id, 'ba-business-economics-silverlake'); // 130000 highest
  });
});

describe('Comparison selection rules', () => {
  it('prevents duplicates, enforces max of 2 selections, and supports removal', () => {
    assert.equal(MAX_COMPARE_COURSES, 2);

    const s1 = addCompareId([], 'sa-1');
    assert.equal(s1.status, 'added');
    assert.deepEqual(s1.ids, ['sa-1']);

    const dup = addCompareId(s1.ids, 'sa-1');
    assert.equal(dup.status, 'duplicate');
    assert.deepEqual(dup.ids, ['sa-1']);

    const s2 = addCompareId(s1.ids, 'sa-2');
    assert.equal(s2.status, 'added');
    assert.deepEqual(s2.ids, ['sa-1', 'sa-2']);

    const overflow = addCompareId(s2.ids, 'sa-3');
    assert.equal(overflow.status, 'full');
    assert.deepEqual(overflow.ids, ['sa-1', 'sa-2']);

    const afterRemove = removeCompareId(s2.ids, 'sa-1');
    assert.deepEqual(afterRemove, ['sa-2']);

    const s3 = addCompareId(afterRemove, 'sa-3');
    assert.equal(s3.status, 'added');
    assert.deepEqual(s3.ids, ['sa-2', 'sa-3']);
  });
});

describe('Profile dirty-state detection', () => {
  it('detects when evaluated profile fields are modified or restored', () => {
    assert.equal(profilesAreEqual(null, SAMPLE_PROFILE), false);
    assert.equal(profilesAreEqual(SAMPLE_PROFILE, { ...SAMPLE_PROFILE }), true);
    assert.equal(
      profilesAreEqual(SAMPLE_PROFILE, { ...SAMPLE_PROFILE, score: ' 78 ' }),
      true
    );
    assert.equal(
      profilesAreEqual(SAMPLE_PROFILE, { ...SAMPLE_PROFILE, maxBudgetUSD: '85000' }),
      false
    );
    assert.equal(
      profilesAreEqual(SAMPLE_PROFILE, { ...SAMPLE_PROFILE, destination: 'Canada' }),
      false
    );
    assert.equal(
      profilesAreEqual(SAMPLE_PROFILE, { ...SAMPLE_PROFILE, score: '80' }),
      false
    );
  });
});

describe('Milestone 3 comparison engine', () => {
  const validIds = new Set(SAMPLE_COURSES.map((c) => c.id));

  it('handles slot assignment, replacement, duplicate prevention, invalid IDs, removal, and swap', () => {
    const a = setCompareSlot([null, null], 0, 'msc-applied-data-science-aldergate', validIds);
    assert.equal(a.status, 'updated');
    assert.deepEqual(a.slots, ['msc-applied-data-science-aldergate', null]);

    // Duplicate in opposite slot rejected
    const dup = setCompareSlot(a.slots, 1, 'msc-applied-data-science-aldergate', validIds);
    assert.equal(dup.status, 'duplicate');
    assert.deepEqual(dup.slots, ['msc-applied-data-science-aldergate', null]);

    // Invalid ID ignored
    const inv = setCompareSlot(a.slots, 1, 'does-not-exist', validIds);
    assert.equal(inv.status, 'invalid');
    assert.deepEqual(inv.slots, ['msc-applied-data-science-aldergate', null]);

    // Assign Course B
    const b = setCompareSlot(a.slots, 1, 'ms-sustainable-architecture-redwood', validIds);
    assert.equal(b.status, 'updated');
    assert.deepEqual(b.slots, [
      'msc-applied-data-science-aldergate',
      'ms-sustainable-architecture-redwood',
    ]);

    // Replace Course A independently
    const rep = setCompareSlot(b.slots, 0, 'msc-artificial-intelligence-kingsmere', validIds);
    assert.equal(rep.status, 'updated');
    assert.deepEqual(rep.slots, [
      'msc-artificial-intelligence-kingsmere',
      'ms-sustainable-architecture-redwood',
    ]);

    // Swap Course A and Course B
    const swapped = swapCompareSlots(rep.slots);
    assert.deepEqual(swapped, [
      'ms-sustainable-architecture-redwood',
      'msc-artificial-intelligence-kingsmere',
    ]);

    // Remove Course A only (Course B stays in slot 1)
    const clearedA = setCompareSlot(swapped, 0, null, validIds);
    assert.equal(clearedA.status, 'cleared');
    assert.deepEqual(clearedA.slots, [null, 'msc-artificial-intelligence-kingsmere']);
  });

  it('calculates annual vs full-course tuition insights and duration difference accurately', () => {
    const courseA = getCourse('msc-applied-data-science-aldergate'); // 31800 full, 12 mo
    const courseB = getCourse('ms-sustainable-architecture-redwood'); // 44500/yr = 89000 est, 24 mo
    const insights = getComparisonInsights(courseA, courseB);

    assert.equal(insights.tuition.available, true);
    assert.equal(insights.tuition.equal, false);
    assert.equal(insights.tuition.differenceUSD, 57200);
    assert.equal(insights.tuition.lowerCourse, 'A');
    assert.equal(insights.duration.equal, false);
    assert.equal(insights.duration.differenceMonths, 12);
    assert.equal(insights.duration.shorterCourse, 'A');
  });

  it('handles missing tuition and equal tuition/duration values appropriately', () => {
    const known = getCourse('msc-applied-data-science-aldergate'); // 31800, 12 mo
    const missing = getCourse('mds-urban-analytics-banksia'); // null tuition, 18 mo
    const missingInsights = getComparisonInsights(known, missing);

    assert.equal(missingInsights.tuition.available, false);
    assert.equal(missingInsights.tuition.differenceUSD, null);
    assert.equal(missingInsights.tuition.label, 'Tuition difference unavailable.');
    assert.equal(missingInsights.duration.differenceMonths, 6);

    const cloneEqual = { ...known, id: 'equal-clone' };
    const equalInsights = getComparisonInsights(known, cloneEqual);
    assert.equal(equalInsights.tuition.equal, true);
    assert.equal(equalInsights.tuition.differenceUSD, 0);
    assert.equal(equalInsights.duration.equal, true);
    assert.equal(equalInsights.duration.differenceMonths, 0);
  });

  it('filters differences accurately, treats two nulls as equal, and normalizes array order', () => {
    const courseA = {
      ...getCourse('mds-urban-analytics-banksia'), // tuitionUSD: null
      acceptedBackgrounds: ['Mathematics & Statistics', 'Computer Science & IT'],
    };
    const courseB = {
      ...courseA,
      id: 'clone-b',
      tuitionUSD: null,
      acceptedBackgrounds: ['Computer Science & IT', 'Mathematics & Statistics'],
      intake: 'September 2027',
    };

    const rows = buildComparisonRows(courseA, courseB);
    const tuitionRow = rows.find((r) => r.id === 'normalizedTuition');
    const bgRow = rows.find((r) => r.id === 'acceptedBackgrounds');
    const intakeRow = rows.find((r) => r.id === 'intake');

    assert.equal(tuitionRow.isDifferent, false);
    assert.equal(tuitionRow.valueA, 'Not listed');
    assert.equal(bgRow.isDifferent, false);
    assert.equal(intakeRow.isDifferent, true);

    const diffOnly = filterComparisonRows(rows, true);
    assert.deepEqual(
      diffOnly.map((r) => r.id),
      ['intake']
    );

    // One missing vs one known tuition MUST be flagged different
    const courseC = { ...courseA, tuitionUSD: 25000, tuitionBasis: 'annual' };
    const missingVsKnown = buildComparisonRows(courseA, courseC);
    assert.equal(missingVsKnown.find((r) => r.id === 'normalizedTuition').isDifferent, true);
  });

  it('validates course IDs for counselling handoff safely', () => {
    assert.equal(
      getValidCourseById(SAMPLE_COURSES, 'msc-applied-data-science-aldergate')?.code,
      'SA-01'
    );
    assert.equal(getValidCourseById(SAMPLE_COURSES, 'invalid-id'), null);
    assert.equal(getValidCourseById(SAMPLE_COURSES, ''), null);
    assert.equal(getValidCourseById(SAMPLE_COURSES, null), null);
  });
});

describe('Milestone 4 mock counselling & validation', () => {
  it('rejects empty, whitespace-only, and unknown course/intake/topic submissions', () => {
    const empty = validateCounsellingForm(createInitialEnquiry(null), SAMPLE_COURSES);
    assert.equal(empty.isValid, false);
    assert.ok(empty.errors.courseId);
    assert.ok(empty.errors.intake);
    assert.ok(empty.errors.topic);
    assert.equal(empty.firstErrorField, 'courseId');

    const invalid = validateCounsellingForm(
      {
        courseId: 'unknown-course',
        intake: '   ',
        topic: 'Invalid topic',
        questions: 'a'.repeat(MAX_QUESTION_LENGTH + 1),
      },
      SAMPLE_COURSES
    );
    assert.equal(invalid.isValid, false);
    assert.ok(invalid.errors.courseId);
    assert.ok(invalid.errors.intake);
    assert.ok(invalid.errors.topic);
    assert.ok(invalid.errors.questions);
  });

  it('rejects invalid intake values even with a valid course', () => {
    const result = validateCounsellingForm(
      {
        courseId: 'msc-applied-data-science-aldergate',
        intake: 'Summer 2099',
        topic: 'Course selection',
        questions: '',
      },
      SAMPLE_COURSES
    );
    assert.equal(result.isValid, false);
    assert.ok(result.errors.intake);
    assert.equal(result.firstErrorField, 'intake');
  });

  it('accepts valid sample enquiry and resets cleanly', () => {
    const uk = getCourse('msc-applied-data-science-aldergate');
    const sample = buildSampleEnquiry(SAMPLE_COURSES, uk);
    const valid = validateCounsellingForm(sample, SAMPLE_COURSES);
    assert.equal(valid.isValid, true);
    assert.equal(valid.firstErrorField, null);
    assert.equal(valid.validatedCourse?.id, uk.id);

    const reset = createInitialEnquiry(null);
    assert.deepEqual(reset, {
      courseId: '',
      intake: '',
      topic: '',
      background: '',
      questions: '',
    });
  });
});

describe('Milestone 4 destination guide helpers', () => {
  const destMeta = [
    { id: 'united-kingdom', name: 'United Kingdom' },
    { id: 'united-states', name: 'United States' },
    { id: 'canada', name: 'Canada' },
    { id: 'australia', name: 'Australia' },
  ];

  it('calculates dynamic course counts accurately from the dataset', () => {
    const uk = getDestinationCourseStats(SAMPLE_COURSES, 'United Kingdom');
    const us = getDestinationCourseStats(SAMPLE_COURSES, 'United States');
    const ca = getDestinationCourseStats(SAMPLE_COURSES, 'Canada');
    const au = getDestinationCourseStats(SAMPLE_COURSES, 'Australia');

    assert.equal(uk.total + us.total + ca.total + au.total, 12);
    assert.equal(uk.total, 4);
    assert.equal(us.total, 3);
    assert.equal(ca.total, 2);
    assert.equal(au.total, 3);
    assert.equal(uk.undergraduate + uk.postgraduate, uk.total);
  });

  it('resolves valid destination slugs and ignores unknown country params safely', () => {
    assert.equal(getCountryBySlug(destMeta, 'united-kingdom'), 'United Kingdom');
    assert.equal(getCountryBySlug(destMeta, 'CANADA'), 'Canada');
    assert.equal(getCountryBySlug(destMeta, 'invalid-land'), null);
    assert.equal(getCountryBySlug(destMeta, ''), null);
    assert.equal(getSlugByCountry(destMeta, 'Australia'), 'australia');
    assert.equal(getSlugByCountry(destMeta, 'Unknown'), '');

    const resolvedCountry = getCountryBySlug(destMeta, 'australia');
    const { matched, unknownBudget } = filterCourses(SAMPLE_COURSES, {
      search: '',
      country: resolvedCountry,
      level: '',
      subject: '',
      maxBudget: '',
    });
    assert.equal(matched.length + unknownBudget.length, 3);
    assert.ok(matched.every((c) => c.country === 'Australia'));
  });
});

describe('Final competitive enhancements', () => {
  it('filters evaluated courses accurately by recommendation category and combines with catalogue filters', () => {
    const entries = evaluateAndSortCourses(SAMPLE_COURSES, SAMPLE_PROFILE);
    const evaluationMap = new Map(entries.map((e) => [e.course.id, e.evaluation]));
    const summary = summarizeEvaluations(entries.map((e) => e.evaluation));

    const all = filterByFitCategory(SAMPLE_COURSES, evaluationMap, FIT_FILTER_ALL);
    assert.equal(all.length, SAMPLE_COURSES.length);

    const strong = filterByFitCategory(SAMPLE_COURSES, evaluationMap, FIT_CATEGORIES.STRONG);
    const potential = filterByFitCategory(SAMPLE_COURSES, evaluationMap, FIT_CATEGORIES.POTENTIAL);
    const limited = filterByFitCategory(SAMPLE_COURSES, evaluationMap, FIT_CATEGORIES.LIMITED);

    assert.equal(strong.length, summary.strong);
    assert.equal(potential.length, summary.potential);
    assert.equal(limited.length, summary.limited);
    assert.ok(strong.every((c) => evaluationMap.get(c.id).category === FIT_CATEGORIES.STRONG));
    assert.ok(
      potential.every((c) => evaluationMap.get(c.id).category === FIT_CATEGORIES.POTENTIAL)
    );
    assert.ok(limited.every((c) => evaluationMap.get(c.id).category === FIT_CATEGORIES.LIMITED));

    // Combined with country filter (UK + Strong Fit)
    const { matched } = filterCourses(SAMPLE_COURSES, {
      search: '',
      country: 'United Kingdom',
      level: '',
      subject: '',
      maxBudget: '',
    });
    const ukStrong = filterByFitCategory(matched, evaluationMap, FIT_CATEGORIES.STRONG);
    assert.ok(ukStrong.length >= 1);
    assert.ok(ukStrong.every((c) => c.country === 'United Kingdom'));
    assert.ok(ukStrong.every((c) => evaluationMap.get(c.id).category === FIT_CATEGORIES.STRONG));

    // Gracefully returns all courses when evaluation map is empty
    assert.equal(
      filterByFitCategory(SAMPLE_COURSES, new Map(), FIT_CATEGORIES.STRONG).length,
      SAMPLE_COURSES.length
    );
  });

  it('resolves validated one-click sample comparison IDs (SA-01 and SA-02)', () => {
    const validIds = new Set(SAMPLE_COURSES.map((c) => c.id));
    assert.deepEqual(SAMPLE_COMPARE_IDS, [
      'msc-applied-data-science-aldergate',
      'ms-sustainable-architecture-redwood',
    ]);
    const resolved = resolveSampleCompareIds(validIds);
    assert.deepEqual(resolved, SAMPLE_COMPARE_IDS);
    assert.equal(getValidCourseById(SAMPLE_COURSES, resolved[0])?.code, 'SA-01');
    assert.equal(getValidCourseById(SAMPLE_COURSES, resolved[1])?.code, 'SA-02');

    // Rejects incomplete/invalid ID sets
    assert.equal(resolveSampleCompareIds(new Set(['msc-applied-data-science-aldergate'])), null);
    assert.equal(resolveSampleCompareIds(null), null);
  });

  it('computes zero-based visual comparison bar percentages safely', () => {
    const courseA = getCourse('msc-applied-data-science-aldergate'); // 31800 full, 12 mo
    const courseB = getCourse('ms-sustainable-architecture-redwood'); // 89000 est, 24 mo
    const insights = getComparisonInsights(courseA, courseB);

    assert.equal(insights.tuition.amountA, 31800);
    assert.equal(insights.tuition.amountB, 89000);
    assert.equal(insights.tuition.maxAmount, 89000);
    assert.equal(insights.tuition.percentB, 100);
    assert.equal(insights.tuition.percentA, Math.round((31800 / 89000) * 1000) / 10);

    assert.equal(insights.duration.monthsA, 12);
    assert.equal(insights.duration.monthsB, 24);
    assert.equal(insights.duration.maxMonths, 24);
    assert.equal(insights.duration.percentA, 50);
    assert.equal(insights.duration.percentB, 100);

    // Equal values -> both 100% of common scale
    const equal = getComparisonInsights(courseA, { ...courseA, id: 'clone-eq' });
    assert.equal(equal.tuition.percentA, 100);
    assert.equal(equal.tuition.percentB, 100);
    assert.equal(equal.duration.percentA, 100);
    assert.equal(equal.duration.percentB, 100);

    // Missing tuition -> null percentages (never treated as $0)
    const missing = getCourse('mds-urban-analytics-banksia');
    const withMissing = getComparisonInsights(courseA, missing);
    assert.equal(withMissing.tuition.available, false);
    assert.equal(withMissing.tuition.amountA, 31800);
    assert.equal(withMissing.tuition.amountB, null);
    assert.equal(withMissing.tuition.percentA, null);
    assert.equal(withMissing.tuition.percentB, null);
    assert.equal(withMissing.tuition.maxAmount, null);
    // Duration bar still valid even when tuition is missing
    assert.equal(withMissing.duration.percentB, 100);
  });
});

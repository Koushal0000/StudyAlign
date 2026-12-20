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
  FIT_CATEGORIES,
  profilesAreEqual,
  summarizeEvaluations,
  validateProfile,
} from '../src/utils/matching.js';
import { filterCourses, sortCourses } from '../src/utils/filters.js';
import { addCompareId, MAX_COMPARE_COURSES, removeCompareId } from '../src/utils/compare.js';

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

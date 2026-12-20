import { getValidCourseById } from './compare.js';

export const MAX_QUESTION_LENGTH = 500;

export const GUIDANCE_TOPICS = [
  'Academic eligibility',
  'Course selection',
  'Tuition and budget planning',
  'Application preparation',
  'Comparing study destinations',
];

const FALLBACK_INTAKES = [
  'September 2027',
  'August 2027',
  'January 2028',
  'February 2028',
  'July 2027',
  'Flexible / Undecided',
];

/**
 * Build valid intake options for the selected course, putting the course's
 * own intake first when available.
 */
export function getIntakeOptionsForCourse(course) {
  const options = [];
  if (course?.intake) {
    options.push(course.intake);
  }
  for (const term of FALLBACK_INTAKES) {
    if (!options.includes(term)) {
      options.push(term);
    }
  }
  return options;
}

/**
 * Create a clean empty form state, pre-filling course & its intake when valid.
 */
export function createInitialEnquiry(course = null) {
  return {
    courseId: course ? course.id : '',
    intake: course?.intake ?? '',
    topic: '',
    background: '',
    questions: '',
  };
}

/**
 * Create a fictional sample enquiry for quick recruiter testing.
 * Contains no personal information.
 */
export function buildSampleEnquiry(courses, preferredCourse = null) {
  const targetCourse = preferredCourse ?? courses[0] ?? null;
  return {
    courseId: targetCourse ? targetCourse.id : '',
    intake: targetCourse?.intake ?? 'September 2027',
    topic: 'Tuition and budget planning',
    background: 'Computer Science & IT',
    questions:
      'I would like to compare total estimated tuition, typical workload, and sample academic preparation requirements for this fictional program.',
  };
}

/**
 * Validate a mock counselling enquiry purely on the client side.
 * Rejects whitespace-only required values, unknown course IDs,
 * invalid intake/topic selections, and overly long optional questions.
 */
export function validateCounsellingForm(form, courses) {
  const errors = {};
  const fieldOrder = ['courseId', 'intake', 'topic', 'questions'];

  const courseId = typeof form?.courseId === 'string' ? form.courseId.trim() : '';
  const course = courseId ? getValidCourseById(courses, courseId) : null;

  if (!courseId) {
    errors.courseId = 'Select a course to discuss.';
  } else if (!course) {
    errors.courseId = 'Selected course is not in the sample catalogue.';
  }

  const intake = typeof form?.intake === 'string' ? form.intake.trim() : '';
  const allowedIntakes = getIntakeOptionsForCourse(course);
  if (!intake) {
    errors.intake = 'Select a preferred intake.';
  } else if (!allowedIntakes.includes(intake)) {
    errors.intake = 'Choose a valid intake option.';
  }

  const topic = typeof form?.topic === 'string' ? form.topic.trim() : '';
  if (!topic) {
    errors.topic = 'Select your main guidance topic.';
  } else if (!GUIDANCE_TOPICS.includes(topic)) {
    errors.topic = 'Choose a valid guidance topic.';
  }

  const questions = typeof form?.questions === 'string' ? form.questions : '';
  if (questions.length > MAX_QUESTION_LENGTH) {
    errors.questions = `Keep sample questions under ${MAX_QUESTION_LENGTH} characters.`;
  }

  const firstErrorField = fieldOrder.find((key) => Boolean(errors[key])) ?? null;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    firstErrorField,
    validatedCourse: course,
  };
}

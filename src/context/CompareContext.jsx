import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { SAMPLE_COURSES } from '../data/courses';
import {
  getValidCourseById,
  MAX_COMPARE_COURSES,
  resolveSampleCompareIds,
  setCompareSlot,
  swapCompareSlots,
} from '../utils/compare';

const CompareContext = createContext(null);
const VALID_COURSE_IDS = new Set(SAMPLE_COURSES.map((c) => c.id));

/**
 * Shared client-side comparison selection state (max 2 unique courses in slots [A, B]).
 * Preserved across route navigation without storing any student profile data.
 */
export function CompareProvider({ children }) {
  const [slots, setSlots] = useState([null, null]);
  const [statusMessage, setStatusMessage] = useState('');

  const selectedIds = useMemo(() => slots.filter(Boolean), [slots]);

  const slotCourses = useMemo(
    () => [
      getValidCourseById(SAMPLE_COURSES, slots[0]),
      getValidCourseById(SAMPLE_COURSES, slots[1]),
    ],
    [slots]
  );

  const selectedCourses = useMemo(() => slotCourses.filter(Boolean), [slotCourses]);

  const setSlot = useCallback((slotIndex, courseId) => {
    const slotLabel = slotIndex === 0 ? 'Course A' : 'Course B';
    let outcome = 'updated';

    setSlots((prev) => {
      const result = setCompareSlot(prev, slotIndex, courseId || null, VALID_COURSE_IDS);
      outcome = result.status;
      return result.slots;
    });

    const course = getValidCourseById(SAMPLE_COURSES, courseId);
    if (outcome === 'cleared') {
      setStatusMessage(`${slotLabel} cleared from comparison.`);
    } else if (outcome === 'duplicate') {
      setStatusMessage(
        `${course ? course.title : 'That course'} is already selected in the other slot.`
      );
    } else if (outcome === 'updated' && course) {
      setStatusMessage(`${slotLabel} set to ${course.title}.`);
    }

    return outcome;
  }, []);

  const clearSlot = useCallback(
    (slotIndex) => setSlot(slotIndex, null),
    [setSlot]
  );

  const swapSlots = useCallback(() => {
    setSlots((prev) => swapCompareSlots(prev));
    setStatusMessage('Course A and Course B swapped.');
  }, []);

  const addCourse = useCallback((courseId) => {
    if (!VALID_COURSE_IDS.has(courseId)) return 'invalid';

    let outcome = 'added';
    setSlots((prev) => {
      if (prev.includes(courseId)) {
        outcome = 'duplicate';
        return prev;
      }
      const emptyIndex = prev.findIndex((id) => id === null);
      if (emptyIndex === -1) {
        outcome = 'full';
        return prev;
      }
      const next = [...prev];
      next[emptyIndex] = courseId;
      outcome = 'added';
      return next;
    });

    const course = getValidCourseById(SAMPLE_COURSES, courseId);
    const label = course ? course.title : 'Course';

    if (outcome === 'added') {
      setStatusMessage(`${label} added to comparison.`);
    } else if (outcome === 'duplicate') {
      setStatusMessage(`${label} is already in comparison.`);
    } else if (outcome === 'full') {
      setStatusMessage(
        `Comparison selection is full (${MAX_COMPARE_COURSES} courses max). Remove a course to add another.`
      );
    }

    return outcome;
  }, []);

  const removeCourse = useCallback((courseId) => {
    setSlots((prev) => prev.map((id) => (id === courseId ? null : id)));
    const course = getValidCourseById(SAMPLE_COURSES, courseId);
    setStatusMessage(`${course ? course.title : 'Course'} removed from comparison.`);
  }, []);

  const toggleCourse = useCallback(
    (courseId) => {
      if (slots.includes(courseId)) {
        removeCourse(courseId);
        return 'removed';
      }
      return addCourse(courseId);
    },
    [slots, addCourse, removeCourse]
  );

  const clearComparison = useCallback(() => {
    setSlots([null, null]);
    setStatusMessage('Comparison selection cleared.');
  }, []);

  const loadSampleComparison = useCallback(() => {
    const sampleIds = resolveSampleCompareIds(VALID_COURSE_IDS);
    if (!sampleIds) return 'invalid';
    setSlots(sampleIds);
    const courseA = getValidCourseById(SAMPLE_COURSES, sampleIds[0]);
    const courseB = getValidCourseById(SAMPLE_COURSES, sampleIds[1]);
    setStatusMessage(
      `Sample comparison loaded: ${courseA?.title ?? sampleIds[0]} and ${courseB?.title ?? sampleIds[1]}.`
    );
    return 'loaded';
  }, []);

  const value = useMemo(
    () => ({
      slots,
      slotCourses,
      selectedIds,
      selectedCourses,
      maxSelection: MAX_COMPARE_COURSES,
      isFull: selectedIds.length >= MAX_COMPARE_COURSES,
      isSelected: (id) => slots.includes(id),
      setSlot,
      clearSlot,
      swapSlots,
      addCourse,
      removeCourse,
      toggleCourse,
      clearComparison,
      loadSampleComparison,
      statusMessage,
    }),
    [
      slots,
      slotCourses,
      selectedIds,
      selectedCourses,
      setSlot,
      clearSlot,
      swapSlots,
      addCourse,
      removeCourse,
      toggleCourse,
      clearComparison,
      loadSampleComparison,
      statusMessage,
    ]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return ctx;
}

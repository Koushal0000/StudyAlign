import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { SAMPLE_COURSES } from '../data/courses';
import { addCompareId, MAX_COMPARE_COURSES, removeCompareId } from '../utils/compare';

const CompareContext = createContext(null);

/**
 * Shared client-side comparison selection state (max 2 unique courses).
 * Preserved across route navigation without storing any student profile data.
 */
export function CompareProvider({ children }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [statusMessage, setStatusMessage] = useState('');

  const addCourse = useCallback((courseId) => {
    let outcome = 'added';
    setSelectedIds((prev) => {
      const result = addCompareId(prev, courseId);
      outcome = result.status;
      return result.ids;
    });

    const course = SAMPLE_COURSES.find((c) => c.id === courseId);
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
    setSelectedIds((prev) => removeCompareId(prev, courseId));
    const course = SAMPLE_COURSES.find((c) => c.id === courseId);
    setStatusMessage(`${course ? course.title : 'Course'} removed from comparison.`);
  }, []);

  const toggleCourse = useCallback(
    (courseId) => {
      if (selectedIds.includes(courseId)) {
        removeCourse(courseId);
        return 'removed';
      }
      return addCourse(courseId);
    },
    [selectedIds, addCourse, removeCourse]
  );

  const clearComparison = useCallback(() => {
    setSelectedIds([]);
    setStatusMessage('Comparison selection cleared.');
  }, []);

  const selectedCourses = useMemo(
    () =>
      selectedIds
        .map((id) => SAMPLE_COURSES.find((course) => course.id === id))
        .filter(Boolean),
    [selectedIds]
  );

  const value = useMemo(
    () => ({
      selectedIds,
      selectedCourses,
      maxSelection: MAX_COMPARE_COURSES,
      isFull: selectedIds.length >= MAX_COMPARE_COURSES,
      isSelected: (id) => selectedIds.includes(id),
      addCourse,
      removeCourse,
      toggleCourse,
      clearComparison,
      statusMessage,
    }),
    [selectedIds, selectedCourses, addCourse, removeCourse, toggleCourse, clearComparison, statusMessage]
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

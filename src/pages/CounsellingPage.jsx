import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { SAMPLE_COURSES } from '../data/courses';
import { getValidCourseById } from '../utils/compare';
import {
  buildSampleEnquiry,
  createInitialEnquiry,
  validateCounsellingForm,
} from '../utils/counselling';
import { CounsellingHero } from '../components/counselling/CounsellingHero';
import { SelectedCoursePreview } from '../components/counselling/SelectedCoursePreview';
import { CounsellingForm } from '../components/counselling/CounsellingForm';
import { CounsellingConfirmation } from '../components/counselling/CounsellingConfirmation';

export function CounsellingPage() {
  const [searchParams] = useSearchParams();
  const courseParam = searchParams.get('course');

  const urlCourse = useMemo(
    () => (courseParam ? getValidCourseById(SAMPLE_COURSES, courseParam) : null),
    [courseParam]
  );
  const hasInvalidCourseParam = Boolean(courseParam && !urlCourse);

  const [form, setForm] = useState(() => createInitialEnquiry(urlCourse));
  const [errors, setErrors] = useState({});
  const [submission, setSubmission] = useState(null);

  // Sync valid URL handoff when navigating between courses via query param
  useEffect(() => {
    if (urlCourse) {
      setForm(createInitialEnquiry(urlCourse));
      setErrors({});
      setSubmission(null);
    }
  }, [urlCourse]);

  const selectedCourse = useMemo(
    () => getValidCourseById(SAMPLE_COURSES, form.courseId),
    [form.courseId]
  );

  const handleFieldChange = (field, value) => {
    setForm((prev) => {
      if (field === 'courseId') {
        const nextCourse = getValidCourseById(SAMPLE_COURSES, value);
        return {
          ...prev,
          courseId: value,
          intake: nextCourse?.intake ?? '',
        };
      }
      return { ...prev, [field]: value };
    });

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleLoadSample = () => {
    setForm(buildSampleEnquiry(SAMPLE_COURSES, selectedCourse));
    setErrors({});
  };

  const handleReset = () => {
    setForm(createInitialEnquiry(null));
    setErrors({});
  };

  const handleSubmit = () => {
    const result = validateCounsellingForm(form, SAMPLE_COURSES);
    setErrors(result.errors);
    if (!result.isValid) {
      return result;
    }

    // Simulated in-memory confirmation only — no network request, no storage
    setSubmission({
      course: result.validatedCourse,
      intake: form.intake.trim(),
      topic: form.topic.trim(),
      background: form.background,
      questions: form.questions,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return result;
  };

  const handleCreateAnother = () => {
    setSubmission(null);
    setForm(createInitialEnquiry(null));
    setErrors({});
  };

  return (
    <div className="bg-lavender/55 min-h-[calc(100vh-72px)] border-b border-rule-lavender">
      <CounsellingHero />

      <section className="container-editorial py-10 sm:py-12 lg:py-14">
        {/* Safe notice when URL contains an unrecognised course parameter (never echoes raw ID) */}
        {hasInvalidCourseParam && !submission && (
          <div
            role="status"
            className="mb-6 flex items-start gap-2.5 rounded-[2px] border border-gold-muted/45 bg-sand px-4 py-3 text-[0.84rem] text-aubergine"
          >
            <AlertCircle className="h-4 w-4 text-gold-muted shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              The linked course reference was not recognised in the sample catalogue. Please
              choose a valid course below to prepare your mock enquiry.
            </span>
          </div>
        )}

        {submission ? (
          <div className="max-w-3xl mx-auto">
            <CounsellingConfirmation
              submission={submission}
              onCreateAnother={handleCreateAnother}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 xl:col-span-8">
              <CounsellingForm
                form={form}
                errors={errors}
                selectedCourse={selectedCourse}
                onFieldChange={handleFieldChange}
                onLoadSample={handleLoadSample}
                onReset={handleReset}
                onSubmit={handleSubmit}
              />
            </div>

            <div className="lg:col-span-5 xl:col-span-4">
              <SelectedCoursePreview course={selectedCourse} />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

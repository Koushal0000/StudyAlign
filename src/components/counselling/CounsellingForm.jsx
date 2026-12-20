import { useRef } from 'react';
import { AlertCircle, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { ACADEMIC_BACKGROUNDS, SAMPLE_COURSES } from '../../data/courses';
import {
  getIntakeOptionsForCourse,
  GUIDANCE_TOPICS,
  MAX_QUESTION_LENGTH,
} from '../../utils/counselling';
import { Button } from '../ui/Button';

const CONTROL_BASE =
  'mt-1.5 block w-full h-11 rounded-[2px] border bg-white px-3.5 text-[0.89rem] text-charcoal placeholder:text-ink-muted/75 transition-colors hover:border-indigo/50 focus:border-indigo';

export function CounsellingForm({
  form,
  errors,
  selectedCourse,
  onFieldChange,
  onLoadSample,
  onReset,
  onSubmit,
}) {
  const fieldRefs = {
    courseId: useRef(null),
    intake: useRef(null),
    topic: useRef(null),
    questions: useRef(null),
  };

  const intakeOptions = getIntakeOptionsForCourse(selectedCourse);
  const questionLength = (form.questions ?? '').length;

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const result = onSubmit();
    if (!result.isValid && result.firstErrorField) {
      const targetRef = fieldRefs[result.firstErrorField];
      targetRef?.current?.focus();
    }
  };

  return (
    <div className="rounded-[2px] border border-rule-lavender bg-ivory p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between pb-5 border-b border-rule">
        <div>
          <span className="eyebrow-label text-indigo">Mock Enquiry Form</span>
          <h2 className="mt-1 font-display text-[1.36rem] font-semibold tracking-[-0.02em] text-aubergine">
            Prepare your discussion notes
          </h2>
          <p className="mt-1 text-[0.84rem] text-ink-muted">
            Enter fictional information only. No personal details are requested or transmitted.
          </p>
        </div>

        <button
          type="button"
          onClick={onLoadSample}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border border-aubergine/24 bg-white px-3 py-2 text-[0.78rem] font-semibold text-aubergine hover:border-indigo hover:text-indigo transition-colors cursor-pointer w-fit"
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo shrink-0" aria-hidden="true" />
          <span>Load sample enquiry</span>
        </button>
      </div>

      {/* Explicit privacy notice */}
      <div className="mt-5 flex items-start gap-2.5 rounded-[2px] border border-rule-lavender bg-lavender/65 px-4 py-3 text-[0.8rem] leading-[1.55] text-aubergine">
        <ShieldCheck className="h-4 w-4 text-indigo shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Privacy &amp; demo notice:</strong> Please do not
          enter real names, email addresses, phone numbers, addresses, identity documents, or
          financial details. Submissions are simulated strictly in memory.
        </span>
      </div>

      <form onSubmit={handleFormSubmit} noValidate className="mt-6 space-y-5">
        {/* Selected course */}
        <div>
          <label
            htmlFor="counselling-course"
            className="block text-[0.83rem] font-semibold text-aubergine"
          >
            Selected course <span className="text-indigo">*</span>
          </label>
          <select
            ref={fieldRefs.courseId}
            id="counselling-course"
            value={form.courseId}
            onChange={(e) => onFieldChange('courseId', e.target.value)}
            aria-invalid={Boolean(errors.courseId)}
            aria-describedby={errors.courseId ? 'err-counselling-course' : undefined}
            className={`${CONTROL_BASE} ${
              errors.courseId ? 'border-[#9B2C2C]' : 'border-aubergine/20'
            }`}
          >
            <option value="">Select a fictional course...</option>
            {SAMPLE_COURSES.map((course) => (
              <option key={course.id} value={course.id}>
                {course.code} — {course.title} ({course.country})
              </option>
            ))}
          </select>
          {errors.courseId && (
            <p
              id="err-counselling-course"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.courseId}</span>
            </p>
          )}
        </div>

        {/* Intake + Topic row */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="counselling-intake"
              className="block text-[0.83rem] font-semibold text-aubergine"
            >
              Preferred intake <span className="text-indigo">*</span>
            </label>
            <select
              ref={fieldRefs.intake}
              id="counselling-intake"
              value={form.intake}
              onChange={(e) => onFieldChange('intake', e.target.value)}
              aria-invalid={Boolean(errors.intake)}
              aria-describedby={errors.intake ? 'err-counselling-intake' : undefined}
              className={`${CONTROL_BASE} ${
                errors.intake ? 'border-[#9B2C2C]' : 'border-aubergine/20'
              }`}
            >
              <option value="">Select preferred intake</option>
              {intakeOptions.map((term) => (
                <option key={term} value={term}>
                  {term}
                  {selectedCourse?.intake === term ? ' (course next intake)' : ''}
                </option>
              ))}
            </select>
            {errors.intake && (
              <p
                id="err-counselling-intake"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.intake}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="counselling-topic"
              className="block text-[0.83rem] font-semibold text-aubergine"
            >
              Main guidance topic <span className="text-indigo">*</span>
            </label>
            <select
              ref={fieldRefs.topic}
              id="counselling-topic"
              value={form.topic}
              onChange={(e) => onFieldChange('topic', e.target.value)}
              aria-invalid={Boolean(errors.topic)}
              aria-describedby={errors.topic ? 'err-counselling-topic' : undefined}
              className={`${CONTROL_BASE} ${
                errors.topic ? 'border-[#9B2C2C]' : 'border-aubergine/20'
              }`}
            >
              <option value="">Select guidance topic</option>
              {GUIDANCE_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
            {errors.topic && (
              <p
                id="err-counselling-topic"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.topic}</span>
              </p>
            )}
          </div>
        </div>

        {/* Optional academic background */}
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="counselling-background"
              className="block text-[0.83rem] font-semibold text-aubergine"
            >
              Academic background
            </label>
            <span className="text-[0.74rem] text-ink-muted">Optional</span>
          </div>
          <select
            id="counselling-background"
            value={form.background}
            onChange={(e) => onFieldChange('background', e.target.value)}
            className={`${CONTROL_BASE} border-aubergine/20`}
          >
            <option value="">Prefer not to specify</option>
            {ACADEMIC_BACKGROUNDS.map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </select>
        </div>

        {/* Optional sample questions */}
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="counselling-questions"
              className="block text-[0.83rem] font-semibold text-aubergine"
            >
              Sample questions or discussion topic
            </label>
            <span
              className={`text-[0.74rem] tabular-nums ${
                questionLength > MAX_QUESTION_LENGTH ? 'font-semibold text-[#8B2626]' : 'text-ink-muted'
              }`}
            >
              {questionLength} / {MAX_QUESTION_LENGTH}
            </span>
          </div>
          <textarea
            ref={fieldRefs.questions}
            id="counselling-questions"
            rows={4}
            placeholder="Add fictional questions you would like to prepare (no personal info)..."
            value={form.questions}
            onChange={(e) => onFieldChange('questions', e.target.value)}
            aria-invalid={Boolean(errors.questions)}
            aria-describedby={
              errors.questions
                ? 'err-counselling-questions questions-help'
                : 'questions-help'
            }
            className={`mt-1.5 block w-full rounded-[2px] border bg-white px-3.5 py-3 text-[0.89rem] leading-[1.6] text-charcoal placeholder:text-ink-muted/75 transition-colors hover:border-indigo/50 focus:border-indigo resize-y ${
              errors.questions ? 'border-[#9B2C2C]' : 'border-aubergine/20'
            }`}
          />
          <p id="questions-help" className="mt-1 text-[0.74rem] text-ink-muted">
            Optional note up to {MAX_QUESTION_LENGTH} characters. Kept strictly in memory.
          </p>
          {errors.questions && (
            <p
              id="err-counselling-questions"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.questions}</span>
            </p>
          )}
        </div>

        {/* Form actions */}
        <div className="pt-3 flex flex-col sm:flex-row gap-3">
          <Button type="submit" variant="primary" size="lg" className="sm:flex-1">
            Submit Mock Enquiry
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={onReset}
            className="sm:w-auto"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset</span>
          </Button>
        </div>
      </form>
    </div>
  );
}

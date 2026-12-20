import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { Button } from '../ui/Button';

export function CounsellingConfirmation({ submission, onCreateAnother }) {
  const { course, intake, topic, background, questions } = submission;

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-[2px] border border-indigo/30 bg-ivory p-6 sm:p-8 lg:p-10"
    >
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-[2px] bg-indigo text-ivory mb-5">
        <CheckCircle2 className="h-6 w-6 text-gold" aria-hidden="true" />
      </div>

      <span className="block eyebrow-label text-indigo">Mock Submission Complete</span>
      <h2 className="mt-1.5 font-display text-[clamp(1.65rem,3vw,2.15rem)] leading-[1.16] font-bold tracking-[-0.025em] text-aubergine">
        Your mock enquiry is ready.
      </h2>

      <p className="mt-3 text-[0.95rem] leading-[1.68] text-charcoal/88 max-w-[58ch]">
        This demonstration is complete. No information was transmitted or stored, and no real
        counselling appointment has been scheduled.
      </p>

      {/* Concise summary */}
      <dl className="mt-7 rounded-[2px] border border-rule-lavender bg-lavender/45 divide-y divide-aubergine/12 text-[0.88rem]">
        <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-4 px-5 py-3.5">
          <dt className="font-semibold text-aubergine">Selected course</dt>
          <dd className="text-charcoal">
            <span className="font-semibold">{course.code} — {course.title}</span>
            <span className="block text-[0.8rem] text-ink-muted">
              {course.institution} &middot; {course.country}
            </span>
          </dd>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-4 px-5 py-3.5">
          <dt className="font-semibold text-aubergine">Preferred intake</dt>
          <dd className="text-charcoal tabular-nums">{intake}</dd>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-4 px-5 py-3.5">
          <dt className="font-semibold text-aubergine">Guidance topic</dt>
          <dd className="text-charcoal">{topic}</dd>
        </div>

        {background && (
          <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-4 px-5 py-3.5">
            <dt className="font-semibold text-aubergine">Academic background</dt>
            <dd className="text-charcoal">{background}</dd>
          </div>
        )}

        {questions.trim() && (
          <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-4 px-5 py-3.5">
            <dt className="font-semibold text-aubergine">Sample questions</dt>
            <dd className="text-charcoal whitespace-pre-wrap">{questions.trim()}</dd>
          </div>
        )}
      </dl>

      <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
        <Button type="button" variant="primary" size="md" onClick={onCreateAnother}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Create another mock enquiry</span>
        </Button>
        <Button to="/courses" variant="outline" size="md">
          <span>Explore Courses</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button to="/compare" variant="outline" size="md">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Compare</span>
        </Button>
      </div>
    </div>
  );
}

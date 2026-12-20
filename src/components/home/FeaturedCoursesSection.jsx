import { ArrowUpRight, BarChart3, Building2, Info, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FEATURED_COURSES } from '../../data/courses';
import {
  formatDurationMonths,
  formatTuitionBasis,
  formatUSD,
  getEstimatedTotalTuition,
} from '../../utils/format';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const SUBJECT_ICONS = {
  data: BarChart3,
  architecture: Building2,
  energy: Zap,
};

export function FeaturedCoursesSection() {
  return (
    <section
      aria-labelledby="featured-courses-heading"
      className="bg-lavender-rich border-b border-rule-lavender py-20 lg:py-28"
    >
      <div className="container-editorial">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-12">
          <Reveal>
            <SectionHeading
              id="featured-courses-heading"
              eyebrow="Featured Courses"
              title="A glimpse inside the catalogue."
              description="Preview three fictional international programs structured so duration, intake, and tuition basis are immediately clear."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-[2px] border border-aubergine/20 bg-ivory px-3.5 py-2 text-[0.76rem] font-medium text-aubergine">
              <Info className="h-3.5 w-3.5 text-indigo shrink-0" aria-hidden="true" />
              <span>Illustrative sample data · Fictional institutions</span>
            </div>
          </Reveal>
        </div>

        {/* Prospectus-style Deep Aubergine cards on Rich Lavender */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {FEATURED_COURSES.map((course, index) => {
            const SubjectIcon = SUBJECT_ICONS[course.iconKey] ?? BarChart3;
            const totalInfo = getEstimatedTotalTuition(course);
            const isFullCourse = course.tuitionBasis === 'full course';

            return (
              <Reveal key={course.id} delay={index * 0.08} className="flex flex-col">
                <article
                  data-surface="dark"
                  className="group on-dark flex flex-col h-full rounded-[2px] border border-plum/30 bg-aubergine text-ivory p-6 sm:p-7 transition-all duration-300 hover:bg-[#3c2f57] hover:border-gold/45 hover:-translate-y-[2px]"
                >
                  {/* Top reference line with subject icon */}
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-ivory/15">
                    <span className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold tabular-nums">
                      <SubjectIcon
                        className="h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <span>
                        {course.code} &middot; {course.level}
                      </span>
                    </span>
                    <span className="text-[0.72rem] font-medium text-lavender shrink-0">
                      {course.country}
                    </span>
                  </div>

                  {/* Title & institution */}
                  <div className="pt-6 pb-5">
                    <h3 className="font-display text-[1.2rem] leading-[1.3] font-semibold tracking-[-0.015em] text-ivory group-hover:text-gold transition-colors duration-200">
                      {course.title}
                    </h3>
                    <p className="mt-2.5 text-[0.88rem] font-medium text-ivory/92">
                      {course.institution}
                    </p>
                    <p className="mt-0.5 text-[0.82rem] text-lavender/90">
                      {course.city}, {course.country}
                    </p>
                  </div>

                  {/* Lighter aubergine tuition panel with Champagne Gold figures */}
                  <div className="mt-auto mb-5 rounded-[2px] border border-ivory/15 bg-aubergine-soft px-4 py-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-lavender">
                        Tuition (USD)
                      </span>
                      <span
                        className={`inline-flex items-center rounded-[2px] px-2 py-0.5 text-[0.64rem] font-semibold uppercase tracking-[0.08em] ${
                          isFullCourse
                            ? 'bg-gold text-plum'
                            : 'bg-plum text-gold border border-gold/45'
                        }`}
                      >
                        {formatTuitionBasis(course.tuitionBasis)}
                      </span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-2 flex-wrap">
                      <p className="font-display text-[1.48rem] leading-none font-bold tracking-[-0.025em] text-gold tabular-nums">
                        {formatUSD(course.tuitionUSD)}
                        {!isFullCourse && (
                          <span className="ml-1 font-sans text-[0.78rem] font-medium text-lavender">
                            / yr
                          </span>
                        )}
                      </p>

                      {totalInfo && totalInfo.isEstimate && (
                        <span className="text-[0.76rem] font-medium text-ivory/85 tabular-nums">
                          Est. total: {formatUSD(totalInfo.amount)}
                        </span>
                      )}
                      {totalInfo && !totalInfo.isEstimate && (
                        <span className="text-[0.76rem] font-medium text-ivory/85">
                          Total quoted fee
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Standardized course attributes */}
                  <dl className="border-t border-ivory/15 divide-y divide-ivory/12 text-[0.86rem]">
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-lavender/88">Duration</dt>
                      <dd className="font-medium text-ivory tabular-nums">
                        {formatDurationMonths(course.durationMonths)}
                      </dd>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-lavender/88">Next Intake</dt>
                      <dd className="font-medium text-ivory tabular-nums">{course.intake}</dd>
                    </div>
                  </dl>

                  {/* Explore action */}
                  <div className="pt-5">
                    <Link
                      to={`/courses?course=${course.id}`}
                      className="inline-flex items-center justify-between w-full pt-4 border-t border-ivory/18 text-[0.86rem] font-semibold text-gold hover:text-ivory transition-colors"
                      aria-label={`Explore ${course.title} at ${course.institution}`}
                    >
                      <span>Explore course</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <p className="text-[0.8rem] leading-[1.6] text-charcoal/80 max-w-[70ch]">
              All institutions, fees, and intakes shown above are fictional sample data.
              Estimated total tuition multiplies the annual sample fee by program duration in
              years and excludes fee adjustments, scholarships, and living costs.
            </p>
            <Link
              to="/compare?sample=true"
              className="text-[0.84rem] font-semibold text-indigo hover:text-aubergine transition-colors editorial-underline shrink-0 w-fit"
            >
              Try Sample Comparison
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

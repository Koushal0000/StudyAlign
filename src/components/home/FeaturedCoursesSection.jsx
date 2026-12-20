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
      className="bg-sage border-b border-rule-sage py-20 lg:py-28"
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
            <div className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-[2px] border border-forest/15 bg-white px-3.5 py-2 text-[0.76rem] font-medium text-forest">
              <Info className="h-3.5 w-3.5 text-emerald shrink-0" aria-hidden="true" />
              <span>Illustrative sample data · Fictional institutions</span>
            </div>
          </Reveal>
        </div>

        {/* Prospectus-style hairline grid on Soft Sage */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border-y border-forest/15 lg:border-x bg-white divide-y lg:divide-y-0 lg:divide-x divide-forest/15">
          {FEATURED_COURSES.map((course, index) => {
            const SubjectIcon = SUBJECT_ICONS[course.iconKey] ?? BarChart3;
            const totalInfo = getEstimatedTotalTuition(course);
            const isFullCourse = course.tuitionBasis === 'full course';

            return (
              <Reveal key={course.id} delay={index * 0.08} className="flex flex-col">
                <article className="group flex flex-col h-full p-6 sm:p-8 transition-colors duration-300 hover:bg-ivory">
                  {/* Top reference line with subject icon */}
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-rule">
                    <span className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-emerald tabular-nums">
                      <SubjectIcon
                        className="h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>
                        {course.code} &middot; {course.level}
                      </span>
                    </span>
                    <span className="text-[0.72rem] font-medium text-ink-muted shrink-0">
                      {course.country}
                    </span>
                  </div>

                  {/* Title & institution */}
                  <div className="pt-6 pb-5">
                    <h3 className="font-display text-[1.42rem] leading-[1.24] font-normal text-forest group-hover:text-emerald transition-colors duration-200">
                      {course.title}
                    </h3>
                    <p className="mt-2.5 text-[0.88rem] font-medium text-charcoal/90">
                      {course.institution}
                    </p>
                    <p className="mt-0.5 text-[0.82rem] text-ink-muted">
                      {course.city}, {course.country}
                    </p>
                  </div>

                  {/* Prominent tuition hierarchy panel */}
                  <div className="mt-auto mb-5 rounded-[2px] border border-forest/12 bg-ivory px-4 py-3.5 transition-colors duration-300 group-hover:bg-sage/60">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Tuition (USD)
                      </span>
                      <span
                        className={`inline-flex items-center rounded-[2px] px-2 py-0.5 text-[0.66rem] font-semibold uppercase tracking-[0.08em] ${
                          isFullCourse
                            ? 'bg-forest text-ivory'
                            : 'bg-sand text-forest border border-gold-muted/35'
                        }`}
                      >
                        {formatTuitionBasis(course.tuitionBasis)}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-baseline justify-between gap-2 flex-wrap">
                      <p className="font-display text-[1.68rem] leading-none font-medium text-forest tabular-nums">
                        {formatUSD(course.tuitionUSD)}
                        {!isFullCourse && (
                          <span className="ml-1 font-sans text-[0.78rem] font-medium text-ink-muted">
                            / yr
                          </span>
                        )}
                      </p>

                      {totalInfo && totalInfo.isEstimate && (
                        <span className="text-[0.76rem] font-medium text-ink-muted tabular-nums">
                          Est. total: {formatUSD(totalInfo.amount)}
                        </span>
                      )}
                      {totalInfo && !totalInfo.isEstimate && (
                        <span className="text-[0.76rem] font-medium text-emerald">
                          Total quoted fee
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Standardized course attributes */}
                  <dl className="border-t border-rule divide-y divide-rule/75 text-[0.86rem]">
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-ink-muted">Duration</dt>
                      <dd className="font-medium text-forest tabular-nums">
                        {formatDurationMonths(course.durationMonths)}
                      </dd>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-ink-muted">Next Intake</dt>
                      <dd className="font-medium text-forest tabular-nums">{course.intake}</dd>
                    </div>
                  </dl>

                  {/* Explore action */}
                  <div className="pt-5">
                    <Link
                      to={`/courses?course=${course.id}`}
                      className="inline-flex items-center justify-between w-full pt-4 border-t border-forest/15 text-[0.86rem] font-semibold text-forest group-hover:text-emerald transition-colors"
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
            <p className="text-[0.8rem] leading-[1.6] text-ink-muted max-w-[70ch]">
              All institutions, fees, and intakes shown above are fictional sample data.
              Estimated total tuition multiplies the annual sample fee by program duration in
              years and excludes fee adjustments, scholarships, and living costs.
            </p>
            <Link
              to="/compare"
              className="text-[0.84rem] font-semibold text-emerald hover:text-forest transition-colors editorial-underline shrink-0 w-fit"
            >
              Preview comparison view
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

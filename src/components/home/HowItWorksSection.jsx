import { ArrowRight, Columns2, Compass, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { JOURNEY_STEPS } from '../../data/landing';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const STEP_ICONS = {
  profile: SlidersHorizontal,
  discover: Compass,
  compare: Columns2,
};

export function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      data-surface="dark"
      className="bg-forest text-ivory on-dark border-b border-rule-dark py-20 lg:py-28"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-14 lg:pb-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                id="how-it-works-heading"
                eyebrow="How StudyAlign Works"
                title="Three calm steps from curiosity to clarity."
                theme="dark"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <Reveal delay={0.08}>
              <p className="text-[0.96rem] leading-[1.7] text-ivory/78 max-w-[42ch] lg:ml-auto">
                Start with your academic plan, narrow by genuine fit, and review real tuition
                trade-offs at your own pace.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Connected open three-step ledger on Deep Forest */}
        <ol
          aria-label="StudyAlign student journey"
          className="relative grid grid-cols-1 lg:grid-cols-3 gap-y-12 lg:gap-x-10"
        >
          {/* Subtle desktop horizon connector rail linking step numerals */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute top-[21px] left-0 right-0 h-px bg-ivory/15"
          />

          {JOURNEY_STEPS.map((step, index) => {
            const StepIcon = STEP_ICONS[step.iconKey] ?? Compass;
            const isMiddle = index === 1;

            return (
              <li key={step.number} className="group relative flex flex-col">
                <Reveal delay={index * 0.08} className="flex flex-col h-full">
                  {/* Numeral marker + subtle line icon row seated on the horizon line */}
                  <div className="relative z-10 flex items-center justify-between pb-7 lg:pb-9">
                    <div className="inline-flex items-center gap-3.5 bg-forest pr-4">
                      <span
                        className={`inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border font-display text-[1rem] tabular-nums transition-colors duration-300 ${
                          isMiddle
                            ? 'border-gold bg-gold text-forest'
                            : 'border-gold/55 bg-forest-soft text-gold group-hover:border-gold'
                        }`}
                      >
                        {step.number}
                      </span>
                      <StepIcon
                        className="h-4 w-4 text-gold/85"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    {index < JOURNEY_STEPS.length - 1 && (
                      <ArrowRight
                        className="hidden lg:block h-4 w-4 text-gold/75 bg-forest pl-1.5 box-content"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Step content */}
                  <div
                    className={`flex flex-col flex-1 border-l pl-5 lg:border-l-0 lg:pl-0 transition-colors duration-300 ${
                      isMiddle ? 'border-gold/60' : 'border-ivory/20'
                    }`}
                  >
                    <h3 className="font-display text-[1.45rem] sm:text-[1.58rem] leading-[1.22] font-normal text-ivory max-w-[19ch]">
                      {step.title}
                    </h3>

                    <p className="mt-3.5 text-[0.94rem] leading-[1.7] text-ivory/78 max-w-[36ch]">
                      {step.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <span className="inline-block border-t border-ivory/16 pt-3 text-[0.72rem] font-medium tracking-[0.09em] uppercase text-gold/90">
                        {step.detail}
                      </span>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal delay={0.18}>
          <div className="mt-14 pt-8 border-t border-ivory/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-[0.88rem] text-ivory/74">
              Explore how the guided profile evaluation workspace is structured.
            </p>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-gold hover:text-ivory transition-colors editorial-underline w-fit"
            >
              <span>Preview Explore Courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

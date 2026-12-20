import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../../data/destinations';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function DestinationsSection() {
  return (
    <section
      aria-labelledby="destinations-heading"
      className="bg-white border-b border-rule/80 py-20 lg:py-28"
    >
      <div className="container-editorial">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between pb-12 lg:pb-14">
          <Reveal>
            <SectionHeading
              id="destinations-heading"
              eyebrow="Study Destinations"
              title="Four academic traditions, thoughtfully framed."
              description="Explore how degree lengths, curriculum flexibility, and campus rhythms differ across key international destinations."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-forest hover:text-emerald transition-colors editorial-underline shrink-0 w-fit"
            >
              <span>Open Destination Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {/* Editorial 4-column destination gallery with gentle staggered vertical rhythm on desktop */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {DESTINATIONS.map((destination, index) => (
            <Reveal
              key={destination.id}
              delay={index * 0.07}
              className={index % 2 === 1 ? 'lg:mt-9' : ''}
            >
              <Link
                to={`/destinations#${destination.id}`}
                className="group block focus-visible:outline-offset-4"
              >
                <article className="flex flex-col">
                    <div className="relative overflow-hidden rounded-[2px] bg-ivory-warm border border-rule transition-colors duration-300 group-hover:border-forest/35 aspect-[3/4]">
                      <img
                        src={destination.image}
                        alt={destination.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                      />
                    </div>

                    <div className="pt-5 flex flex-col">
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-rule/80">
                        <span className="text-[0.69rem] font-semibold uppercase tracking-[0.16em] text-emerald shrink-0">
                          {destination.shortLabel}
                        </span>
                        <span className="text-[0.71rem] text-ink-muted text-right">
                          {destination.typicalFormat}
                        </span>
                      </div>

                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-[1.45rem] leading-[1.2] font-normal text-forest group-hover:text-emerald transition-colors duration-200">
                        {destination.name}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 text-ink-muted shrink-0 transition-all duration-200 group-hover:text-emerald group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-2 text-[0.88rem] leading-[1.64] text-ink-muted">
                      {destination.description}
                    </p>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <p className="mt-10 pt-5 border-t border-rule/75 text-[0.78rem] text-ink-muted">
            Degree durations shown are indicative formats and vary by institution, study track,
            and prior qualification.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

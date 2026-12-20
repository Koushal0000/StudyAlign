import { ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '../ui/Button';

const SURFACE_CLASSES = [
  'bg-ivory border-b border-rule/80',
  'bg-lavender border-b border-rule-lavender',
  'bg-sand border-b border-rule-sand',
  'bg-ivory border-b border-rule/80',
];

export function DestinationSection({ destination, stats, index }) {
  const imageOnLeft = index % 2 === 0;
  const surfaceClass = SURFACE_CLASSES[index % SURFACE_CLASSES.length];

  const courseCountLabel =
    stats.total === 1
      ? '1 fictional course in catalogue'
      : `${stats.total} fictional courses in catalogue`;

  return (
    <section
      id={destination.id}
      aria-labelledby={`heading-${destination.id}`}
      className={`scroll-mt-[72px] py-14 sm:py-16 lg:py-20 ${surfaceClass}`}
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
          {/* Campus photography */}
          <div
            className={`lg:col-span-5 ${imageOnLeft ? 'lg:order-1' : 'lg:order-2'}`}
          >
            <figure className="m-0">
              <div className="overflow-hidden rounded-[2px] border border-aubergine/15 bg-ivory-warm aspect-[4/3] lg:aspect-[4/4.6]">
                <img
                  src={destination.image}
                  alt={destination.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-3 text-[0.75rem] text-ink-muted">
                <span>Indicative format: {destination.typicalFormat}</span>
                <span className="font-semibold text-indigo shrink-0">
                  {destination.shortLabel}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Academic overview & course exploration */}
          <div
            className={`lg:col-span-7 ${imageOnLeft ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="inline-block h-px w-6 bg-indigo" aria-hidden="true" />
              <span className="eyebrow-label text-indigo">
                {destination.shortLabel} &middot; Destination Overview
              </span>
            </div>

            <h2
              id={`heading-${destination.id}`}
              className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-bold tracking-[-0.028em] text-aubergine"
            >
              {destination.name}
            </h2>

            <p className="mt-3 text-[0.98rem] leading-[1.68] text-charcoal/88 max-w-[60ch]">
              {destination.intro}
            </p>

            {/* Indicative academic structures */}
            <dl className="mt-6 border-y border-aubergine/15 divide-y divide-aubergine/12 text-[0.88rem]">
              <div className="grid grid-cols-1 sm:grid-cols-[165px_1fr] gap-1 sm:gap-4 py-3.5">
                <dt className="font-semibold text-aubergine">
                  Undergraduate
                  <span className="block text-[0.7rem] font-normal text-ink-muted">
                    Indicative structure
                  </span>
                </dt>
                <dd className="text-charcoal/85 leading-[1.58]">
                  {destination.undergraduate}
                </dd>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[165px_1fr] gap-1 sm:gap-4 py-3.5">
                <dt className="font-semibold text-aubergine">
                  Postgraduate
                  <span className="block text-[0.7rem] font-normal text-ink-muted">
                    Indicative structure
                  </span>
                </dt>
                <dd className="text-charcoal/85 leading-[1.58]">
                  {destination.postgraduate}
                </dd>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[165px_1fr] gap-1 sm:gap-4 py-3.5">
                <dt className="font-semibold text-aubergine">Study environment</dt>
                <dd className="text-charcoal/85 leading-[1.58]">
                  {destination.academicEnvironment}
                </dd>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[165px_1fr] gap-1 sm:gap-4 py-3.5">
                <dt className="font-semibold text-aubergine">Typical intakes</dt>
                <dd className="text-charcoal/85 leading-[1.58]">
                  {destination.typicalIntakes}
                </dd>
              </div>
            </dl>

            {/* Dynamic catalogue availability & CTA */}
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-[2px] border border-aubergine/14 bg-white/80 px-4 py-3.5">
              <div>
                <p className="font-display text-[0.95rem] font-semibold text-aubergine tabular-nums">
                  {courseCountLabel}
                </p>
                <p className="text-[0.78rem] text-ink-muted tabular-nums">
                  {stats.postgraduate} Postgraduate &middot; {stats.undergraduate} Undergraduate
                  {stats.subjects.length > 0 && ` · ${stats.subjects.join(', ')}`}
                </p>
              </div>

              <Button
                to={`/courses?country=${encodeURIComponent(destination.id)}`}
                variant="primary"
                size="md"
                className="shrink-0 w-full sm:w-auto"
              >
                <span>Explore {destination.shortLabel} courses</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.78rem] text-ink-muted">
              <p className="max-w-[54ch]">{destination.explorationTip}</p>
              <a
                href={destination.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-indigo hover:text-aubergine transition-colors shrink-0"
              >
                <span>{destination.source.label}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

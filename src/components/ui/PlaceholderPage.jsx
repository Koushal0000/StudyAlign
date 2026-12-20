import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Button } from './Button';
import { Reveal } from './Reveal';

/**
 * Clean, visually consistent placeholder page for routes reserved
 * for subsequent StudyAlign milestones.
 */
export function PlaceholderPage({
  eyebrow,
  title,
  description,
  routeLabel,
  plannedItems = [],
  primaryAction = { label: 'Return Home', to: '/' },
  secondaryAction = null,
}) {
  return (
    <section className="bg-ivory min-h-[calc(100vh-72px-320px)] py-16 sm:py-24 lg:py-28 border-b border-rule/80">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <Reveal immediate>
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="inline-block h-px w-7 bg-indigo" aria-hidden="true" />
                <span className="eyebrow-label text-indigo">{eyebrow}</span>
              </div>

              <h1 className="font-display text-[clamp(2.05rem,3.9vw,3rem)] leading-[1.12] font-bold tracking-[-0.03em] text-aubergine">
                {title}
              </h1>

              <p className="mt-5 text-[1rem] leading-[1.72] text-ink-muted max-w-[56ch]">
                {description}
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
                <Button to={primaryAction.to} variant="primary" size="md">
                  {primaryAction.to === '/' && (
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{primaryAction.label}</span>
                  {primaryAction.to !== '/' && (
                    <ArrowUpRight className="h-4 w-4 text-gold" aria-hidden="true" />
                  )}
                </Button>

                {secondaryAction && (
                  <Button to={secondaryAction.to} variant="outline" size="md">
                    <span>{secondaryAction.label}</span>
                  </Button>
                )}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal immediate delay={0.1}>
              <aside className="rounded-[2px] border border-rule bg-sand/75 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-aubergine/15">
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-aubergine">
                    Milestone Preview
                  </span>
                  <span className="font-mono text-[0.76rem] text-indigo bg-ivory border border-rule px-2.5 py-0.5 rounded-[2px]">
                    {routeLabel}
                  </span>
                </div>

                <p className="mt-4 text-[0.88rem] leading-[1.65] text-charcoal/85">
                  This route is wired and ready for upcoming milestones. Planned highlights:
                </p>

                <ul className="mt-5 divide-y divide-aubergine/12 border-t border-aubergine/12">
                  {plannedItems.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 py-3 text-[0.88rem] text-charcoal"
                    >
                      <span className="font-display font-semibold text-[0.82rem] text-gold-muted tabular-nums shrink-0 pt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 pt-4 border-t border-aubergine/15 text-[0.76rem] text-ink-muted">
                  Interactive logic for this module is intentionally deferred beyond the current milestone.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

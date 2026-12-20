import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      data-surface="dark"
      className="relative bg-forest text-ivory on-dark overflow-hidden py-24 lg:py-32"
    >
      {/* Subtle architectural linework motif — restrained, no glowing gradients */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] text-ivory/[0.045] hidden md:block"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="198" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="142" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="1" />
        <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="container-editorial relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                <span className="eyebrow-label text-gold">Begin Your Search</span>
              </div>

              <h2
                id="final-cta-heading"
                className="font-display text-[clamp(2.35rem,4.6vw,3.95rem)] leading-[1.08] font-normal tracking-[-0.02em] text-ivory max-w-[16ch]"
              >
                The right course starts with the{' '}
                <em className="font-display italic font-normal text-gold">
                  right questions.
                </em>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:pb-2">
            <Reveal delay={0.1}>
              <p className="text-[0.98rem] leading-[1.7] text-ivory/78 max-w-[36ch]">
                Clarify what matters in your next degree — discipline, timeline, destination,
                and real tuition basis — before narrowing your shortlist.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 w-full sm:w-auto">
                <Button
                  to="/courses?mode=evaluate"
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Find My Fit</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Button>

                <Button
                  to="/compare"
                  variant="outline-light"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Compare Courses</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

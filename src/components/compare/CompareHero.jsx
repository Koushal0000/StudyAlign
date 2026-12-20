import { Info } from 'lucide-react';

export function CompareHero() {
  return (
    <section
      aria-labelledby="compare-hero-heading"
      data-surface="dark"
      className="relative bg-aubergine text-ivory on-dark overflow-hidden border-b border-ivory/14"
    >
      {/* Subtle architectural linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 220"
        fill="none"
        className="pointer-events-none absolute right-0 top-0 h-full w-[380px] text-ivory/[0.05] hidden md:block"
      >
        <circle cx="340" cy="40" r="175" stroke="currentColor" strokeWidth="1" />
        <line x1="140" y1="40" x2="420" y2="40" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="container-editorial relative py-10 sm:py-12 lg:py-14">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-3 mb-3.5">
              <span className="inline-block h-px w-7 bg-gold" aria-hidden="true" />
              <span className="eyebrow-label text-gold">Course Comparison</span>
            </div>

            <h1
              id="compare-hero-heading"
              className="font-display text-[clamp(1.95rem,3.6vw,2.85rem)] leading-[1.1] font-bold tracking-[-0.03em] text-ivory"
            >
              Compare with <span className="text-gold">confidence.</span>
            </h1>

            <p className="mt-3 text-[0.98rem] leading-[1.65] text-ivory/82 max-w-[56ch]">
              Review course details, tuition and academic requirements side by side before
              making your next decision.
            </p>
          </div>

          <p className="inline-flex items-start sm:items-center gap-2 text-[0.76rem] leading-[1.5] text-lavender/90 lg:text-right max-w-[42ch] shrink-0">
            <Info className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              All course records, tuition figures, and entry baselines are fictional sample
              data for illustrative comparison.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

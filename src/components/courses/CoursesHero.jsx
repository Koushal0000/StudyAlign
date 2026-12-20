import { Compass, Info, LayoutGrid } from 'lucide-react';

export function CoursesHero({ mode, onModeChange }) {
  return (
    <section
      aria-labelledby="courses-hero-heading"
      data-surface="dark"
      className="relative bg-aubergine text-ivory on-dark overflow-hidden border-b border-ivory/14"
    >
      {/* Subtle architectural meridian accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 260"
        fill="none"
        className="pointer-events-none absolute right-0 top-0 h-full w-[420px] text-ivory/[0.05] hidden md:block"
      >
        <circle cx="340" cy="40" r="190" stroke="currentColor" strokeWidth="1" />
        <circle cx="340" cy="40" r="130" stroke="currentColor" strokeWidth="1" />
        <line x1="120" y1="40" x2="420" y2="40" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="container-editorial relative py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="inline-block h-px w-7 bg-gold" aria-hidden="true" />
              <span className="eyebrow-label text-gold">
                Course Discovery &amp; Profile Evaluation
              </span>
            </div>

            <h1
              id="courses-hero-heading"
              className="font-display text-[clamp(1.95rem,3.6vw,2.9rem)] leading-[1.1] font-bold tracking-[-0.03em] text-ivory"
            >
              Discover your{' '}
              <span className="text-gold">best fit.</span>
            </h1>

            <p className="mt-4 text-[0.98rem] sm:text-[1.02rem] leading-[1.68] text-ivory/82 max-w-[56ch]">
              Explore international courses that align with your academic background,
              interests and tuition budget.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-4">
            {/* Two clear discovery mode tabs */}
            <div
              role="tablist"
              aria-label="Course discovery mode"
              className="grid grid-cols-2 sm:inline-flex w-full sm:w-fit rounded-[2px] border border-ivory/22 bg-plum/70 p-1 gap-1"
            >
              <button
                type="button"
                role="tab"
                id="mode-tab-browse"
                aria-selected={mode === 'browse'}
                aria-controls="courses-workspace"
                onClick={() => onModeChange('browse')}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-[2px] px-2.5 sm:px-4 py-2.5 text-[0.78rem] sm:text-[0.84rem] font-medium transition-colors cursor-pointer min-w-0 ${
                  mode === 'browse'
                    ? 'bg-ivory text-aubergine'
                    : 'text-ivory/82 hover:text-ivory'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Browse all courses</span>
              </button>

              <button
                type="button"
                role="tab"
                id="mode-tab-evaluate"
                aria-selected={mode === 'evaluate'}
                aria-controls="courses-workspace"
                onClick={() => onModeChange('evaluate')}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-[2px] px-2.5 sm:px-4 py-2.5 text-[0.78rem] sm:text-[0.84rem] font-medium transition-colors cursor-pointer min-w-0 ${
                  mode === 'evaluate'
                    ? 'bg-gold text-plum'
                    : 'text-ivory/82 hover:text-ivory'
                }`}
              >
                <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Evaluate my profile</span>
              </button>
            </div>

            {/* Discreet demo disclaimer */}
            <p className="inline-flex items-start sm:items-center gap-2 text-[0.76rem] leading-[1.5] text-lavender/90 lg:text-right max-w-[46ch]">
              <Info className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>
                Fictional demonstration data only. Academic evaluations use transparent
                illustrative rules, not real admission criteria.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

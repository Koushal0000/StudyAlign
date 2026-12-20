import { ArrowDown } from 'lucide-react';
import { DESTINATIONS } from '../../data/destinations';

export function DestinationsHero() {
  return (
    <section
      aria-labelledby="destinations-hero-heading"
      data-surface="dark"
      className="relative bg-aubergine text-ivory on-dark overflow-hidden border-b border-ivory/14"
    >
      {/* Subtle architectural linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 240"
        fill="none"
        className="pointer-events-none absolute right-0 top-0 h-full w-[400px] text-ivory/[0.05] hidden md:block"
      >
        <circle cx="340" cy="40" r="185" stroke="currentColor" strokeWidth="1" />
        <line x1="120" y1="40" x2="420" y2="40" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="container-editorial relative py-11 sm:py-13 lg:py-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="inline-block h-px w-7 bg-gold" aria-hidden="true" />
            <span className="eyebrow-label text-gold">Destination Guide</span>
          </div>

          <h1
            id="destinations-hero-heading"
            className="font-display text-[clamp(1.95rem,3.8vw,3rem)] leading-[1.1] font-bold tracking-[-0.03em] text-ivory"
          >
            Explore where your future{' '}
            <span className="text-gold">could take you.</span>
          </h1>

          <p className="mt-3.5 text-[0.98rem] leading-[1.68] text-ivory/82 max-w-[58ch]">
            An indicative academic overview of four major international study regions, paired
            directly with StudyAlign&rsquo;s fictional course catalogue.
          </p>
        </div>

        {/* Accessible jump-link navigation */}
        <nav
          aria-label="Jump to destination"
          className="mt-7 flex flex-wrap items-center gap-2.5"
        >
          {DESTINATIONS.map((dest) => (
            <a
              key={dest.id}
              href={`#${dest.id}`}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-ivory/24 bg-plum/60 px-3.5 py-2 text-[0.82rem] font-semibold text-ivory hover:border-gold hover:text-gold transition-colors"
            >
              <span>{dest.name}</span>
              <ArrowDown className="h-3.5 w-3.5 text-gold/85" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

import { ExternalLink, Info } from 'lucide-react';
import { SAMPLE_COURSES } from '../data/courses';
import { DESTINATION_REFERENCES, DESTINATIONS } from '../data/destinations';
import { getDestinationCourseStats } from '../utils/destinations';
import { DestinationsHero } from '../components/destinations/DestinationsHero';
import { DestinationSection } from '../components/destinations/DestinationSection';
import { Button } from '../components/ui/Button';

export function DestinationsPage() {
  return (
    <div>
      <DestinationsHero />

      {DESTINATIONS.map((destination, index) => (
        <DestinationSection
          key={destination.id}
          destination={destination}
          stats={getDestinationCourseStats(SAMPLE_COURSES, destination.name)}
          index={index}
        />
      ))}

      {/* Concise official references & clear data separation notice */}
      <section
        aria-labelledby="references-heading"
        className="bg-lavender-rich border-b border-rule-lavender py-14"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="eyebrow-label text-indigo">Sources &amp; Notice</span>
              <h2
                id="references-heading"
                className="mt-1.5 font-display text-[1.45rem] font-bold tracking-[-0.02em] text-aubergine"
              >
                Public references &amp; fictional data boundary
              </h2>
              <p className="mt-2.5 flex items-start gap-2 text-[0.86rem] leading-[1.62] text-charcoal/85">
                <Info className="h-4 w-4 text-indigo shrink-0 mt-1" aria-hidden="true" />
                <span>
                  General degree structures above reflect indicative summaries from official
                  public education portals. All StudyAlign courses, institutions, tuition
                  amounts, and entry requirements are fictional demonstration records.
                </span>
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/courses" variant="primary" size="md">
                  Explore All Courses
                </Button>
                <Button to="/compare" variant="outline" size="md">
                  Compare Courses
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {DESTINATION_REFERENCES.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-full items-center justify-between gap-3 rounded-[2px] border border-aubergine/14 bg-ivory px-4 py-3.5 text-[0.86rem] transition-colors hover:border-indigo/55 group"
                    >
                      <span>
                        <span className="block font-semibold text-aubergine group-hover:text-indigo transition-colors">
                          {ref.country}
                        </span>
                        <span className="block text-[0.78rem] text-ink-muted">
                          {ref.label}
                        </span>
                      </span>
                      <ExternalLink
                        className="h-4 w-4 text-indigo shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.76rem] text-charcoal/75">
                Structures vary by institution, province/state, and program track. Always
                verify current program details and official guidance directly with institutions
                and government portals.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

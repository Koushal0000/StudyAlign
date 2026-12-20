import editorialStudy from '../../assets/editorial-study.jpg';
import { PLATFORM_PILLARS } from '../../data/landing';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function WhyStudyAlignSection() {
  return (
    <section
      aria-labelledby="why-studyalign-heading"
      className="bg-sand border-b border-rule-sand py-20 lg:py-28"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Left editorial photography & restraint note */}
          <div className="lg:col-span-5 lg:sticky lg:top-[104px]">
            <Reveal>
              <figure className="m-0">
                <div className="overflow-hidden rounded-[2px] border border-aubergine/15 bg-ivory-warm aspect-[4/3]">
                  <img
                    src={editorialStudy}
                    alt="Quiet sunlit university library study table with an open hardcover book, brass desk lamp, and linen notebook beside an arched window."
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.025]"
                  />
                </div>
                <figcaption className="mt-4 pt-3 border-t border-aubergine/15 text-[0.82rem] leading-[1.6] text-charcoal/85">
                  Designed as an independent planning workspace — free from sponsored placements,
                  fabricated rankings, or admission promises.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Right numbered capabilities index */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                id="why-studyalign-heading"
                eyebrow="Why StudyAlign"
                title="Built for thoughtful comparison, not hurried clicks."
                description="Choosing an international degree involves real academic and financial trade-offs. StudyAlign focuses on clear structure rather than marketing noise."
              />
            </Reveal>

            <ul className="mt-12 border-t border-aubergine/18 divide-y divide-aubergine/15">
              {PLATFORM_PILLARS.map((pillar, index) => (
                <li key={pillar.id}>
                  <Reveal delay={index * 0.06}>
                    <div className="group grid grid-cols-[2.75rem_1fr] sm:grid-cols-[4rem_1fr] gap-4 sm:gap-6 py-7 transition-colors">
                      <span
                        className="font-display text-[0.98rem] sm:text-[1.06rem] font-semibold tracking-[0.02em] text-gold-muted pt-1 select-none"
                        aria-hidden="true"
                      >
                        {pillar.index}.
                      </span>
                      <div>
                        <h3 className="font-display text-[1.18rem] sm:text-[1.26rem] leading-[1.3] font-semibold tracking-[-0.018em] text-aubergine group-hover:text-indigo transition-colors duration-200">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-[0.94rem] leading-[1.7] text-charcoal/85 max-w-[56ch]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

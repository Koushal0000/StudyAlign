import { ArrowRight, ArrowUpRight, Compass, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import heroCampus from '../../assets/hero-campus.jpg';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip border-b border-rule/80 bg-[linear-gradient(180deg,#F8F5F0_0%,#F8F5F0_52%,#EFEBF7_82%,#EAE5F4_100%)] lg:bg-[linear-gradient(105deg,#F8F5F0_0%,#F8F5F0_44%,#F1EDF8_74%,#EAE5F4_100%)]"
    >
      {/* Restrained architectural contour linework anchored near the right edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 760"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-[58%] max-w-[680px] text-indigo hidden sm:block"
      >
        <g stroke="currentColor" strokeWidth="1" opacity="0.085">
          <path d="M410 -40 C360 140, 340 310, 420 510 C475 648, 560 720, 670 770" />
          <path d="M465 -40 C410 155, 395 335, 480 540 C535 670, 600 728, 680 768" />
          <path d="M525 -40 C470 165, 460 355, 545 565 C590 675, 635 720, 690 755" />
          <circle cx="560" cy="180" r="245" />
          <circle cx="560" cy="180" r="190" opacity="0.65" />
        </g>
        <g stroke="currentColor" strokeWidth="0.9" opacity="0.065">
          <line x1="560" y1="-20" x2="560" y2="780" />
          <line x1="280" y1="180" x2="660" y2="180" />
        </g>
      </svg>

      <div className="container-editorial relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-10">
          {/* Editorial copy column */}
          <div className="lg:col-span-6 xl:col-span-6 max-w-xl lg:max-w-none">
            <Reveal immediate delay={0} y={14}>
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="inline-block h-px w-7 bg-indigo" aria-hidden="true" />
                <span className="eyebrow-label text-indigo">
                  International Course Discovery
                </span>
              </div>
            </Reveal>

            <Reveal immediate delay={0.07} y={18}>
              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.35rem,4.7vw,3.9rem)] leading-[1.07] font-bold tracking-[-0.035em] text-aubergine"
              >
                Your future deserves{' '}
                <span className="text-indigo">the right direction.</span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.14} y={18}>
              <p className="mt-6 text-[1.02rem] sm:text-[1.06rem] leading-[1.72] text-ink-muted max-w-[49ch]">
                Discover international courses that align with your academic background,
                ambitions and budget. Compare your options and take the next step with
                confidence.
              </p>
            </Reveal>

            <Reveal immediate delay={0.22} y={16}>
              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                <Button
                  to="/courses?mode=evaluate"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Find My Course</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-gold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Button>

                <Button
                  to="/destinations"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Explore Destinations</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </Reveal>

            {/* Quiet metadata baseline */}
            <Reveal immediate delay={0.3} y={12}>
              <dl className="mt-11 pt-6 border-t border-rule grid grid-cols-3 gap-4 sm:gap-8 max-w-md">
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-muted/90">
                    Regions
                  </dt>
                  <dd className="mt-1 font-display text-[1rem] font-semibold tracking-[-0.015em] text-aubergine">
                    4 Guides
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-muted/90">
                    Tuition
                  </dt>
                  <dd className="mt-1 font-display text-[1rem] font-semibold tracking-[-0.015em] text-aubergine">
                    USD Basis
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-muted/90">
                    Data Note
                  </dt>
                  <dd className="mt-1 font-display text-[1rem] font-semibold tracking-[-0.015em] text-aubergine">
                    Illustrative
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Editorial photography column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto max-w-[460px] lg:max-w-[480px] xl:ml-8 xl:mr-auto pt-2 pb-4 sm:px-5 lg:px-7">
              {/* Architectural offset frame line */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-0 right-2 bottom-8 left-12 border border-gold/65 rounded-[2px] pointer-events-none"
              />

              <motion.figure
                initial={shouldReduceMotion ? false : { opacity: 1, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.34, delay: 0.04, ease: EASE_EDITORIAL }}
                className="relative overflow-hidden rounded-[2px] bg-ivory-warm border border-rule aspect-[3/4]"
              >
                <img
                  src={heroCampus}
                  alt="Two international graduate students walking along a sunlit stone pathway across a historic university courtyard carrying notebooks."
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                  loading="eager"
                  fetchPriority="high"
                />
                <figcaption className="sr-only">
                  Illustrative campus photography representing international student life.
                </figcaption>
              </motion.figure>

              {/* Compact floating editorial element 1: Profile matching snapshot */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 1, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.06, ease: EASE_EDITORIAL }}
                className="hidden sm:block absolute top-10 left-0 w-[234px] rounded-[2px] bg-ivory border border-rule-lavender px-4 py-3.5 shadow-[0_14px_30px_-20px_rgba(33,28,53,0.3)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-indigo whitespace-nowrap">
                    <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Profile Snapshot
                  </span>
                  <span className="text-[0.64rem] font-medium uppercase tracking-[0.1em] text-ink-muted shrink-0">
                    Sample
                  </span>
                </div>
                <p className="mt-2 font-display text-[0.9rem] font-semibold tracking-[-0.015em] leading-[1.3] text-aubergine">
                  Data Science &amp; Policy
                </p>
                <p className="mt-1 text-[0.76rem] text-ink-muted tabular-nums">
                  Budget target · Under $35,000
                </p>
              </motion.div>

              {/* Compact floating editorial element 2: Transparent comparison note */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 1, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.1, ease: EASE_EDITORIAL }}
                className="hidden sm:block absolute bottom-9 right-0 w-[228px] rounded-[2px] bg-aubergine text-ivory px-4 py-3.5 shadow-[0_16px_34px_-18px_rgba(33,28,53,0.48)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold">
                    <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
                    Fee Clarity
                  </span>
                  <span className="text-[0.66rem] uppercase tracking-[0.1em] text-ivory/80">
                    Sample
                  </span>
                </div>
                <p className="mt-2 text-[0.8rem] leading-[1.45] text-ivory/95">
                  Annual &amp; full-course tuition labelled separately for side-by-side review.
                </p>
              </motion.div>

              {/* Mobile-friendly inline strip below hero image */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:hidden">
                <div className="flex items-start gap-3 rounded-[2px] bg-ivory border border-rule-lavender px-4 py-3">
                  <Compass className="h-4 w-4 text-indigo shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-indigo">
                      Profile-first matching
                    </p>
                    <p className="mt-0.5 text-[0.84rem] text-aubergine">
                      Align degree options with your academic background, goals &amp; budget.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, ArrowUpRight, CheckCircle2, MinusCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

function ProfilePreview() {
  return (
    <div
      aria-hidden="true"
      className="h-[224px] rounded-[3px] border border-rule-lavender bg-lavender p-4 flex flex-col justify-center overflow-hidden"
    >
      <div className="rounded-[2px] border border-aubergine/12 bg-ivory p-3 shadow-[0_10px_22px_-18px_rgba(33,28,53,0.32)]">
        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-rule">
          <span className="text-[0.66rem] font-semibold tracking-[0.06em] uppercase text-aubergine">
            Academic Profile
          </span>
          <span className="text-[0.58rem] font-semibold uppercase tracking-[0.08em] text-indigo bg-lavender px-1.5 py-0.5 rounded-[2px]">
            Sample
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 rounded-[2px] border border-rule bg-white px-2.5 py-1.5 text-[0.68rem]">
            <span className="text-ink-muted">Qualification</span>
            <span className="font-semibold text-aubergine">Bachelor&rsquo;s Degree</span>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-[2px] border border-rule bg-white px-2.5 py-1.5 text-[0.68rem]">
            <span className="text-ink-muted">Field</span>
            <span className="font-semibold text-aubergine truncate">Computer Science &amp; IT</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="flex items-center justify-between rounded-[2px] border border-rule bg-white px-2 py-1.5 text-[0.66rem]">
              <span className="text-ink-muted">Score</span>
              <span className="font-semibold text-aubergine tabular-nums">78%</span>
            </div>
            <div className="flex items-center justify-center rounded-[2px] bg-indigo px-2 py-1.5 text-[0.66rem] font-semibold text-ivory">
              Postgraduate
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[2px] border border-gold-muted/35 bg-sand px-2.5 py-1.5 text-[0.66rem]">
            <span className="text-charcoal/80">Max Budget</span>
            <span className="font-semibold text-aubergine tabular-nums">$60,000 total</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MatchPreview() {
  return (
    <div
      aria-hidden="true"
      className="h-[224px] rounded-[3px] border border-gold-muted/30 bg-[#E9DDC9] p-4 flex flex-col justify-center gap-2 overflow-hidden"
    >
      {/* Top strong match */}
      <div className="rounded-[2px] border border-indigo/25 border-l-[3px] border-l-indigo bg-ivory px-3 py-2.5 shadow-[0_10px_20px_-18px_rgba(33,28,53,0.3)]">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-[0.78rem] font-semibold tracking-[-0.01em] leading-tight text-aubergine truncate">
            MSc Applied Data Science
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-[2px] bg-indigo px-1.5 py-0.5 text-[0.58rem] font-semibold text-ivory">
            <CheckCircle2 className="h-2.5 w-2.5" />
            Strong fit
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[0.66rem] text-ink-muted tabular-nums">
          <span>Aldergate &middot; UK &middot; 12 mo</span>
          <span className="font-semibold text-aubergine">$31,800 total</span>
        </div>
      </div>

      {/* Second strong match */}
      <div className="rounded-[2px] border border-rule border-l-[3px] border-l-indigo bg-ivory px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-[0.78rem] font-semibold tracking-[-0.01em] leading-tight text-aubergine truncate">
            MSc Responsible AI
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-[2px] bg-indigo px-1.5 py-0.5 text-[0.58rem] font-semibold text-ivory">
            <CheckCircle2 className="h-2.5 w-2.5" />
            Strong fit
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[0.66rem] text-ink-muted tabular-nums">
          <span>Kingsmere &middot; UK &middot; 12 mo</span>
          <span className="font-semibold text-aubergine">$36,500 total</span>
        </div>
      </div>

      {/* Third potential match */}
      <div className="rounded-[2px] border border-aubergine/12 border-l-[3px] border-l-gold-muted bg-ivory/80 px-3 py-2">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-[0.76rem] font-semibold tracking-[-0.01em] leading-tight text-charcoal truncate">
            MS Computer Science
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-[2px] border border-gold-muted/50 bg-sand px-1.5 py-0.5 text-[0.58rem] font-semibold text-aubergine">
            <MinusCircle className="h-2.5 w-2.5 text-gold-muted" />
            Potential
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between text-[0.64rem] text-ink-muted tabular-nums">
          <span>Carmichael &middot; US &middot; 24 mo</span>
          <span>$76,400 est.</span>
        </div>
      </div>
    </div>
  );
}

function ComparePreview() {
  return (
    <div
      aria-hidden="true"
      className="h-[224px] rounded-[3px] border border-plum/40 bg-aubergine p-4 flex flex-col justify-center overflow-hidden"
    >
      <div className="rounded-[2px] border border-ivory/16 bg-plum/60 overflow-hidden">
        {/* Matrix header */}
        <div className="grid grid-cols-[1.1fr_1fr_1fr] items-center border-b border-ivory/15 bg-aubergine-soft px-2.5 py-2 text-[0.62rem]">
          <span className="uppercase tracking-[0.08em] text-lavender/80">Metric</span>
          <span className="font-semibold text-gold text-right">SA-01 &middot; UK</span>
          <span className="font-semibold text-ivory text-right">SA-04 &middot; UK</span>
        </div>

        {/* Comparison rows */}
        <div className="divide-y divide-ivory/12 text-[0.68rem] tabular-nums">
          <div className="grid grid-cols-[1.1fr_1fr_1fr] items-center px-2.5 py-2">
            <span className="text-lavender/85">Tuition</span>
            <span className="font-semibold text-gold text-right">$31,800</span>
            <span className="font-medium text-ivory text-right">$36,500</span>
          </div>

          <div className="grid grid-cols-[1.1fr_1fr_1fr] items-center px-2.5 py-2">
            <span className="text-lavender/85">Basis</span>
            <span className="text-ivory/90 text-right">Full course</span>
            <span className="text-ivory/90 text-right">Full course</span>
          </div>

          <div className="grid grid-cols-[1.1fr_1fr_1fr] items-center px-2.5 py-2">
            <span className="text-lavender/85">Duration</span>
            <span className="text-ivory/90 text-right">12 months</span>
            <span className="text-ivory/90 text-right">12 months</span>
          </div>

          <div className="grid grid-cols-[1.1fr_1fr_1fr] items-center px-2.5 py-2">
            <span className="text-lavender/85">Fit</span>
            <span className="font-semibold text-gold text-right">Strong fit</span>
            <span className="font-semibold text-ivory text-right">Strong fit</span>
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between px-1 text-[0.62rem]">
        <span className="text-lavender/90 tabular-nums">2 / 2 courses selected</span>
        <span className="inline-flex items-center gap-1 font-semibold text-gold">
          Side-by-side ready
          <ArrowRight className="h-2.5 w-2.5" />
        </span>
      </div>
    </div>
  );
}

const STEPS = [
  {
    id: 'step-profile',
    label: '1. Build your profile',
    description:
      'Enter your degree, score, interests, and budget in under a minute.',
    preview: ProfilePreview,
  },
  {
    id: 'step-fit',
    label: '2. Find your best fit',
    description:
      'See ranked courses grouped transparently by academic and budget fit.',
    preview: MatchPreview,
  },
  {
    id: 'step-compare',
    label: '3. Compare confidently',
    description:
      'Weigh total tuition, billing basis, and duration side by side.',
    preview: ComparePreview,
  },
];

export function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="bg-[#F0E6DA] border-b border-rule-sand py-14 lg:py-16"
    >
      <div className="container-editorial">
        {/* Compact editorial header with right-aligned CTA */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between pb-9 lg:pb-10">
          <Reveal>
            <div className="inline-flex items-center gap-2.5 mb-2.5">
              <span className="inline-block h-px w-6 bg-indigo" aria-hidden="true" />
              <span className="eyebrow-label text-indigo">How StudyAlign Works</span>
            </div>
            <h2
              id="how-it-works-heading"
              className="font-display text-[clamp(1.75rem,2.9vw,2.25rem)] leading-[1.15] font-bold tracking-[-0.028em] text-aubergine"
            >
              Your future in three simple steps.
            </h2>
          </Reveal>

          <Reveal delay={0.06} className="shrink-0">
            <Button
              to="/courses?mode=evaluate"
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              <span>Find My Fit</span>
              <ArrowUpRight
                className="h-4 w-4 text-gold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Button>
          </Reveal>
        </div>

        {/* Three miniature product preview panels with subtle desktop connectors */}
        <ol
          aria-label="Three steps to find your international course"
          className="grid grid-cols-1 gap-7 lg:grid-cols-3 lg:gap-9"
        >
          {STEPS.map((step, index) => {
            const Preview = step.preview;
            return (
              <li key={step.id} className="relative flex flex-col">
                <Reveal delay={index * 0.07} className="flex flex-col">
                  <Preview />
                  <h3 className="mt-4 font-display text-[1.12rem] leading-[1.28] font-semibold tracking-[-0.015em] text-aubergine">
                    {step.label}
                  </h3>
                  <p className="mt-1.5 text-[0.88rem] leading-[1.58] text-charcoal/82 max-w-[34ch]">
                    {step.description}
                  </p>
                </Reveal>

                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-[26px] top-[104px] items-center justify-center text-aubergine/40"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.65} />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

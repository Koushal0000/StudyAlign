import { useState } from 'react';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ACADEMIC_BACKGROUNDS,
  DESTINATION_OPTIONS,
  PROFILE_BUDGET_PRESETS,
  QUALIFICATION_OPTIONS,
  STUDY_LEVEL_OPTIONS,
  SUBJECT_CATEGORIES,
} from '../../data/courses';
import { FIT_CATEGORIES, FIT_FILTER_ALL } from '../../utils/matching';
import { Button } from '../ui/Button';

const CONTROL_BASE =
  'mt-1.5 block w-full h-11 rounded-[2px] border bg-white px-3.5 text-[0.89rem] text-charcoal placeholder:text-ink-muted/70 transition-colors hover:border-indigo/50 focus:border-indigo';

export function ProfileFormPanel({
  draftProfile,
  errors,
  hasEvaluated,
  isDirty = false,
  evaluationSummary,
  activeFitFilter = FIT_FILTER_ALL,
  onFitFilterChange,
  onFieldChange,
  onEvaluate,
  onLoadSample,
  onReset,
  defaultMobileExpanded = false,
}) {
  const [mobileOpen, setMobileOpen] = useState(defaultMobileExpanded);

  const handleSubmit = (event) => {
    event.preventDefault();
    const ok = onEvaluate();
    if (ok && window.innerWidth < 1024) {
      setMobileOpen(false);
    }
  };

  return (
    <aside
      aria-label="Academic profile evaluation"
      className="rounded-[2px] border border-rule-sand bg-sand lg:sticky lg:top-[92px]"
    >
      {/* Mobile collapsible header */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-expanded={mobileOpen}
        aria-controls="profile-form-body"
        className="flex lg:hidden w-full items-center justify-between gap-4 px-5 py-4 text-left border-b border-aubergine/12"
      >
        <div>
          <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-indigo">
            Profile Evaluation
          </span>
          <span className="mt-0.5 block font-display text-[1.14rem] font-semibold tracking-[-0.015em] text-aubergine leading-tight">
            {hasEvaluated ? 'Edit academic profile' : 'Tell us about yourself'}
          </span>
        </div>
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-aubergine/20 bg-ivory text-aubergine">
          {mobileOpen ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {/* Desktop panel header */}
      <div className="hidden lg:block px-6 pt-6 pb-5 border-b border-aubergine/12">
        <div className="inline-flex items-center gap-2.5 mb-2">
          <span className="inline-block h-px w-5 bg-indigo" aria-hidden="true" />
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-indigo">
            Profile Evaluation
          </span>
        </div>
        <h2 className="font-display text-[1.28rem] leading-[1.24] font-semibold tracking-[-0.02em] text-aubergine">
          Your academic profile
        </h2>
        <p className="mt-1.5 text-[0.84rem] leading-[1.58] text-charcoal/82">
          Rule-based matching runs locally in your browser. No personal details are asked or
          stored.
        </p>
      </div>

      {/* Form body */}
      <div
        id="profile-form-body"
        className={`${mobileOpen ? 'block' : 'hidden'} lg:block px-5 py-5 lg:px-6 lg:py-6`}
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-aubergine/24 bg-ivory px-3 py-2 text-[0.78rem] font-semibold text-aubergine hover:border-indigo hover:text-indigo transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo shrink-0" aria-hidden="true" />
            <span>Load sample profile</span>
          </button>

          {hasEvaluated && (
            <span
              className={`text-[0.7rem] font-semibold uppercase tracking-[0.1em] ${
                isDirty ? 'text-gold-muted' : 'text-indigo'
              }`}
            >
              {isDirty ? 'Modified' : 'Active'}
            </span>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Group 1: Academic background */}
          <fieldset className="space-y-4">
            <legend className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-aubergine/85 pb-2 border-b border-aubergine/12 w-full">
              Academic Background
            </legend>

            {/* Current qualification */}
            <div>
              <label
                htmlFor="profile-qualification"
                className="block text-[0.82rem] font-semibold text-aubergine"
              >
                Current qualification <span className="text-indigo">*</span>
              </label>
              <select
                id="profile-qualification"
                value={draftProfile.qualification}
                onChange={(e) => onFieldChange('qualification', e.target.value)}
                aria-invalid={Boolean(errors.qualification)}
                aria-describedby={errors.qualification ? 'err-qualification' : undefined}
                className={`${CONTROL_BASE} ${
                  errors.qualification ? 'border-[#9B2C2C]' : 'border-aubergine/20'
                }`}
              >
                <option value="">Select qualification</option>
                {QUALIFICATION_OPTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.qualification && (
                <p
                  id="err-qualification"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.qualification}</span>
                </p>
              )}
            </div>

            {/* Field of study */}
            <div>
              <label
                htmlFor="profile-background"
                className="block text-[0.82rem] font-semibold text-aubergine"
              >
                Academic background / field <span className="text-indigo">*</span>
              </label>
              <select
                id="profile-background"
                value={draftProfile.background}
                onChange={(e) => onFieldChange('background', e.target.value)}
                aria-invalid={Boolean(errors.background)}
                aria-describedby={errors.background ? 'err-background' : undefined}
                className={`${CONTROL_BASE} ${
                  errors.background ? 'border-[#9B2C2C]' : 'border-aubergine/20'
                }`}
              >
                <option value="">Select field of study</option>
                {ACADEMIC_BACKGROUNDS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.background && (
                <p
                  id="err-background"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.background}</span>
                </p>
              )}
            </div>

            {/* Illustrative academic score */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="profile-score"
                  className="block text-[0.82rem] font-semibold text-aubergine"
                >
                  Academic score (0–100%) <span className="text-indigo">*</span>
                </label>
                <span className="text-[0.72rem] text-ink-muted">Illustrative scale</span>
              </div>
              <input
                id="profile-score"
                type="number"
                inputMode="decimal"
                min="0"
                max="100"
                step="0.5"
                placeholder="e.g. 78"
                value={draftProfile.score}
                onChange={(e) => onFieldChange('score', e.target.value)}
                aria-invalid={Boolean(errors.score)}
                aria-describedby={errors.score ? 'err-score score-help' : 'score-help'}
                className={`${CONTROL_BASE} tabular-nums ${
                  errors.score ? 'border-[#9B2C2C]' : 'border-aubergine/20'
                }`}
              />
              <p id="score-help" className="mt-1 text-[0.74rem] text-ink-muted">
                Enter an approximate percentage on a simplified 0–100 demo scale.
              </p>
              {errors.score && (
                <p
                  id="err-score"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.score}</span>
                </p>
              )}
            </div>
          </fieldset>

          {/* Group 2: Preferences & budget */}
          <fieldset className="space-y-4">
            <legend className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-aubergine/85 pb-2 border-b border-aubergine/12 w-full">
              Study Preferences
            </legend>

            {/* Study level radio pills */}
            <div>
              <span
                id="study-level-label"
                className="block text-[0.82rem] font-semibold text-aubergine mb-2"
              >
                Preferred study level <span className="text-indigo">*</span>
              </span>
              <div
                role="radiogroup"
                aria-labelledby="study-level-label"
                aria-invalid={Boolean(errors.studyLevel)}
                className="grid grid-cols-2 gap-2"
              >
                {STUDY_LEVEL_OPTIONS.map((level) => {
                  const selected = draftProfile.studyLevel === level;
                  return (
                    <label
                      key={level}
                      className={`flex h-11 cursor-pointer items-center justify-center rounded-[2px] border text-[0.84rem] font-medium transition-colors ${
                        selected
                          ? 'border-indigo bg-indigo text-ivory'
                          : 'border-aubergine/20 bg-white text-aubergine hover:border-indigo/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="studyLevel"
                        value={level}
                        checked={selected}
                        onChange={(e) => onFieldChange('studyLevel', e.target.value)}
                        className="sr-only"
                      />
                      <span>{level}</span>
                    </label>
                  );
                })}
              </div>
              {errors.studyLevel && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.studyLevel}</span>
                </p>
              )}
            </div>

            {/* Subject interest */}
            <div>
              <label
                htmlFor="profile-subject"
                className="block text-[0.82rem] font-semibold text-aubergine"
              >
                Subject interest <span className="text-indigo">*</span>
              </label>
              <select
                id="profile-subject"
                value={draftProfile.subjectInterest}
                onChange={(e) => onFieldChange('subjectInterest', e.target.value)}
                aria-invalid={Boolean(errors.subjectInterest)}
                aria-describedby={errors.subjectInterest ? 'err-subject' : undefined}
                className={`${CONTROL_BASE} ${
                  errors.subjectInterest ? 'border-[#9B2C2C]' : 'border-aubergine/20'
                }`}
              >
                <option value="">Select subject interest</option>
                {SUBJECT_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.subjectInterest && (
                <p
                  id="err-subject"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.subjectInterest}</span>
                </p>
              )}
            </div>

            {/* Preferred destination */}
            <div>
              <label
                htmlFor="profile-destination"
                className="block text-[0.82rem] font-semibold text-aubergine"
              >
                Preferred destination
              </label>
              <select
                id="profile-destination"
                value={draftProfile.destination}
                onChange={(e) => onFieldChange('destination', e.target.value)}
                className={`${CONTROL_BASE} border-aubergine/20`}
              >
                <option value="Any Destination">Any Destination</option>
                {DESTINATION_OPTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Max total tuition budget */}
            <div>
              <label
                htmlFor="profile-budget"
                className="block text-[0.82rem] font-semibold text-aubergine"
              >
                Maximum total tuition (USD)
              </label>
              <select
                id="profile-budget"
                value={draftProfile.maxBudgetUSD}
                onChange={(e) => onFieldChange('maxBudgetUSD', e.target.value)}
                aria-invalid={Boolean(errors.maxBudgetUSD)}
                aria-describedby={errors.maxBudgetUSD ? 'err-budget budget-help' : 'budget-help'}
                className={`${CONTROL_BASE} tabular-nums ${
                  errors.maxBudgetUSD ? 'border-[#9B2C2C]' : 'border-aubergine/20'
                }`}
              >
                {PROFILE_BUDGET_PRESETS.map((preset) => (
                  <option key={preset.label} value={preset.value}>
                    {preset.label}
                  </option>
                ))}
              </select>
              <p id="budget-help" className="mt-1 text-[0.74rem] text-ink-muted">
                Compared against estimated full-course tuition in USD.
              </p>
              {errors.maxBudgetUSD && (
                <p
                  id="err-budget"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-[#8B2626]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.maxBudgetUSD}</span>
                </p>
              )}
            </div>
          </fieldset>

          {/* Actions */}
          <div className="pt-2 flex flex-col gap-2.5">
            {isDirty && (
              <p
                role="status"
                aria-live="polite"
                className="rounded-[2px] border border-gold-muted/45 bg-ivory px-3 py-2 text-[0.77rem] font-medium text-aubergine"
              >
                Inputs changed — re-evaluate to refresh recommendations.
              </p>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full">
              {isDirty ? 'Re-evaluate Profile' : 'Evaluate Profile'}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={onReset}
              className="w-full border-aubergine/22 bg-ivory/75 hover:bg-ivory"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Profile</span>
            </Button>
          </div>
        </form>

        {/* Active evaluation mini-summary — interactive tiles toggle recommendation filters */}
        {hasEvaluated && !isDirty && evaluationSummary && (
          <div className="mt-6 pt-5 border-t border-aubergine/15">
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-aubergine/90">
                Evaluation Summary
              </p>
              <span className="text-[0.7rem] text-ink-muted">Click to filter</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center" role="group" aria-label="Filter courses by evaluation category">
              {[
                {
                  category: FIT_CATEGORIES.STRONG,
                  label: 'Strong',
                  count: evaluationSummary.strong,
                  idle: 'border-indigo/30 bg-lavender text-indigo hover:border-indigo',
                  active: 'border-indigo bg-indigo text-ivory ring-2 ring-indigo/25',
                },
                {
                  category: FIT_CATEGORIES.POTENTIAL,
                  label: 'Potential',
                  count: evaluationSummary.potential,
                  idle: 'border-gold-muted/45 bg-ivory text-gold-muted hover:border-gold-muted',
                  active: 'border-gold-muted bg-gold-muted text-ivory ring-2 ring-gold-muted/25',
                },
                {
                  category: FIT_CATEGORIES.LIMITED,
                  label: 'Limited',
                  count: evaluationSummary.limited,
                  idle: 'border-aubergine/18 bg-white text-ink-muted hover:border-aubergine/45',
                  active: 'border-aubergine bg-aubergine text-ivory ring-2 ring-aubergine/20',
                },
              ].map((tile) => {
                const isSelected = activeFitFilter === tile.category;
                const handleClick = () => {
                  if (!onFitFilterChange) return;
                  onFitFilterChange(isSelected ? FIT_FILTER_ALL : tile.category);
                };
                return (
                  <button
                    key={tile.category}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`Filter to ${tile.category} (${tile.count} courses)`}
                    onClick={handleClick}
                    className={`rounded-[2px] border px-2 py-2.5 transition-colors cursor-pointer ${
                      isSelected ? tile.active : tile.idle
                    }`}
                  >
                    <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.06em]">
                      {tile.label}
                    </span>
                    <span
                      className={`mt-0.5 block font-display text-[1.2rem] font-bold tabular-nums leading-none ${
                        isSelected ? 'text-ivory' : 'text-aubergine'
                      }`}
                    >
                      {tile.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <p className="mt-5 pt-4 border-t border-aubergine/12 flex items-start gap-2 text-[0.74rem] leading-[1.55] text-ink-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-indigo shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            This profile is held temporarily in memory only and resets when you leave or
            refresh the page.
          </span>
        </p>
      </div>
    </aside>
  );
}

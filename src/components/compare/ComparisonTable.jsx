import { CheckCircle2 } from 'lucide-react';
import { filterComparisonRows } from '../../utils/compare';

export function ComparisonTable({
  courseA,
  courseB,
  rows,
  differencesOnly,
  onToggleDifferencesOnly,
}) {
  const differingCount = rows.filter((r) => r.isDifferent).length;
  const visibleRows = filterComparisonRows(rows, differencesOnly);

  return (
    <section
      aria-labelledby="comparison-matrix-heading"
      className="rounded-[2px] border border-rule-lavender bg-ivory overflow-hidden"
    >
      {/* Matrix toolbar with accessible Differences-only switch */}
      <div className="p-5 sm:p-6 border-b border-rule flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white">
        <div>
          <span className="eyebrow-label text-indigo">Detailed Matrix</span>
          <h2
            id="comparison-matrix-heading"
            className="mt-1 font-display text-[1.26rem] font-semibold tracking-[-0.02em] text-aubergine"
          >
            Side-by-side course attributes
          </h2>
          <p className="mt-0.5 text-[0.8rem] text-ink-muted tabular-nums">
            {differingCount} of {rows.length} attributes differ
            {differencesOnly ? ' (showing differences only)' : ''}
          </p>
        </div>

        {/* Accessible switch */}
        <button
          type="button"
          role="switch"
          aria-checked={differencesOnly}
          onClick={onToggleDifferencesOnly}
          className="inline-flex items-center gap-3 self-start sm:self-auto rounded-[2px] border border-rule-lavender bg-ivory px-3.5 py-2.5 text-[0.83rem] font-semibold text-aubergine hover:border-indigo/50 transition-colors cursor-pointer"
        >
          <span>Differences only</span>
          <span
            aria-hidden="true"
            className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors duration-200 ${
              differencesOnly ? 'bg-indigo' : 'bg-aubergine/20'
            }`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                differencesOnly ? 'translate-x-[18px]' : 'translate-x-0.5'
              }`}
            />
          </span>
        </button>
      </div>

      {/* Scroll-contained semantic comparison table */}
      {visibleRows.length > 0 ? (
        <div
          tabIndex={0}
          role="region"
          aria-label="Scrollable course comparison table"
          className="overflow-x-auto focus-visible:outline-offset-[-2px]"
        >
          <table className="w-full min-w-[600px] border-collapse text-left">
            <caption className="sr-only">
              Side-by-side comparison of Course A ({courseA.title}) and Course B ({courseB.title})
            </caption>
            <thead>
              <tr className="border-b border-aubergine/15 text-[0.78rem]">
                <th
                  scope="col"
                  className="w-[26%] bg-ivory px-5 py-3.5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-ink-muted align-bottom"
                >
                  Attribute
                </th>
                <th
                  scope="col"
                  className="w-[37%] bg-lavender/75 px-5 py-3.5 font-sans border-l border-rule/80 align-bottom"
                >
                  <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-indigo">
                    Course A &middot; {courseA.code}
                  </span>
                  <span className="mt-1 block font-display text-[0.95rem] font-semibold text-aubergine leading-snug">
                    {courseA.title}
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-[37%] bg-sand/75 px-5 py-3.5 font-sans border-l border-rule/80 align-bottom"
                >
                  <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-aubergine">
                    Course B &middot; {courseB.code}
                  </span>
                  <span className="mt-1 block font-display text-[0.95rem] font-semibold text-aubergine leading-snug">
                    {courseB.title}
                  </span>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-rule/85 text-[0.86rem]">
              {visibleRows.map((row) => (
                <tr
                  key={row.id}
                  className={row.emphasized ? 'bg-ivory-warm/70' : 'bg-white'}
                >
                  <th
                    scope="row"
                    className="px-5 py-3.5 font-sans font-semibold text-aubergine align-top"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="leading-snug">{row.label}</span>
                      {row.isDifferent && (
                        <span className="mt-1 inline-flex shrink-0 items-center rounded-[2px] bg-indigo/10 px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.06em] text-indigo">
                          Diff
                        </span>
                      )}
                    </div>
                  </th>

                  <td
                    className={`px-5 py-3.5 border-l border-rule/80 align-top leading-[1.52] ${
                      row.isDifferent
                        ? 'bg-lavender/35 text-aubergine'
                        : 'text-charcoal/88'
                    }`}
                  >
                    <span
                      className={`${
                        row.emphasized ? 'font-display font-bold text-[1rem] tabular-nums' : 'font-medium'
                      } ${row.valueA === 'Not listed' ? 'text-ink-muted font-normal' : ''}`}
                    >
                      {row.valueA}
                    </span>
                    {row.noteA && (
                      <span className="mt-0.5 block text-[0.74rem] text-ink-muted">
                        {row.noteA}
                      </span>
                    )}
                  </td>

                  <td
                    className={`px-5 py-3.5 border-l border-rule/80 align-top leading-[1.52] ${
                      row.isDifferent
                        ? 'bg-sand/40 text-aubergine'
                        : 'text-charcoal/88'
                    }`}
                  >
                    <span
                      className={`${
                        row.emphasized ? 'font-display font-bold text-[1rem] tabular-nums' : 'font-medium'
                      } ${row.valueB === 'Not listed' ? 'text-ink-muted font-normal' : ''}`}
                    >
                      {row.valueB}
                    </span>
                    {row.noteB && (
                      <span className="mt-0.5 block text-[0.74rem] text-ink-muted">
                        {row.noteB}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="px-6 py-12 text-center bg-white">
          <CheckCircle2
            className="mx-auto h-8 w-8 text-indigo"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <h3 className="mt-3 font-display text-[1.18rem] font-semibold text-aubergine">
            No comparable differences found.
          </h3>
          <p className="mt-1.5 text-[0.86rem] text-ink-muted">
            Both selected courses match across all listed attributes. Turn off &ldquo;Differences
            only&rdquo; to inspect every row.
          </p>
        </div>
      )}

      {/* Persistent tuition disclaimer */}
      <div className="border-t border-rule bg-ivory px-5 py-3.5 text-[0.76rem] leading-[1.6] text-ink-muted">
        <strong className="font-semibold text-aubergine">Tuition note:</strong> Estimated
        full-course totals assume unchanged annual tuition (annual fee &times; months &divide;
        12) and exclude living expenses, visa charges, scholarships, and additional fees.
        Annual fees are never compared directly against full-course fees as equivalent values.
      </div>
    </section>
  );
}

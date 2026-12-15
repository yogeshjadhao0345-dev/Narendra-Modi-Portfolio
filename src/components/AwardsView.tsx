import { useMemo, useState } from 'react';
import {
  INTERNATIONAL_HONORS,
  VERIFIED_SOURCES,
  type HonorCategory,
} from '../data/modiData';

const HONOR_FILTERS: { id: HonorCategory; label: string }[] = [
  { id: 'all', label: 'All Honors' },
  { id: 'state', label: 'Foreign State Orders' },
  { id: 'global', label: 'UN & Global Awards' },
];

export function AwardsView() {
  const [filter, setFilter] = useState<HonorCategory>('all');

  const visibleHonors = useMemo(() => {
    if (filter === 'all') return INTERNATIONAL_HONORS;
    return INTERNATIONAL_HONORS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div>
      {/* Institutional Subpage Header Band */}
      <section className="border-b border-rule bg-navy text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
          <p className="font-mono text-xs text-white/75">Section 04 · Decorations &amp; Sources</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            International State Honors &amp; Archival Sources
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/82">
            Verified register of highest civilian state decorations conferred by foreign
            governments and international organizations between 2016 and 2024, alongside primary
            source documentation.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] space-y-16 px-5 pt-12 pb-6 sm:px-8">
        {/* Filterable State Honors Register */}
        <section aria-labelledby="honors-table-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-sandstone">Chronological Register</p>
              <h2
                id="honors-table-heading"
                className="mt-1 font-display text-3xl font-bold tracking-tight text-navy"
              >
                Selected Foreign State &amp; Global Honors
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter international honors"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-tint p-1"
            >
              {HONOR_FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[40px] whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-white text-navy shadow-xs'
                        : 'text-ink-muted hover:text-navy'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-rule bg-white">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-rule bg-slate-tint/70 text-xs font-semibold text-ink-muted">
                    <th className="px-6 py-4">Year</th>
                    <th className="px-6 py-4">Honor / Decoration</th>
                    <th className="px-6 py-4">Conferred By</th>
                    <th className="px-6 py-4">Record Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {visibleHonors.map((entry) => (
                    <tr
                      key={`${entry.year}-${entry.honor}`}
                      className="transition-colors hover:bg-canvas"
                    >
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-sandstone tabular-nums whitespace-nowrap">
                        {entry.year}
                      </td>
                      <td className="px-6 py-4 font-semibold text-navy whitespace-nowrap">
                        {entry.honor}
                      </td>
                      <td className="px-6 py-4 text-xs text-ink-muted whitespace-nowrap">
                        {entry.conferredBy}
                      </td>
                      <td className="px-6 py-4 text-sm leading-relaxed text-ink-body">
                        {entry.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Primary Sources & Licensing Register */}
        <section aria-labelledby="sources-heading" className="border-t border-rule pt-12">
          <p className="font-mono text-xs text-sandstone">Verification &amp; Attribution</p>
          <h2
            id="sources-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-navy"
          >
            Primary Sources &amp; Open-Licensed Imagery
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {VERIFIED_SOURCES.map((source) => (
              <div key={source.title} className="rounded-xl border border-rule bg-white p-6">
                <h3 className="font-sans text-sm font-bold text-navy">{source.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-body">{source.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

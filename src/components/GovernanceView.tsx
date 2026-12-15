import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  ELECTORAL_RECORD,
  POLICY_INITIATIVES,
  type PolicyCategory,
  type PolicyInitiative,
} from '../data/modiData';

const POLICY_FILTERS: { id: PolicyCategory; label: string }[] = [
  { id: 'all', label: 'All Initiatives' },
  { id: 'digital', label: 'Digital & Finance' },
  { id: 'welfare', label: 'Social Welfare' },
  { id: 'economy', label: 'Economy & Tax' },
  { id: 'infrastructure', label: 'Infrastructure' },
];

export function GovernanceView() {
  const [category, setCategory] = useState<PolicyCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyInitiative | null>(null);

  useEffect(() => {
    if (!selectedPolicy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPolicy(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPolicy]);

  const filteredInitiatives = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POLICY_INITIATIVES.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.ministry.toLowerCase().includes(q) ||
        item.objective.toLowerCase().includes(q) ||
        item.year.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div>
      {/* Institutional Subpage Header Band */}
      <section className="border-b border-rule bg-navy text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
          <p className="font-mono text-xs text-white/75">Section 02 · Public Administration</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Governance, Flagship Policies &amp; Electoral Record
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/82">
            A structured ledger of major national initiatives launched since 2014, documenting
            implementing ministries, officially reported outcomes, and key points of independent
            economic and social policy debate.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] space-y-16 px-5 pt-12 pb-6 sm:px-8">
        {/* Filter & Search Bar */}
        <section aria-label="Filter flagship initiatives" className="space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter initiatives by sector"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-tint p-1"
            >
              {POLICY_FILTERS.map((item) => {
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(item.id)}
                    className={`min-h-[40px] whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-white text-navy shadow-xs'
                        : 'text-ink-muted hover:text-navy'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search policy, ministry, year..."
                aria-label="Search policy initiatives"
                className="min-h-[44px] w-full rounded-xl border border-rule bg-white py-2 pr-9 pl-10 text-sm text-ink placeholder:text-ink-muted/80 transition-colors focus:border-sandstone"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-ink-muted hover:text-navy"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <p className="text-xs text-ink-muted tabular-nums">
            Showing <span className="font-semibold text-navy">{filteredInitiatives.length}</span> of{' '}
            {POLICY_INITIATIVES.length} documented national programs
          </p>
        </section>

        {/* Structured Two-Column Policy Ledger */}
        <section aria-label="Policy register">
          {filteredInitiatives.length === 0 ? (
            <div className="rounded-2xl border border-rule bg-white p-10 text-center">
              <p className="font-display text-2xl font-bold text-navy">
                No matching initiatives found
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                Clear the search field or choose another policy domain.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setQuery('');
                }}
                className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sandstone"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredInitiatives.map((policy) => (
                <article
                  key={policy.id}
                  className="archive-row flex flex-col justify-between rounded-xl border border-rule bg-white p-6 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      <span className="font-mono font-semibold text-sandstone tabular-nums">
                        {policy.year}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{policy.categoryLabel}</span>
                    </div>

                    <h2 className="mt-2 font-display text-2xl leading-snug font-bold text-navy">
                      {policy.name}
                    </h2>

                    <p className="mt-1.5 text-xs font-medium text-ink-muted">{policy.ministry}</p>

                    <p className="mt-4 text-sm leading-relaxed text-ink-body">{policy.objective}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-rule pt-4">
                    <span className="text-xs text-ink-muted">
                      Includes official scale &amp; public debate
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPolicy(policy)}
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-navy transition-colors hover:text-sandstone"
                    >
                      <span>Read Policy Brief</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Parliamentary Mandate Ledger */}
        <section aria-labelledby="electoral-heading" className="border-t border-rule pt-12">
          <p className="font-mono text-xs text-sandstone">Election Commission of India</p>
          <h2
            id="electoral-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-navy"
          >
            Lok Sabha General Election Record
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Verified parliamentary seat tallies across three consecutive national elections in
            which Narendra Modi led the Bharatiya Janata Party and National Democratic Alliance
            while representing the Varanasi constituency.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-rule bg-white">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-rule bg-slate-tint/70 text-xs font-semibold text-ink-muted">
                    <th className="px-6 py-4">Election Year</th>
                    <th className="px-6 py-4">Parliament</th>
                    <th className="px-6 py-4">BJP Seats</th>
                    <th className="px-6 py-4">NDA Coalition</th>
                    <th className="px-6 py-4">Outcome &amp; Swearing-In</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {ELECTORAL_RECORD.map((row) => (
                    <tr key={row.year} className="transition-colors hover:bg-canvas">
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-sandstone tabular-nums whitespace-nowrap">
                        {row.year}
                      </td>
                      <td className="px-6 py-4 font-semibold text-navy whitespace-nowrap">
                        {row.lokSabha}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-ink tabular-nums whitespace-nowrap">
                        {row.bjpSeats}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-ink tabular-nums whitespace-nowrap">
                        {row.ndaSeats}
                      </td>
                      <td className="px-6 py-4 text-sm text-ink-body">{row.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      {/* Policy Brief Modal */}
      {selectedPolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081221]/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedPolicy(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-rule bg-white p-7 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-ink-muted">
                  <span className="font-mono font-semibold text-sandstone tabular-nums">
                    {selectedPolicy.year}
                  </span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{selectedPolicy.categoryLabel}</span>
                </p>
                <h3
                  id="policy-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl"
                >
                  {selectedPolicy.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-ink-muted">{selectedPolicy.ministry}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPolicy(null)}
                aria-label="Close policy brief"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-rule text-ink-muted transition-colors hover:border-navy hover:text-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-5 border-t border-rule pt-5 text-sm leading-relaxed">
              <div>
                <p className="text-xs font-semibold text-navy">Stated Policy Objective</p>
                <p className="mt-1.5 text-ink-body">{selectedPolicy.objective}</p>
              </div>

              <div className="rounded-xl border border-rule bg-canvas p-4">
                <p className="text-xs font-semibold text-navy">
                  Officially Reported Outcomes &amp; Scale
                </p>
                <p className="mt-1.5 text-ink-body">{selectedPolicy.reportedOutcomes}</p>
              </div>

              <div className="rounded-xl border border-rule bg-canvas p-4">
                <p className="text-xs font-semibold text-navy">
                  Documented Policy Debate &amp; Critiques
                </p>
                <p className="mt-1.5 text-ink-body">{selectedPolicy.documentedDebate}</p>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedPolicy(null)}
                className="min-h-[40px] rounded-lg bg-navy px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sandstone"
              >
                Close Brief
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

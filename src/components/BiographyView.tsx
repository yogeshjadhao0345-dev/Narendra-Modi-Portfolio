import { useMemo, useState } from 'react';
import {
  ARCHIVE_PHOTOS,
  BIOGRAPHY_SECTIONS,
  CHRONOLOGY,
  PROFILE_ACCESSION,
  type ArchivalPhoto,
  type ChronologyTag,
} from '../data/modiData';
import { ArchivalImage } from './ArchivalImage';

interface BiographyViewProps {
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

const CHRONOLOGY_FILTERS: { id: ChronologyTag; label: string }[] = [
  { id: 'all', label: 'All Milestones' },
  { id: 'early', label: 'Early Life & Party' },
  { id: 'gujarat', label: 'Gujarat Tenure' },
  { id: 'national', label: 'Prime Ministership' },
];

export function BiographyView({ onExpandPhoto }: BiographyViewProps) {
  const [chronoFilter, setChronoFilter] = useState<ChronologyTag>('all');

  const filteredChronology = useMemo(() => {
    if (chronoFilter === 'all') return CHRONOLOGY;
    return CHRONOLOGY.filter((item) => item.tag === chronoFilter);
  }, [chronoFilter]);

  return (
    <div>
      {/* Institutional Subpage Header Band */}
      <section className="border-b border-rule bg-navy text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
          <p className="font-mono text-xs text-white/75">Section 01 · Biographical Record</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Biography &amp; Public Career
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/82">
            From Vadnagar in Mehsana district to four terms as Chief Minister of Gujarat and three
            terms as Prime Minister of India, structured chronologically from primary public
            records.
          </p>
        </div>
      </section>

      {/* Asymmetric 70/30 Reading Canvas + Sticky Accession Ledger */}
      <div className="mx-auto max-w-[1200px] space-y-16 px-5 pt-12 pb-6 sm:px-8">
        <section aria-label="Long-form biography">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left 70% Reading Column (8 cols) */}
            <div className="space-y-12 lg:col-span-8">
              {BIOGRAPHY_SECTIONS.map((section, sectionIdx) => (
                <article
                  key={section.id}
                  className={sectionIdx > 0 ? 'border-t border-rule pt-10' : ''}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-mono text-xs font-medium text-sandstone tabular-nums">
                      {section.index} · {section.period}
                    </p>
                    <p className="text-xs text-ink-muted">{section.sourceNote}</p>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                    {section.title}
                  </h2>

                  <div className="mt-5 max-w-2xl space-y-4 text-[15px] leading-[1.85] text-ink-body sm:text-base">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className={sectionIdx === 0 && pIdx === 0 ? 'editorial-dropcap' : ''}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Right 30% Sticky Institutional Profile Ledger (4 cols) */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <figure className="space-y-2.5">
                <ArchivalImage
                  photo={ARCHIVE_PHOTOS.gujaratCm}
                  aspectClassName="aspect-[4/4.4]"
                  onExpand={onExpandPhoto}
                />
                <figcaption className="text-xs leading-relaxed text-ink-muted">
                  <span className="font-mono text-navy">{ARCHIVE_PHOTOS.gujaratCm.figureNumber}</span>
                  {' — '}
                  {ARCHIVE_PHOTOS.gujaratCm.caption}
                </figcaption>
              </figure>

              <div className="rounded-xl border border-rule bg-white p-6">
                <p className="font-mono text-xs font-medium text-sandstone">Profile Accession</p>
                <h2 className="mt-1 font-display text-xl font-bold text-navy">
                  Biographical Data
                </h2>

                <dl className="mt-4 divide-y divide-rule text-xs">
                  {PROFILE_ACCESSION.map((item) => (
                    <div key={item.term} className="py-3 first:pt-1 last:pb-0">
                      <dt className="font-semibold text-ink-muted">{item.term}</dt>
                      <dd className="mt-0.5 leading-relaxed font-medium text-ink">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {/* Filterable Chronological Register */}
        <section aria-labelledby="chronology-heading" className="border-t border-rule pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-sandstone">Timeline Register</p>
              <h2
                id="chronology-heading"
                className="mt-1 font-display text-3xl font-bold tracking-tight text-navy"
              >
                Chronological Milestones (1950–2024)
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter career timeline"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-tint p-1"
            >
              {CHRONOLOGY_FILTERS.map((tab) => {
                const active = chronoFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setChronoFilter(tab.id)}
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

          <div className="mt-6 divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-white">
            {filteredChronology.map((entry) => (
              <div
                key={`${entry.year}-${entry.event}`}
                className="grid grid-cols-1 gap-2 px-6 py-5 transition-colors hover:bg-canvas sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="font-mono text-sm font-semibold text-sandstone tabular-nums sm:col-span-2">
                  {entry.year}
                </div>
                <div className="font-display text-xl font-bold text-navy sm:col-span-4">
                  {entry.event}
                </div>
                <p className="text-sm leading-relaxed text-ink-body sm:col-span-6">
                  {entry.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

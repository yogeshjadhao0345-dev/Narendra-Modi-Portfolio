import { ARCHIVE_PHOTOS, DIPLOMACY_PILLARS, type ArchivalPhoto } from '../data/modiData';
import { ArchivalImage } from './ArchivalImage';

interface DiplomacyViewProps {
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

export function DiplomacyView({ onExpandPhoto }: DiplomacyViewProps) {
  return (
    <div>
      {/* Institutional Subpage Header Band */}
      <section className="border-b border-rule bg-navy text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
          <p className="font-mono text-xs text-white/75">Section 03 · Foreign Policy</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Global Diplomacy &amp; Multilateral Summits
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/82">
            An overview of India’s multilateral initiatives, bilateral strategic partnerships,
            climate platforms, and the 2023 G20 New Delhi Presidency during Narendra Modi’s tenure.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] space-y-16 px-5 pt-12 pb-6 sm:px-8">
        {/* Two Official Diplomatic Plates */}
        <section aria-label="Official Summit Photography">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <figure className="space-y-3">
              <ArchivalImage
                photo={ARCHIVE_PHOTOS.g20Summit}
                aspectClassName="aspect-[16/10]"
                onExpand={onExpandPhoto}
              />
              <figcaption className="space-y-1 px-1">
                <p className="font-mono text-xs text-sandstone">
                  {ARCHIVE_PHOTOS.g20Summit.figureNumber} · {ARCHIVE_PHOTOS.g20Summit.credit}
                </p>
                <p className="text-sm leading-relaxed text-ink-body">
                  {ARCHIVE_PHOTOS.g20Summit.caption}
                </p>
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <ArchivalImage
                photo={ARCHIVE_PHOTOS.unAssembly}
                aspectClassName="aspect-[16/10]"
                onExpand={onExpandPhoto}
              />
              <figcaption className="space-y-1 px-1">
                <p className="font-mono text-xs text-sandstone">
                  {ARCHIVE_PHOTOS.unAssembly.figureNumber} · {ARCHIVE_PHOTOS.unAssembly.credit}
                </p>
                <p className="text-sm leading-relaxed text-ink-body">
                  {ARCHIVE_PHOTOS.unAssembly.caption}
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Four Structured Diplomatic Pillars */}
        <section aria-labelledby="pillars-heading" className="border-t border-rule pt-12">
          <div className="mb-8">
            <p className="font-mono text-xs text-sandstone">Foreign Affairs Framework</p>
            <h2
              id="pillars-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-navy"
            >
              Principal Themes of International Engagement
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIPLOMACY_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="archive-row rounded-xl border border-rule bg-white p-7"
              >
                <p className="text-xs font-medium text-ink-muted">
                  <span className="font-mono font-semibold text-sandstone">{pillar.index}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{pillar.scope}</span>
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-navy">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-[1.8] text-ink-body">{pillar.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

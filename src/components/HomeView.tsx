import { ArrowRight } from 'lucide-react';
import {
  ARCHIVE_PHOTOS,
  ELECTORAL_RECORD,
  LEDGER_FACTS,
  type ArchivalPhoto,
  type MonographSection,
} from '../data/modiData';
import { ArchivalImage } from './ArchivalImage';

interface HomeViewProps {
  onNavigate: (section: MonographSection) => void;
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

const DIRECTORY_ROWS: {
  index: string;
  section: MonographSection;
  kicker: string;
  title: string;
  summary: string;
}[] = [
  {
    index: '01',
    section: 'biography',
    kicker: '1950 – Present · Life & Offices',
    title: 'Biography & Political Chronology',
    summary: 'Vadnagar roots, RSS & BJP organization, Gujarat Chief Ministership (2001–2014), and three Prime Ministerial terms.',
  },
  {
    index: '02',
    section: 'governance',
    kicker: 'Policy & Public Administration',
    title: 'Flagship Initiatives & Electoral Record',
    summary: 'Structured overview of Digital India, UPI, Jan Dhan, Swachh Bharat, GST, Make in India, and Lok Sabha results.',
  },
  {
    index: '03',
    section: 'diplomacy',
    kicker: 'Foreign Policy & Summits',
    title: 'Global Diplomacy & G20 Presidency',
    summary: 'UN General Assembly addresses, International Solar Alliance, Neighbourhood First, and the 2023 G20 New Delhi Summit.',
  },
  {
    index: '04',
    section: 'honors',
    kicker: '2016 – 2024 · State Citations',
    title: 'International Honors & Source Archive',
    summary: 'Verified register of foreign state orders, UN environmental awards, and official primary references.',
  },
];

export function HomeView({ onNavigate, onExpandPhoto }: HomeViewProps) {
  return (
    <div>
      {/* Full-Bleed Institutional Navy Masthead Hero */}
      <section aria-label="Biographical Introduction" className="bg-navy text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono text-xs text-white/75">
                  <span>14th Prime Minister of India</span>
                  <span aria-hidden="true" className="mx-2.5">·</span>
                  <span>In Office Since 26 May 2014</span>
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.06] font-bold tracking-tight text-white">
                  Narendra Damodardas Modi
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-[1.8] text-white/82">
                  An encyclopedic, source-attributed biographical profile documenting his early life
                  in Vadnagar, four terms as Chief Minister of Gujarat (2001–2014), three
                  consecutive terms as Prime Minister of India (2014, 2019, 2024), flagship public
                  policy programs, multilateral diplomacy, and national debate.
                </p>
              </div>

              <div className="mt-10 border-t border-white/15 pt-7">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('biography')}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-sandstone px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sandstone-deep"
                  >
                    <span>Read Full Biography</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('governance')}
                    className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 py-2 text-sm font-semibold text-white/90 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                  >
                    <span>Explore Governance Record</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-white/65">
                  Compiled from PMO India, Election Commission of India, Parliament of India,
                  Press Information Bureau (GODL-India), and Encyclopaedia Britannica.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArchivalImage
                photo={ARCHIVE_PHOTOS.officialPortrait}
                priority
                darkFrame
                showOverlayCaption
                onExpand={onExpandPhoto}
                className="h-full min-h-[380px] lg:min-h-[450px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Operational Fact Ledger (Horizontal Divided Strip) */}
      <section aria-label="Key Biographical Facts" className="border-b border-rule bg-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-rule px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
          {LEDGER_FACTS.map((fact) => (
            <div key={fact.label} className="py-6 sm:px-5 first:sm:pl-0 last:lg:pr-0">
              <p className="text-xs font-medium text-ink-muted">{fact.label}</p>
              <p className="mt-1.5 font-display text-2xl font-bold tracking-tight text-navy tabular-nums">
                {fact.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-body">{fact.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Broadsheet Content Container */}
      <div className="mx-auto max-w-[1200px] space-y-16 px-5 pt-14 pb-6 sm:px-8 sm:space-y-20">
        {/* 3-Tier Editorial Front-Page Split: Lead Plate + Structured Directory */}
        <section aria-label="Structured Monograph Overview">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Lead Feature Column (7 cols) */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="font-mono text-xs text-sandstone">Public Record · National Mandates</p>
                <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                  Three Consecutive Lok Sabha Mandates
                </h2>
              </div>

              <figure className="space-y-2.5">
                <ArchivalImage
                  photo={ARCHIVE_PHOTOS.redFort}
                  aspectClassName="aspect-[16/10]"
                  onExpand={onExpandPhoto}
                />
                <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-muted">
                  <span className="text-ink-body">
                    {ARCHIVE_PHOTOS.redFort.figureNumber} — {ARCHIVE_PHOTOS.redFort.caption}
                  </span>
                  <span className="font-mono shrink-0">{ARCHIVE_PHOTOS.redFort.credit}</span>
                </figcaption>
              </figure>

              {/* Compact Electoral Ledger Table */}
              <div className="overflow-hidden rounded-xl border border-rule bg-white">
                <div className="border-b border-rule bg-slate-tint/70 px-5 py-3">
                  <p className="text-xs font-semibold text-navy">
                    General Election Tallies · Source: Election Commission of India
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-rule text-xs text-ink-muted">
                        <th className="px-5 py-3 font-semibold">Year</th>
                        <th className="px-5 py-3 font-semibold">BJP Seats</th>
                        <th className="px-5 py-3 font-semibold">NDA Seats</th>
                        <th className="px-5 py-3 font-semibold">Mandate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rule">
                      {ELECTORAL_RECORD.map((row) => (
                        <tr key={row.year}>
                          <td className="px-5 py-3 font-mono font-semibold text-sandstone tabular-nums whitespace-nowrap">
                            {row.year}
                          </td>
                          <td className="px-5 py-3 font-mono text-ink tabular-nums whitespace-nowrap">
                            {row.bjpSeats}
                          </td>
                          <td className="px-5 py-3 font-mono text-ink tabular-nums whitespace-nowrap">
                            {row.ndaSeats}
                          </td>
                          <td className="px-5 py-3 text-xs leading-relaxed text-ink-body">
                            {row.outcome}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Structured Chapter Directory (5 cols) */}
            <div className="lg:col-span-5">
              <div className="border-b border-navy pb-3">
                <p className="font-mono text-xs text-sandstone">Monograph Index</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-navy">
                  Structured Sections
                </h2>
              </div>

              <div className="divide-y divide-rule">
                {DIRECTORY_ROWS.map((item) => (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => onNavigate(item.section)}
                    className="group flex w-full items-start gap-4 py-5 text-left transition-colors hover:bg-white/80"
                  >
                    <span className="pt-0.5 font-mono text-sm font-semibold text-sandstone tabular-nums">
                      {item.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-ink-muted">{item.kicker}</p>
                      <h3 className="mt-1 font-display text-xl font-bold text-navy transition-colors group-hover:text-sandstone">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
                        {item.summary}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-1 group-hover:text-sandstone"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Balanced Encyclopedic Public Assessment */}
        <section
          aria-labelledby="assessment-heading"
          className="rounded-2xl border border-rule bg-white p-7 sm:p-10"
        >
          <div className="border-b border-rule pb-5">
            <p className="font-mono text-xs text-sandstone">Encyclopedic Context</p>
            <h2
              id="assessment-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-navy"
            >
              Public Discourse &amp; Policy Assessment
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              As documented by Encyclopaedia Britannica, official government publications, and
              independent economic analyses, assessments of Narendra Modi’s premiership span two
              widely cited perspectives.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 md:divide-x md:divide-rule">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-navy">
                Key Achievements Cited by Official Records &amp; Supporters
              </p>
              <p className="text-sm leading-[1.8] text-ink-body">
                Government records (PIB, PMO India) and supporters point to rapid expansion of
                Digital Public Infrastructure such as UPI, mass financial inclusion under Jan Dhan
                Yojana, national highway and Vande Bharat rail modernization, unified indirect tax
                reform (GST), and elevated diplomatic visibility including India’s 2023 G20
                Presidency.
              </p>
            </div>

            <div className="space-y-3 md:pl-8">
              <p className="text-xs font-semibold text-navy">
                Key Critiques Cited by Economists &amp; Critics
              </p>
              <p className="text-sm leading-[1.8] text-ink-body">
                Critics, independent economists, and civil-society analysts raise concerns regarding
                youth unemployment, slower-than-targeted manufacturing GDP share, short-term shocks
                to the informal sector following the 2016 demonetisation, MSME GST compliance
                pressures, and debates over federalism and institutional checks.
              </p>
            </div>
          </div>
        </section>

        {/* Diplomatic Archive Preview Strip */}
        <section aria-labelledby="diplomacy-strip-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-sandstone">International Engagement</p>
              <h2
                id="diplomacy-strip-heading"
                className="mt-1 font-display text-3xl font-bold tracking-tight text-navy"
              >
                Multilateral Summits &amp; Global Forums
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('diplomacy')}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-navy underline-offset-4 hover:text-sandstone hover:underline"
            >
              <span>View Diplomacy Chapter</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <figure className="space-y-2.5">
              <ArchivalImage
                photo={ARCHIVE_PHOTOS.g20Summit}
                aspectClassName="aspect-[16/10]"
                onExpand={onExpandPhoto}
              />
              <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-muted">
                <span className="text-ink-body">
                  {ARCHIVE_PHOTOS.g20Summit.figureNumber} — {ARCHIVE_PHOTOS.g20Summit.caption}
                </span>
                <span className="font-mono shrink-0">{ARCHIVE_PHOTOS.g20Summit.credit}</span>
              </figcaption>
            </figure>

            <figure className="space-y-2.5">
              <ArchivalImage
                photo={ARCHIVE_PHOTOS.unAssembly}
                aspectClassName="aspect-[16/10]"
                onExpand={onExpandPhoto}
              />
              <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-muted">
                <span className="text-ink-body">
                  {ARCHIVE_PHOTOS.unAssembly.figureNumber} — {ARCHIVE_PHOTOS.unAssembly.caption}
                </span>
                <span className="font-mono shrink-0">{ARCHIVE_PHOTOS.unAssembly.credit}</span>
              </figcaption>
            </figure>
          </div>
        </section>
      </div>
    </div>
  );
}

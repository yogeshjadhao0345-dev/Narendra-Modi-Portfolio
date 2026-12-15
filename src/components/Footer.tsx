import type { MonographSection } from '../data/modiData';

interface FooterProps {
  onNavigate: (section: MonographSection) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-rule bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-navy">
              Narendra Modi
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Biographical Profile &amp; Public Record · Structured Encyclopedic Archive
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted"
          >
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="whitespace-nowrap transition-colors hover:text-navy"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate('biography')}
              className="whitespace-nowrap transition-colors hover:text-navy"
            >
              Biography
            </button>
            <button
              type="button"
              onClick={() => onNavigate('governance')}
              className="whitespace-nowrap transition-colors hover:text-navy"
            >
              Governance
            </button>
            <button
              type="button"
              onClick={() => onNavigate('diplomacy')}
              className="whitespace-nowrap transition-colors hover:text-navy"
            >
              Diplomacy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('honors')}
              className="whitespace-nowrap transition-colors hover:text-navy"
            >
              Honors &amp; Sources
            </button>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Educational biographical archive grounded in official public records and open-licensed
            government photography.
          </p>

          <p>
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline decoration-sandstone/60 underline-offset-4 transition-colors hover:text-sandstone hover:decoration-sandstone"
            >
              Designed by Incubation Center, DYPCOEI
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
